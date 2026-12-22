# Testing — MySQL Version

ShareSync incorporates an automated test suite of **526 discovered tests**:
- **522** unit and in-memory tests (run by default without external database dependencies).
- **4** isolated `HistoricalReconciliationEngine` + EF Core/MySQL persistence integration tests (`Category=MySqlIntegration` in `tests/ShareSync.Tests/DataImporterTests.cs`). These are not full end-to-end CSV import orchestration tests.

---

## Test Coverage
- **Financial Calculation Consistency Tests:** Validates mathematical identity across PortfolioService, ReportService, and DashboardService using the Cumulative Weighted-Average Cost Basis model matching MySQL stored functions (`fn_get_weighted_avg_price`, `fn_calculate_unrealized_pl`).
- **Investment Intelligence Tests:** Evaluates CAGR, Annualized Volatility, Maximum Drawdown, Trend Classification, and Data Quality warnings across simulated and historical market series.
- **Service & Domain Tests:** Covers Authentication, Portfolios, Transactions, Dividends, Watchlists, Alerts, Notifications, and Reports.
- **MySQL Integration Verification:** Validates `HistoricalReconciliationEngine` staging, deduplication, OHLC invariants, zero-price rejection, and provenance persistence against a dedicated disposable MySQL test database.

---

## Running Automated Tests

From the solution root (without a test DB configured, xUnit explicitly reports **522 Passed, 4 Skipped, 0 Failed**):
```powershell
dotnet test
```

### Running Isolated MySQL Integration Tests
The 4 tests in `tests/ShareSync.Tests/DataImporterTests.cs` require `ConnectionStrings__MySqlTestConnection` pointing to an allowlisted isolated test database (`sharesync_test` or `sharesync_integration_test`). For safety, they refuse to run against any other database (such as `sharesync`) and are explicitly **Skipped** when unset:
```powershell
$env:ConnectionStrings__MySqlTestConnection = "Server=localhost;Port=3306;Database=sharesync_test;User=YOUR_USER;Password=YOUR_PASSWORD;CharSet=utf8mb4;"
dotnet test --filter "Category=MySqlIntegration"
```

### Running MySQL Verification Script
To test database programmability (functions, procedures, triggers, views) directly against MySQL:
```powershell
Get-Content database\mysql\07_tests.sql -Raw | mysql -u root -p sharesync
```
