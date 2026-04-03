# DNS Management

This capability provides the core user interface for viewing, searching, and managing DNS records stored in the remote WebDAV JSON file.

## Requirements

### Requirement: Display DNS Records Table
The system MUST display a table of DNS records fetched from the configured WebDAV source, including columns for Name, Type, and Value.

#### Scenario: Display multiple records
- **WHEN** user opens the main view with a valid WebDAV connection
- **THEN** system SHALL render a table with one row per DNS record

### Requirement: Real-time Search Filtering
The system MUST filter the displayed DNS records in real-time as the user types in the search field.

#### Scenario: Search by domain name
- **WHEN** user types "git" into the search field
- **THEN** system SHALL only display records whose name contains "git"

#### Scenario: Search by value
- **WHEN** user types "100.64" into the search field
- **THEN** system SHALL only display records whose value contains "100.64"

### Requirement: Record Management Actions
The system MUST provide buttons to initiate the addition, editing, and deletion of DNS records.

#### Scenario: Open Add Record modal
- **WHEN** user clicks the "Add Record" button in the header
- **THEN** system SHALL open an empty modal for creating a new DNS entry

#### Scenario: Edit an existing record
- **WHEN** user clicks the "Edit" button on a specific table row
- **THEN** system SHALL open a modal pre-filled with the selected record's data

#### Scenario: Delete a record
- **WHEN** user clicks the "Delete" button on a specific table row and confirms deletion
- **THEN** system SHALL remove the record from the list and persist the updated state
