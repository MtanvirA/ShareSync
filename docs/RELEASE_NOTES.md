# Release Notes

## Release Candidate (RC-1)
- **Core Portfolio Management:** Complete.
- **Investment Intelligence Module:** Active, yielding 5-year mathematical analysis profiles.
- **Database Safety:** Fully normalized MySQL 8.x schema with comprehensive trigger-based audit logs.
- **Tests:** 526 discovered (522 unit/in-memory passing; 4 isolated MySQL integration tests executed separately against `sharesync_test` and explicitly skipped when unconfigured).
- **Known Limitations:** Static historical analytics. Mobile Chart.js rendering on 1,000+ points may exhibit minor stuttering.
