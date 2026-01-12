# UC-XXX: [Use Case Name]

## Metadata
- **Use Case ID**: UC-XXX
- **Use Case Name**: [Descriptive Name]
- **Actor(s)**: [Primary Actor], [Secondary Actor]
- **Module**: [Feature Area - e.g., Authentication, Employee Management]
- **Priority**: [Critical/High/Medium/Low]
- **Complexity**: [High/Medium/Low]
- **Status**: [Draft/Review/Approved]
- **Created**: [Date]
- **Last Updated**: [Date]

---

## Description

Brief 2-3 sentence overview of what this use case accomplishes from a business perspective.

**Example**: This use case enables administrators to create new employee records in the system. It validates employee information, ensures email uniqueness, and stores the record in the database with default status 'active'.

---

## Preconditions

List of conditions that must be true before this use case can execute:

- Precondition 1: [e.g., User must be authenticated]
- Precondition 2: [e.g., User must have 'admin' role]
- Precondition 3: [e.g., Database connection must be available]
- Precondition 4: [e.g., Required input data must be available]

---

## Basic Flow (Happy Path)

The main success scenario with numbered steps:

1. **Actor** initiates [action] by [specific trigger - e.g., clicking button, submitting form]
2. **System** validates [input/preconditions]
3. **System** checks [business rules or constraints]
4. **System** performs [main processing - e.g., database operation]
5. **System** generates [response/output]
6. **System** updates [state/display]
7. **System** displays [success message/result] to Actor
8. Use case ends successfully

**Example**:
1. Administrator clicks "Add Employee" button on employee management page
2. System displays employee creation form with all required and optional fields
3. Administrator fills in employee details (name, email, department, etc.)
4. Administrator clicks "Save" button
5. System validates all required fields are present
6. System checks email is unique in database
7. System inserts new employee record with status='active'
8. System generates employee ID automatically
9. System displays success message "Employee created successfully"
10. System refreshes employee list showing the new employee
11. Use case ends successfully

---

## Alternative Flows

### Alt-1: [Name of Alternative Scenario]

**Trigger/Condition**: When [specific condition occurs]

**Flow**:
1. At step X of basic flow, [condition is detected]
2. System performs [alternative action]
3. System [continues to step Y OR ends use case]

**Example - Alt-1: User Provides Optional Fields**
**Trigger**: When administrator fills optional fields (phone, hire_date, salary)

**Flow**:
1. At step 3 of basic flow, administrator provides optional data
2. System validates optional field formats (phone format, date validity, salary positive)
3. System includes optional data in database insert
4. Use case continues at step 8 of basic flow

### Alt-2: [Another Alternative Scenario]

**Trigger/Condition**: [Description]

**Flow**:
1. [Step-by-step alternative flow]
2. [...]
3. [Return point or end]

---

## Exception Flows

### Exc-1: [Error Scenario Name]

**Trigger**: When [error condition occurs]

**Flow**:
1. At step X of basic flow, system detects [error condition]
2. System logs error with [details]
3. System displays error message: "[User-friendly error message]"
4. System returns to [previous state or step]
5. Use case ends with failure

**Example - Exc-1: Duplicate Email Address**
**Trigger**: When email already exists in database

**Flow**:
1. At step 7 of basic flow, system detects email already exists
2. System logs warning: "Duplicate email attempt: [email]"
3. System displays error message: "Email address is already registered"
4. System highlights email field in red
5. Form remains open with entered data
6. Use case ends with failure (administrator can correct and retry)

### Exc-2: Missing Required Fields

**Trigger**: When required fields are empty

**Flow**:
1. At step 5 of basic flow, system detects empty required fields
2. System displays error message: "Please fill all required fields"
3. System highlights missing fields in red
4. Form remains open with entered data
5. Use case ends with failure (administrator can correct and retry)

### Exc-3: Unauthorized Access

**Trigger**: When user lacks admin role

