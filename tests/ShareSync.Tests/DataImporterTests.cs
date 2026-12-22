using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using MySqlConnector;
using ShareSync.Application.Common.Helpers;
using ShareSync.Domain.Entities;
using ShareSync.Infrastructure.Data;
using Xunit;

namespace ShareSync.Tests;

/// <summary>
/// Custom xUnit Fact attribute that explicitly skips MySQL integration tests unless
/// ConnectionStrings__MySqlTestConnection is configured and points to a dedicated test database.
/// </summary>
public sealed class MySqlIntegrationFactAttribute : FactAttribute
{
    public const string EnvVarName = "ConnectionStrings__MySqlTestConnection";

    public static readonly HashSet<string> AllowedTestDatabases = new(StringComparer.OrdinalIgnoreCase)
    {
        "sharesync_test",
        "sharesync_integration_test"
    };

    public MySqlIntegrationFactAttribute()
    {
        var connectionString = Environment.GetEnvironmentVariable(EnvVarName);
        if (string.IsNullOrWhiteSpace(connectionString)
            || connectionString.Contains("YOUR_PASSWORD", StringComparison.OrdinalIgnoreCase)
            || connectionString.Contains("YOUR_USER", StringComparison.OrdinalIgnoreCase))
        {
            Skip = $"MySQL integration test database not configured. Set {EnvVarName} targeting an allowlisted test database ({string.Join(", ", AllowedTestDatabases)}).";
            return;
        }

        string? databaseName = null;
        try
        {
            var builder = new MySqlConnectionStringBuilder(connectionString);
            databaseName = builder.Database;
        }
        catch
        {
            Skip = $"Invalid {EnvVarName} connection string format.";
            return;
        }

        if (string.IsNullOrWhiteSpace(databaseName)
            || !AllowedTestDatabases.Contains(databaseName))
        {
            Skip = $"Safety guard: {EnvVarName} must target an allowlisted isolated test database ({string.Join(", ", AllowedTestDatabases)}); refusing to touch '{databaseName}'.";
        }
    }
}

[Trait("Category", "MySqlIntegration")]
public class DataImporterTests
{
    private const string SourceName = "Harvard Dataverse";
    private const string SourceDatasetName = "Dhaka Stock Exchange Historical Data (1999-2025)";
    private const string SourceDoiValue = "10.7910/DVN/XIFYT1";

    private static ShareSyncDbContext CreateTestContext()
    {
        var connectionString = Environment.GetEnvironmentVariable(MySqlIntegrationFactAttribute.EnvVarName)
            ?? throw new InvalidOperationException($"{MySqlIntegrationFactAttribute.EnvVarName} is not configured.");

        var builder = new MySqlConnectionStringBuilder(connectionString);
        if (string.IsNullOrWhiteSpace(builder.Database)
            || !MySqlIntegrationFactAttribute.AllowedTestDatabases.Contains(builder.Database))
        {
            throw new InvalidOperationException($"Refusing to execute integration test against non-allowlisted database '{builder.Database}'. Allowed: {string.Join(", ", MySqlIntegrationFactAttribute.AllowedTestDatabases)}.");
        }

        var optionsBuilder = new DbContextOptionsBuilder<ShareSyncDbContext>();
        optionsBuilder.UseMySql(connectionString, new MySqlServerVersion(new Version(8, 0, 36)));
        return new ShareSyncDbContext(optionsBuilder.Options);
    }

    private static async Task<(Sector Sector, Company Company)> EnsureTestCompanyAsync(
        ShareSyncDbContext context,
        string token,
        Action<int> onSectorCreated,
        Action<int> onCompanyCreated)
    {
        var sector = new Sector
        {
            SectorName = $"TEST_SECTOR_{token}",
            Description = "Disposable sector created for isolated HistoricalReconciliationEngine integration test."
        };
        context.Sectors.Add(sector);
        await context.SaveChangesAsync();
        onSectorCreated(sector.SectorId);

        var ticker = $"T{token}".ToUpperInvariant();
        if (ticker.Length > 20) ticker = ticker.Substring(0, 20);

        var company = new Company
        {
            CompanyName = $"Test Company {token}",
            TickerSymbol = ticker,
            SectorId = sector.SectorId,
            CurrentPrice = 100.00m,
            AssetType = "EQUITY",
            Currency = "BDT",
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };
        context.Companies.Add(company);
        await context.SaveChangesAsync();
        onCompanyCreated(company.CompanyId);

        return (sector, company);
    }

