# API Client

This capability centralizes remote interactions with WebDAV and Headscale services, providing a consistent interface for data fetching, persistence, and connectivity testing.

## Requirements

### Requirement: Fetch DNS Configuration via WebDAV
The system MUST support fetching the DNS record JSON file from a WebDAV endpoint.

#### Scenario: Successful data retrieval
- **WHEN** user requests DNS records from a valid WebDAV URL
- **THEN** system SHALL return the parsed JSON as an array of DNSRecordObject

### Requirement: Persist DNS Configuration via WebDAV
The system MUST support saving the updated DNS record JSON file to a WebDAV endpoint using the `PUT` method. Any addition, modification, or deletion of a record MUST result in a complete state sync to the server.

#### Scenario: Successful data upload
- **WHEN** user saves an updated DNS record list (after add, edit, or delete)
- **THEN** system SHALL send a `PUT` request with the JSON payload and return success

### Requirement: Authenticated Headscale API Requests
The system MUST support sending requests to the Headscale API with a Bearer Token provided in the API Key configuration.

#### Scenario: Successful authentication
- **WHEN** user clicks "Test Headscale" with a valid API Key
- **THEN** system SHALL send an authenticated request and return the node list status

### Requirement: Error Reporting for API Failures
The system MUST provide detailed error information when an API request fails.

#### Scenario: Unauthorized access
- **WHEN** user attempts an API request with an invalid API Key
- **THEN** system SHALL report a "401 Unauthorized" error for the specific request
