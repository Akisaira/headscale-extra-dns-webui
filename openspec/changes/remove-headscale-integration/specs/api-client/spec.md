## MODIFIED Requirements

### Requirement: Error Reporting for API Failures
The system MUST provide detailed error information when a WebDAV request fails.

#### Scenario: WebDAV error
- **WHEN** user attempts a WebDAV request that fails
- **THEN** system SHALL report the error details (e.g. 403 Forbidden)

## REMOVED Requirements

### Requirement: Authenticated Headscale API Requests
**Reason**: Headscale integration is being removed to simplify the application.
**Migration**: None.