    private static async Task CleanupTestDataAsync(ShareSyncDbContext context, string importBatchId, int? companyId, int? sectorId)
    {
        context.ChangeTracker.Clear();

        var histories = await context.CompanyPriceHistories
            .Where(h => h.ImportBatchId == importBatchId)
            .ToListAsync();
        if (histories.Count > 0)
        {
            context.CompanyPriceHistories.RemoveRange(histories);
            await context.SaveChangesAsync();
        }

        if (companyId.HasValue)
        {
            var company = await context.Companies.FindAsync(companyId.Value);
            if (company != null)
            {
                context.Companies.Remove(company);
                await context.SaveChangesAsync();
            }
        }

        if (sectorId.HasValue)
        {
            var sector = await context.Sectors.FindAsync(sectorId.Value);
            if (sector != null)
            {
                context.Sectors.Remove(sector);
                await context.SaveChangesAsync();
            }
        }
    }

    private static async Task<int> StageAndPersistValidCompanyRowsAsync(
        ShareSyncDbContext context,
        Company company,
        string importBatchId,
        IEnumerable<RawHistoricalObservation> rawObservations)
    {
        var companyMap = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
        {
            [MarketDataPathResolver.NormalizeTicker(company.TickerSymbol)] = company.CompanyId
        };

        var staged = rawObservations
            .Select(raw => HistoricalReconciliationEngine.StageCompanyObservation(raw, companyMap))
            .ToList();

        var (promotable, _, _) = HistoricalReconciliationEngine.ReconcileDuplicates(
            staged,
            r => $"{r.CompanyId}_{r.TradingDate:yyyy-MM-dd}");

        foreach (var row in promotable)
        {
            context.CompanyPriceHistories.Add(new CompanyPriceHistory
            {
                CompanyId = company.CompanyId,
                TradingDate = row.TradingDate,
                RecordedAt = row.TradingDate,
                OpenPrice = row.OpenPrice,
                HighPrice = row.HighPrice,
                LowPrice = row.LowPrice,
                Price = row.ClosePrice,
                Volume = row.Volume,
                Source = row.Source,
                SourceDataset = row.SourceDataset,
                SourceDoi = row.SourceDoi,
                ImportBatchId = importBatchId,
                CreatedAt = DateTime.UtcNow
            });
        }

        await context.SaveChangesAsync();
        return promotable.Count;
    }

    private static RawHistoricalObservation MakeRaw(
        string ticker,
        string date,
        string open,
        string high,
        string low,
        string close,
        string volume,
        string importBatchId) => new()
    {
        RawTicker = ticker,
        RawDate = date,
        RawOpen = open,
        RawHigh = high,
        RawLow = low,
        RawClose = close,
        RawVolume = volume,
        Source = SourceName,
        SourceDataset = SourceDatasetName,
        SourceDoi = SourceDoiValue,
        ImportBatchId = importBatchId
    };

    [MySqlIntegrationFact]
    public async Task HistoricalData_ShouldNotHave_ExactOrConflictingDuplicates()
    {
        var token = Guid.NewGuid().ToString("N").Substring(0, 8);
        var batchId = $"TEST_BATCH_DUP_{token}";

        using var context = CreateTestContext();
        int? sectorId = null;
        int? companyId = null;
        try
        {
            var (_, company) = await EnsureTestCompanyAsync(context, token, id => sectorId = id, id => companyId = id);
            var inputs = new[]
            {
                // Valid observation + exact duplicate (should collapse to 1 row)
                MakeRaw(company.TickerSymbol, "2024-01-10", "100.00", "105.00", "99.00", "102.00", "5000", batchId),
                MakeRaw(company.TickerSymbol, "2024-01-10", "100.00", "105.00", "99.00", "102.00", "5000", batchId),
                // Conflicting OHLC observations on same date (should both be quarantined)
                MakeRaw(company.TickerSymbol, "2024-01-11", "102.00", "108.00", "101.00", "106.00", "6000", batchId),
                MakeRaw(company.TickerSymbol, "2024-01-11", "102.00", "112.00", "100.00", "109.00", "6500", batchId)
            };

            var promotedCount = await StageAndPersistValidCompanyRowsAsync(context, company, batchId, inputs);
            Assert.Equal(1, promotedCount);

            var persisted = await context.CompanyPriceHistories
                .AsNoTracking()
                .Where(h => h.ImportBatchId == batchId)
                .Select(h => new { h.CompanyId, h.TradingDate })
                .ToListAsync();

            Assert.Single(persisted);
            Assert.Equal(new DateTime(2024, 1, 10), persisted[0].TradingDate);

            var duplicates = persisted
                .GroupBy(x => new { x.CompanyId, x.TradingDate })
                .Where(g => g.Count() > 1)
                .ToList();
            Assert.Empty(duplicates);
        }
        finally
        {
            await CleanupTestDataAsync(context, batchId, companyId, sectorId);
        }
    }

