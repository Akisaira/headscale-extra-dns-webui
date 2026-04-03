## MODIFIED Requirements

### Requirement: Persist DNS Configuration via WebDAV
The system MUST support saving the updated DNS record JSON file to a WebDAV endpoint using the `PUT` method. Any addition, modification, or deletion of a record MUST result in a complete state sync to the server.

#### Scenario: Successful data upload
- **WHEN** user saves an updated DNS record list (after add, edit, or delete)
- **THEN** system SHALL send a `PUT` request with the JSON payload and return success