**Flow**:
1. At step 2 of basic flow, system checks user role
2. System detects role is not 'admin'
3. System logs security event: "Unauthorized access attempt"
4. System displays error message: "Forbidden: Admin role required"
5. System redirects to dashboard
6. Use case ends with failure

### Exc-4: Database Connection Error

**Trigger**: When database is unavailable

**Flow**:
1. At step 7 of basic flow, system attempts database operation
2. System detects connection failure
3. System logs critical error with stack trace
4. System displays error message: "Service temporarily unavailable"
5. System suggests retry or contact support
6. Use case ends with failure

---

## Postconditions

### Success Postcondition

State of the system after successful execution:

- Postcondition 1: [e.g., New employee record exists in database]
- Postcondition 2: [e.g., Employee appears in employee list]
- Postcondition 3: [e.g., Employee ID is generated and unique]
- Postcondition 4: [e.g., Success message is displayed]

### Failure Postcondition

State of the system after failed execution:

- Postcondition 1: [e.g., No database record created]
- Postcondition 2: [e.g., Error message displayed to user]
- Postcondition 3: [e.g., Form remains open with entered data]
- Postcondition 4: [e.g., Error logged in system logs]

---

## Business Rules

Business rules and validation constraints specific to this use case:

- **BR-001**: [Rule description - e.g., Email must be unique across all employees]
- **BR-002**: [Rule description - e.g., First name and last name are required]
- **BR-003**: [Rule description - e.g., Salary must be positive number if provided]
- **BR-004**: [Rule description - e.g., Hire date cannot be in future]
- **BR-005**: [Rule description - e.g., Only admin users can create employees]

**Validation Rules**:
- Email format: Must match regex `^[^\s@]+@[^\s@]+\.[^\s@]+$`
- Name length: 1-50 characters
- Phone format: Optional, E.164 format if provided
- Salary: Optional, 0-999999.99 if provided
- Status: Defaults to 'active', cannot be set during creation

---

## Data Requirements

### Input Data

| Field | Type | Required | Validation | Example |
|-------|------|----------|------------|---------|
| first_name | string | Yes | 1-50 chars, not empty | "John" |
| last_name | string | Yes | 1-50 chars, not empty | "Doe" |
| email | string | Yes | Valid email format, unique | "john.doe@company.com" |
| phone | string | No | E.164 format | "+1234567890" |
| department | string | No | Max 100 chars | "Engineering" |
| position | string | No | Max 100 chars | "Senior Developer" |
| hire_date | date | No | YYYY-MM-DD, not future | "2024-01-15" |
| salary | decimal | No | Positive number | 75000.00 |

### Output Data

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| id | integer | Auto-generated unique ID | 42 |
| first_name | string | Employee first name | "John" |
| last_name | string | Employee last name | "Doe" |
| email | string | Employee email | "john.doe@company.com" |
| phone | string | Employee phone (nullable) | "+1234567890" |
| department | string | Department name (nullable) | "Engineering" |
| position | string | Job title (nullable) | "Senior Developer" |
| hire_date | date | Hire date (nullable) | "2024-01-15" |
| salary | decimal | Salary amount (nullable) | 75000.00 |
| status | string | Employee status (default: active) | "active" |
| created_at | timestamp | Record creation time | "2024-01-15T10:30:00Z" |

