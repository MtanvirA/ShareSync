# Testing — MySQL Version

ShareSync incorporates an automated test suite of **526 automated tests**.

---

## Test Coverage
- **Financial Calculation Consistency Tests:** Validates mathematical identity across PortfolioService, ReportService, and DashboardService using the Cumulative Weighted-Average Cost Basis model matching MySQL stored functions (`fn_get_weighted_avg_price`, `fn_calculate_unrealized_pl`).
- **Investment Intelligence Tests:** Evaluates CAGR, Annualized Volatility, Maximum Drawdown, Trend Classification, and Data Quality warnings across simulated and historical market series.
- **Service & Domain Tests:** Covers Authentication, Portfolios, Transactions, Dividends, Watchlists, Alerts, Notifications, and Reports.
- **Provider & Database Verification:** Validates EF Core mapping against MySQL, including schema validation, trigger audits, and data provenance.

---

## Running Automated Tests

From the solution root:
```powershell
dotnet test
```

> **Database-dependent tests note:** Four tests in `tests/ShareSync.Tests/DataImporterTests.cs` require `ConnectionStrings__MySqlConnection` to be configured. When the variable is absent or contains placeholders, those 4 tests return early and appear as passed in the aggregate xUnit count without executing live MySQL assertions. To run them against a local MySQL database, export `ConnectionStrings__MySqlConnection` first.

### Running MySQL Verification Script
To test database programmability (functions, procedures, triggers, views) directly against MySQL:
```powershell
Get-Content database\mysql\07_tests.sql -Raw | mysql -u root -p sharesync
```