    [MySqlIntegrationFact]
    public async Task HistoricalData_ShouldNotHave_InvalidOhlc()
    {
        var token = Guid.NewGuid().ToString("N").Substring(0, 8);
        var batchId = $"TEST_BATCH_OHLC_{token}";

        using var context = CreateTestContext();
        int? sectorId = null;
        int? companyId = null;
        try
        {
            var (_, company) = await EnsureTestCompanyAsync(context, token, id => sectorId = id, id => companyId = id);
            var inputs = new[]
            {
                // Valid OHLC row
                MakeRaw(company.TickerSymbol, "2024-02-01", "100.00", "105.00", "98.00", "103.00", "12000", batchId),
                // Invalid: Low > Open (mirrors the defect found in legacy local CSV_IMPORT batches)
                MakeRaw(company.TickerSymbol, "2024-02-02", "100.00", "110.00", "101.00", "105.00", "8000", batchId),
                // Invalid: High < Low
                MakeRaw(company.TickerSymbol, "2024-02-03", "100.00", "95.00", "99.00", "97.00", "8000", batchId),
                // Invalid: High < Close
                MakeRaw(company.TickerSymbol, "2024-02-04", "100.00", "102.00", "98.00", "105.00", "8000", batchId)
            };

            var promotedCount = await StageAndPersistValidCompanyRowsAsync(context, company, batchId, inputs);
            Assert.Equal(1, promotedCount);

            var batchRows = await context.CompanyPriceHistories
                .AsNoTracking()
                .Where(h => h.ImportBatchId == batchId)
                .ToListAsync();
            Assert.Single(batchRows);

            var invalidRecords = batchRows
                .Where(h => h.HighPrice < h.LowPrice
                         || h.HighPrice < h.OpenPrice
                         || h.HighPrice < h.Price
                         || h.LowPrice > h.OpenPrice
                         || h.LowPrice > h.Price)
                .ToList();
            Assert.Empty(invalidRecords);
        }
        finally
        {
            await CleanupTestDataAsync(context, batchId, companyId, sectorId);
        }
    }

    [MySqlIntegrationFact]
    public async Task HistoricalData_ShouldNotHave_ZeroPrices()
    {
        var token = Guid.NewGuid().ToString("N").Substring(0, 8);
        var batchId = $"TEST_BATCH_ZERO_{token}";

        using var context = CreateTestContext();
        int? sectorId = null;
        int? companyId = null;
        try
        {
            var (_, company) = await EnsureTestCompanyAsync(context, token, id => sectorId = id, id => companyId = id);
            var inputs = new[]
            {
                // Valid observation
                MakeRaw(company.TickerSymbol, "2024-03-01", "50.00", "52.00", "49.00", "51.00", "3000", batchId),
                // Invalid all-zero OHLC observation
                MakeRaw(company.TickerSymbol, "2024-03-02", "0", "0", "0", "0", "0", batchId)
            };

            var promotedCount = await StageAndPersistValidCompanyRowsAsync(context, company, batchId, inputs);
            Assert.Equal(1, promotedCount);

            var batchRows = await context.CompanyPriceHistories
                .AsNoTracking()
                .Where(h => h.ImportBatchId == batchId)
                .ToListAsync();
            Assert.Single(batchRows);

            var zeroPrices = batchRows
                .Where(h => h.OpenPrice == 0 && h.HighPrice == 0 && h.LowPrice == 0 && h.Price == 0)
                .ToList();
            Assert.Empty(zeroPrices);
        }
        finally
        {
            await CleanupTestDataAsync(context, batchId, companyId, sectorId);
        }
    }

    [MySqlIntegrationFact]
    public async Task HistoricalData_ShouldHave_CorrectProvenance()
    {
        var token = Guid.NewGuid().ToString("N").Substring(0, 8);
        var batchId = $"TEST_BATCH_PROV_{token}";

        using var context = CreateTestContext();
        int? sectorId = null;
        int? companyId = null;
        try
        {
            var (_, company) = await EnsureTestCompanyAsync(context, token, id => sectorId = id, id => companyId = id);
            var inputs = new[]
            {
                MakeRaw(company.TickerSymbol, "2024-04-01", "210.00", "215.00", "208.00", "212.50", "9500", batchId)
            };

            var promotedCount = await StageAndPersistValidCompanyRowsAsync(context, company, batchId, inputs);
            Assert.Equal(1, promotedCount);

            var persisted = await context.CompanyPriceHistories
                .AsNoTracking()
                .SingleOrDefaultAsync(h => h.ImportBatchId == batchId);

            Assert.NotNull(persisted);
            Assert.Equal(SourceName, persisted!.Source);
            Assert.Equal(SourceDatasetName, persisted.SourceDataset);
            Assert.Equal(SourceDoiValue, persisted.SourceDoi);
            Assert.Equal(batchId, persisted.ImportBatchId);
        }
        finally
        {
            await CleanupTestDataAsync(context, batchId, companyId, sectorId);
        }
    }
}