### Sample Request
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@company.com",
  "phone": "+1234567890",
  "department": "Engineering",
  "position": "Senior Developer",
  "hire_date": "2024-01-15",
  "salary": 75000.00
}
```

### Sample Response (Success)
```json
{
  "id": 42,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@company.com",
  "phone": "+1234567890",
  "department": "Engineering",
  "position": "Senior Developer",
  "hire_date": "2024-01-15",
  "salary": 75000.00,
  "status": "active",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Sample Response (Error)
```json
{
  "error": "Email address is already registered",
  "code": "DUPLICATE_EMAIL",
  "field": "email"
}
```

---

## API Mapping

Link this use case to actual API endpoints:

- **Endpoint**: `POST /api/employees`
- **Authentication**: Required (JWT token in Authorization header)
- **Authorization**: Admin role required
- **Request Content-Type**: `application/json`
- **Response Content-Type**: `application/json`
- **Success Status**: `201 Created`
- **Error Status Codes**:
  - `400 Bad Request` - Invalid input data or duplicate email
  - `401 Unauthorized` - Missing or invalid token
  - `403 Forbidden` - Non-admin user
  - `500 Internal Server Error` - Database or server error

**OpenAPI Reference**: See `api-specification.yaml` section `POST /api/employees` for complete schema

---

## Database Impact

Tables and operations affected by this use case:

### Tables Affected
- **employees** (Primary table)
- **users** (Indirect - if user_id is set)

### Operations
- **INSERT**: New record in `employees` table
- **SELECT**: Email uniqueness check before insert

### SQL Example
```sql
-- Validation: Check email uniqueness
SELECT COUNT(*) FROM employees WHERE email = 'john.doe@company.com';

-- If count = 0, proceed with insert
INSERT INTO employees (
  first_name, last_name, email, phone, department, 
  position, hire_date, salary, status, created_at
) VALUES (
  'John', 'Doe', 'john.doe@company.com', '+1234567890', 
  'Engineering', 'Senior Developer', '2024-01-15', 75000.00, 
  'active', CURRENT_TIMESTAMP
);

-- Retrieve auto-generated ID
SELECT last_insert_rowid();
```

### Data Integrity
- **Primary Key**: `id` (auto-increment)
- **Unique Constraint**: `email`
- **Not Null Constraints**: `first_name`, `last_name`, `email`

---

## UI Components

Frontend pages, forms, and elements involved:

### Pages
- **index.html** - Main employee management page

### Forms
- **employeeModal** - Modal dialog with employee form
  - Form ID: `employeeForm`
  - Submit button: `saveEmployeeBtn`
  - Cancel button: Closes modal

### Form Fields
- `firstName` - Text input (required)
- `lastName` - Text input (required)
- `email` - Email input (required)
- `phone` - Text input (optional)
- `department` - Text input with suggestions (optional)
- `position` - Text input (optional)
- `hireDate` - Date picker (optional)
- `salary` - Number input (optional)

### User Interactions
1. Click "Add Employee" button in toolbar
2. Fill form fields
3. Click "Save" button
4. See success toast notification
5. See new employee in table

### JavaScript Functions
- `openEmployeeModal()` - Opens modal with empty form
- `submitEmployeeForm()` - Validates and submits data
- `addRowToTable(employee)` - Adds new row to table
- `showToast(message, type)` - Shows notification

---

## Test Scenarios

Comprehensive test scenarios for this use case:

### 1. Positive Test: Create Employee with All Fields
**Objective**: Verify successful creation with all data provided

**Steps**:
1. Login as admin
2. Navigate to employee management
3. Click "Add Employee"
4. Fill all fields with valid data
5. Click "Save"

**Expected Result**:
- HTTP 201 Created
- Employee appears in list
- Success message displayed
- Database record created

**Test Data**:
- first_name: "John"
- last_name: "Doe"
- email: "john.doe@test.com"
- phone: "+1234567890"
- department: "Engineering"
- position: "Developer"
- hire_date: "2024-01-15"
- salary: 75000

### 2. Positive Test: Create Employee with Required Fields Only
**Objective**: Verify creation works with only required fields

**Steps**: Same as above, but only fill required fields

**Expected Result**: Same as above

**Test Data**:
- first_name: "Jane"
- last_name: "Smith"
- email: "jane.smith@test.com"

### 3. Negative Test: Missing Required Field
**Objective**: Verify error when required field is empty

**Steps**:
1-4. Same as positive test
5. Leave email field empty
6. Click "Save"

**Expected Result**:
- HTTP 400 Bad Request
- Error message: "Please fill all required fields"
- Email field highlighted
- No database record created

### 4. Negative Test: Duplicate Email
**Objective**: Verify error when email already exists

**Pre-requisite**: Employee with email "existing@test.com" already exists

**Steps**:
1-4. Same as positive test
5. Enter email "existing@test.com"
6. Click "Save"

**Expected Result**:
- HTTP 400 Bad Request
- Error message: "Email address is already registered"
- Email field highlighted
- No database record created

### 5. Negative Test: Invalid Email Format
**Objective**: Verify validation of email format

**Test Data**: Use invalid emails
- "notanemail"
- "missing@domain"
- "@nodomain.com"
- "spaces in@email.com"

**Expected Result**:
- HTTP 400 Bad Request
- Error message about invalid format
- No database record created

### 6. Boundary Test: Name Length
**Objective**: Test min/max name lengths

**Test Cases**:
- Min: 1 character names
- Max: 50 character names
- Invalid: 0 characters (empty)
- Invalid: 51 characters (too long)

### 7. Boundary Test: Salary Range
**Objective**: Test salary validation

**Test Cases**:
- Valid: 0, 50000, 999999.99
- Invalid: -1 (negative)
- Invalid: 1000000 (too high)

### 8. Security Test: Unauthorized Access
**Objective**: Verify non-admin cannot create employees

**Steps**:
1. Login as non-admin user
2. Attempt API call directly

**Expected Result**:
- HTTP 403 Forbidden
- Error message: "Forbidden"
- No database record created

### 9. Security Test: Unauthenticated Access
**Objective**: Verify authentication is required

**Steps**:
1. Make API call without token

**Expected Result**:
- HTTP 401 Unauthorized
- Error message about missing token
- No database record created

### 10. Performance Test: Response Time
**Objective**: Verify acceptable performance

**Expected Result**:
- API response < 500ms
- Form submission feels instant
- No UI lag

---

## Traceability

Links to related documents and dependencies:

### Functional Specifications
- **Application Overview**: `functional_spec/application-overview.md` (Employee Management Module)
- **API Specification**: `functional_spec/api-specification.yaml` (POST /api/employees)
- **Database Schema**: `functional_spec/database-schema.md` (employees table)
- **Business Rules**: `functional_spec/business-rules.md` (Employee Management Rules)
- **UI Components**: `functional_spec/ui-components.md` (Employee Modal Form)

### Related Use Cases
- **UC-011**: View Employee List (Lists created employees)
- **UC-012**: View Employee Details (Views created employee)
- **UC-013**: Update Employee (Modifies created employee)
- **UC-014**: Delete Employee (Removes created employee)
- **UC-001**: User Login (Required for authentication)

### Dependencies
- **Depends on UC-001**: User must be logged in before creating employees
- **Required for UC-013**: Employee must exist before updating
- **Required for UC-014**: Employee must exist before deleting

### Test Cases
- TC-010-001: Create employee with all fields
- TC-010-002: Create employee with required fields only
- TC-010-003: Duplicate email validation
- TC-010-004: Missing required fields
- TC-010-005: Invalid email format
- [... see Test Scenarios section for complete list]

---

## Notes

### Implementation Details
- Employee ID is auto-generated by database (auto-increment)
- Default status is 'active' (cannot be changed during creation)
- created_at timestamp is set automatically
- Password hashing uses bcrypt with 10 salt rounds
- JWT tokens expire after 24 hours

### Known Limitations
- No email verification (emails not validated)
- No duplicate name detection (only email must be unique)
- Profile images not supported in this version
- Cannot set user_id during creation (must be linked separately)

### Future Enhancements
- Add email verification workflow
- Support bulk employee import (CSV/Excel)
- Add profile photo upload
- Implement employee templates for faster data entry
- Add employee code/badge number generation

### Related Documentation
- Employee Management User Guide
- Admin Training Manual
- API Integration Guide

---

**Document Version**: 1.0  
**Last Reviewed**: [Date]  
**Reviewed By**: [Name/Role]  
**Status**: [Draft/Review/Approved]
