# Configuration Management

This capability handles the persistence, security, and validation of user configuration settings, including WebDAV and Headscale endpoints and credentials.

## Requirements

### Requirement: Persist Configuration to LocalStorage
The system MUST persist configuration settings (WebDAV URL, Headscale URL, API Key, and Username) to the browser's `localStorage` so they are available across sessions.

#### Scenario: Successful save
- **WHEN** user enters valid configuration values and clicks "Save"
- **THEN** system SHALL store values in `localStorage` and close the modal

### Requirement: Mask Sensitive Information
The system MUST mask the Headscale API Key input by default to prevent accidental exposure.

#### Scenario: Input masking
- **WHEN** user views the API Key field in the config modal
- **THEN** system SHALL display the input with a "password" type (dots/stars)

### Requirement: Test Connection Logic
The system MUST provide a mechanism to test the validity of the provided endpoints before saving.

#### Scenario: Successful WebDAV test
- **WHEN** user clicks "Test WebDAV" with a valid URL
- **THEN** system SHALL perform a `GET` request and display a success indicator

#### Scenario: Failed Headscale test
- **WHEN** user clicks "Test Headscale" with an invalid API Key or Endpoint
- **THEN** system SHALL display an error message detailing the failure (e.g., 401 Unauthorized)

### Requirement: Trigger Refresh on Save
When configuration is updated and saved, the system SHALL trigger a re-fetching of the DNS data.

#### Scenario: Data refresh
- **WHEN** user saves a new WebDAV endpoint
- **THEN** system SHALL dispatch a "config-saved" event and update the main DNS table view
