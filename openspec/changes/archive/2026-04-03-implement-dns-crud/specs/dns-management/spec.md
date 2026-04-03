## MODIFIED Requirements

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
