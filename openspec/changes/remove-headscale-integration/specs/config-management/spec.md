## MODIFIED Requirements

### Requirement: Persist Configuration to LocalStorage
The system MUST persist configuration settings (WebDAV URL and Username) to the browser's `localStorage` so they are available across sessions. Headscale-specific settings (Endpoint and API Key) SHALL NOT be stored.

#### Scenario: Successful save
- **WHEN** user enters valid configuration values and clicks "Save"
- **THEN** system SHALL store WebDAV URL and Username in `localStorage` and close the modal

## REMOVED Requirements

### Requirement: Mask Sensitive Information
**Reason**: This requirement specifically applied to the Headscale API Key, which is being removed from the application.
**Migration**: No migration needed as the sensitive field is removed.

### Requirement: Test Connection Logic (Headscale portion)
**Reason**: Headscale integration is being removed.
**Migration**: Users will only test WebDAV connectivity.

## ADDED Requirements

### Requirement: Test WebDAV Connection
The system MUST provide a mechanism to test the validity of the WebDAV endpoint before saving.

#### Scenario: Successful WebDAV test
- **WHEN** user clicks "Test" next to the WebDAV URL
- **THEN** system SHALL perform a `GET` request and display a success indicator
