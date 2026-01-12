# Test Case Template Example

This template shows the complete structure of a generated test case document with realistic examples.

---

# Test Cases: Create Employee

**Use Case Reference**: UC-010 - Create Employee  
**Module**: Employee Management  
**Total Test Cases**: 12 (Optimized from 18 use case scenarios)  
**Generated From**: Use Case UC-010 + Functional Specification  
**Date Generated**: December 6, 2025  
**Last Updated**: December 6, 2025  

---

## Background

**Common Preconditions**:
- Given application is deployed and accessible at http://localhost:3000
- And database is seeded with test users and departments
- And admin user is authenticated with valid JWT token
- And API endpoints are available and responding

**Test Environment**:
- **Application URL**: http://localhost:3000
- **API Base URL**: http://localhost:3000/api
- **Test Database**: employee_mgmt_test_db
- **Test Users**: 
  - admin@test.com (Administrator role)
  - employee@test.com (Employee role)

**Test Data Setup**:
- Departments table populated with: Engineering, HR, Sales
- Users table has admin and employee accounts
- Employees table has at least 2 existing employee records

---

## Test Cases

| Functional Area | Test Case ID | Description | Tags | Priority | Test Case Source | Covered in Legacy | Legacy Test Traceability | Test Steps | Expected Results |
|----------------|--------------|-------------|------|----------|------------------|-------------------|-------------------------|------------|------------------|
| API Testing | TC010-01 | Verify admin can create employee with all required fields | @positive, API, Sanity | High | New | No | Not in legacy | 1. Authenticate as admin user<br>2. Send POST request to /api/employees<br>3. Request body: {"first_name": "John", "last_name": "Doe", "email": "john.doe@test.com", "department": "Engineering"}<br>4. Verify response status<br>5. Verify employee appears in database<br>6. Send GET request to /api/employees<br>7. Verify new employee in list | - HTTP 201 Created<br>- Response contains employee object with id<br>- Response has first_name: "John", last_name: "Doe"<br>- Employee record in database with status: "active"<br>- Employee appears in GET /api/employees response<br>- created_at and updated_at timestamps set |
| API Testing | TC010-02 | Verify admin can create employee with all fields (required + optional) | @positive, API, Regression | High | New | Partially | Legacy TC-EMP-02 covers basic creation but not optional fields | 1. Authenticate as admin user<br>2. Send POST to /api/employees<br>3. Body: {"first_name": "Jane", "last_name": "Smith", "email": "jane.smith@test.com", "department": "HR", "phone": "555-1234", "hire_date": "2025-01-01", "salary": 75000.00}<br>4. Verify response<br>5. Query database for employee record<br>6. Verify all optional fields stored | - HTTP 201 Created<br>- All fields in response match request<br>- phone: "555-1234" stored correctly<br>- hire_date: "2025-01-01" stored correctly<br>- salary: 75000.00 stored correctly<br>- Optional fields not NULL in database |
| Data Validation | TC010-03 | Verify all required field validations (first_name, last_name, email) | @negative, API, Regression | High | New | Partially | Extends legacy TC-EMP-03 with specific validation messages | 1. Authenticate as admin<br>2. POST /api/employees with missing first_name: {"last_name": "Test", "email": "test@test.com"}<br>3. Verify HTTP 400 and error message<br>4. POST with missing last_name: {"first_name": "Test", "email": "test@test.com"}<br>5. Verify HTTP 400<br>6. POST with missing email: {"first_name": "Test", "last_name": "User"}<br>7. Verify HTTP 400<br>8. POST with all required fields<br>9. Verify HTTP 201 | - Missing first_name: HTTP 400, error: "First name is required"<br>- Missing last_name: HTTP 400, error: "Last name is required"<br>- Missing email: HTTP 400, error: "Email is required"<br>- All required present: HTTP 201, employee created<br>- Validation errors are specific and helpful |
| Data Validation | TC010-04 | Verify email format and uniqueness validations | @negative, API, Regression | High | New | Yes | Legacy TC-EMP-04 covers email validation | 1. Authenticate as admin<br>2. POST /api/employees with invalid email: {"first_name": "Test", "last_name": "User", "email": "invalid-email"}<br>3. Verify HTTP 400<br>4. POST with duplicate email: {"first_name": "New", "last_name": "User", "email": "existing@test.com"}<br>5. Verify HTTP 400<br>6. POST with valid unique email<br>7. Verify HTTP 201 | - Invalid format: HTTP 400, error: "Invalid email format"<br>- Duplicate email: HTTP 400, error: "Email already registered"<br>- Valid unique email: HTTP 201, employee created<br>- Email validation occurs before database insert |
| Business Logic | TC010-05 | Verify business rule validations (hire_date, salary) | @negative, API, Regression | Medium | New | No | Not in legacy | 1. Authenticate as admin<br>2. POST with future hire_date: {"first_name": "Test", "last_name": "User", "email": "test1@test.com", "hire_date": "2026-01-01"}<br>3. Verify HTTP 400<br>4. POST with negative salary: {"first_name": "Test", "last_name": "User", "email": "test2@test.com", "salary": -1000}<br>5. Verify HTTP 400<br>6. POST with zero salary (edge case)<br>7. Verify result<br>8. POST with valid date and salary<br>9. Verify HTTP 201 | - Future hire_date: HTTP 400, error: "Hire date cannot be in future"<br>- Negative salary: HTTP 400, error: "Salary must be positive"<br>- Zero salary: HTTP 400 or 201 (depends on business rule)<br>- Valid values: HTTP 201<br>- Business rules enforced server-side |
| Security Testing | TC010-06 | Verify only admin can create employee (role-based access control) | @negative, Security, Regression | High | New | Partially | Legacy TC-AUTH-08 covers basic auth, not role checks | 1. Authenticate as employee user (non-admin)<br>2. POST /api/employees with valid data: {"first_name": "Test", "last_name": "User", "email": "test@test.com"}<br>3. Verify HTTP 403<br>4. Verify employee not created in database<br>5. Authenticate as admin<br>6. POST same data<br>7. Verify HTTP 201 | - Employee role: HTTP 403 Forbidden<br>- Error message: "Insufficient permissions"<br>- No employee record created by employee user<br>- Admin role: HTTP 201, employee created<br>- Role check happens before validation<br>- JWT token role verified server-side |
| Security Testing | TC010-07 | Verify unauthenticated request is rejected | @negative, Security, Sanity | High | Legacy (Retained) | N/A | Self: TC-AUTH-01 | 1. Remove authentication token (or use invalid token)<br>2. POST /api/employees with valid data<br>3. Verify HTTP 401<br>4. Verify no employee created<br>5. Add valid token<br>6. POST same data<br>7. Verify HTTP 201 | - No token: HTTP 401 Unauthorized<br>- Error: "Authentication required"<br>- Invalid token: HTTP 401<br>- No database changes without auth<br>- Valid token: HTTP 201<br>- Token validation middleware working |
| Database Operations | TC010-08 | Verify database integrity constraints and auto-generated fields | @positive, Database, Regression | Medium | New | No | Not in legacy | 1. Authenticate as admin<br>2. POST /api/employees with valid data<br>3. Get employee ID from response<br>4. Query database: SELECT * FROM employees WHERE id = [new_id]<br>5. Verify all fields<br>6. Check constraints: UNIQUE on email, NOT NULL on required fields<br>7. Verify auto-generated fields set | - Employee record exists in database<br>- ID is auto-generated (integer, sequential)<br>- created_at timestamp set to current time<br>- updated_at timestamp equals created_at<br>- status defaults to "active"<br>- UNIQUE constraint on email enforced<br>- NOT NULL constraint on required fields |
| Edge Cases | TC010-09 | Verify maximum field length boundaries | @edge, API, Regression | Medium | New | No | Not in legacy | 1. Authenticate as admin<br>2. POST with first_name = 50 characters (max)<br>3. Verify HTTP 201<br>4. POST with first_name = 51 characters (over max)<br>5. Verify HTTP 400<br>6. POST with email = 255 characters (max)<br>7. Verify HTTP 201 or 400 (based on format validity)<br>8. POST with email = 256 characters<br>9. Verify HTTP 400 | - 50 char first_name: HTTP 201, no truncation<br>- 51 char first_name: HTTP 400, error: "First name max 50 characters"<br>- 255 char email: Depends on format validity<br>- 256 char email: HTTP 400<br>- Length validation before database insert<br>- No silent truncation |
| Edge Cases | TC010-10 | Verify minimum field length boundaries | @edge, API, Regression | Low | New | No | Not in legacy | 1. Authenticate as admin<br>2. POST with first_name = 1 character<br>3. Verify response (business rule dependent)<br>4. POST with first_name = empty string ""<br>5. Verify HTTP 400 (required field)<br>6. POST with email = minimum valid "a@b.c"<br>7. Verify HTTP 201 or 400 | - 1 char first_name: HTTP 201 or 400 (business rule)<br>- Empty string: HTTP 400, treated as missing<br>- Minimum valid email: HTTP 201 if unique<br>- Minimum length validation consistent |
| Performance Testing | TC010-11 | Verify employee creation response time meets performance requirements | @positive, Performance, Regression | Medium | New | No | Performance not tested in legacy | 1. Authenticate as admin<br>2. Record start time<br>3. POST /api/employees with valid data<br>4. Record end time<br>5. Calculate response time<br>6. Verify response time < 500ms (requirement)<br>7. Repeat 10 times and calculate average | - Response time < 500ms for single request<br>- Average response time < 500ms over 10 requests<br>- Database insert time < 100ms<br>- bcrypt hashing (if any) < 200ms<br>- Total API response time acceptable |
| Integration Testing | TC010-12 | Verify created employee appears in all related views and endpoints | @positive, Integration, E2E | High | New | No | Not in legacy | 1. Authenticate as admin<br>2. POST /api/employees - create new employee<br>3. Save employee ID from response<br>4. GET /api/employees - verify in list<br>5. GET /api/employees/[id] - verify details<br>6. GET /api/dashboard/stats - verify totalEmployees incremented<br>7. Navigate to UI employee list page<br>8. Verify employee visible in UI table | - Employee in GET /api/employees list<br>- Employee details accessible via GET /api/employees/:id<br>- Dashboard totalEmployees count increased by 1<br>- Employee visible in UI table<br>- All endpoints show consistent data<br>- Data synchronization across modules |

---

## Test Data Requirements

### Users (Pre-existing)

| Username | Role | Password | Purpose |
|----------|------|----------|---------|
| admin@test.com | Administrator | Admin@123 | Admin access for create operations |
| employee@test.com | Employee | Emp@123 | Testing role-based access control |

### Employees (Pre-existing for validation tests)

| ID | First Name | Last Name | Email | Status | Purpose |
|----|------------|-----------|-------|--------|---------|
| 1 | Existing | User | existing@test.com | active | Duplicate email validation |
| 2 | Another | User | another@test.com | active | General testing |

### Departments (Pre-existing)

| ID | Name | Purpose |
|----|------|---------|
| 1 | Engineering | Valid department reference |
| 2 | HR | Valid department reference |
| 3 | Sales | Valid department reference |

### Test Data for Creating Employees

#### Valid Test Data

| First Name | Last Name | Email | Department | Phone | Hire Date | Salary | Purpose |
|------------|-----------|-------|------------|-------|-----------|--------|---------|
| John | Doe | john.doe@test.com | Engineering | | | | Required fields only |
| Jane | Smith | jane.smith@test.com | HR | 555-1234 | 2025-01-01 | 75000.00 | All fields |
| Test | User | test.user@test.com | Sales | | 2024-12-01 | 60000.00 | With optional fields |

#### Invalid Test Data

| First Name | Last Name | Email | Issue | Expected Error |
|------------|-----------|-------|-------|----------------|
| | Doe | test@test.com | Missing first_name | "First name is required" |
| John | | test@test.com | Missing last_name | "Last name is required" |
| John | Doe | | Missing email | "Email is required" |
| John | Doe | invalid-email | Invalid email format | "Invalid email format" |
| John | Doe | existing@test.com | Duplicate email | "Email already registered" |
| Test | User | test1@test.com (hire_date: 2026-01-01) | Future hire date | "Hire date cannot be in future" |
| Test | User | test2@test.com (salary: -1000) | Negative salary | "Salary must be positive" |

#### Boundary Test Data

| Field | Value | Purpose |
|-------|-------|---------|
| first_name | 50 characters: "A" * 50 | Maximum length |
| first_name | 51 characters: "A" * 51 | Over maximum |
| first_name | 1 character: "A" | Minimum length |
| email | 255 characters: valid email with 255 chars | Maximum length |
| email | 256 characters: valid email with 256 chars | Over maximum |
| email | "a@b.c" | Minimum valid email |

---

## Dependencies

### Prerequisite Test Cases

Must pass before executing this suite:
- **TC001-01**: Admin Login - Required for authentication
- **TC002-01**: Token Validation - JWT token must be valid

### Use Case Dependencies

This test suite implements:
- **UC-010**: Create Employee (primary)

Related use cases:
- **UC-011**: View Employee List (verified in TC010-12)
- **UC-040**: View Dashboard Stats (verified in TC010-12)

### API Dependencies

Required endpoints must be available:
- **POST /api/auth/login** - For authentication
- **POST /api/employees** - Primary endpoint under test
- **GET /api/employees** - For verification
- **GET /api/employees/:id** - For verification
- **GET /api/dashboard/stats** - For integration test

### Database Dependencies

Required tables and data:
- **users** table - Must have admin and employee test users
- **employees** table - Must have at least 2 existing records
- **departments** table - Must have Engineering, HR, Sales
- Database must support:
  - UNIQUE constraint on employees.email
  - NOT NULL constraint on required fields
  - Auto-increment on employees.id

### Environment Dependencies

- Node.js server running on port 3000
- Database server accessible
- Test database seeded with test data
- JWT secret key configured

---

## Test Execution Guidelines

### Execution Order

1. **Run TC010-07 first** (Authentication check) - If fails, stop suite
2. **Run TC010-06** (Role-based access) - Verify RBAC working
3. **Run positive tests** (TC010-01, TC010-02) - Establish baseline
4. **Run validation tests** (TC010-03, TC010-04, TC010-05) - Field validations
5. **Run boundary tests** (TC010-09, TC010-10) - Edge cases
6. **Run integration test** (TC010-12) - End-to-end verification
7. **Run performance test** (TC010-11) - Non-blocking, can run separately

### Estimated Execution Time

- Manual Execution: ~45 minutes (all 12 test cases)
- Automated Execution: ~3 minutes (API tests), ~8 minutes (with UI)
- Per Test Case: Average 2-4 minutes manual, 15-30 seconds automated

### Parallel Execution

Tests that can run in parallel (independent):
- TC010-01, TC010-02 (use different emails)
- TC010-03, TC010-04, TC010-05 (validation tests, no database changes)
- TC010-09, TC010-10 (boundary tests, read-only or independent)

Tests that should run sequentially (have side effects):
- TC010-12 (integration test, affects multiple modules)
- TC010-11 (performance test, needs clean environment)

### Test Environment Reset

**Before suite**:
- Ensure 2 existing employees in database
- Verify departments exist
- Clear any previous test employees (email pattern: *@test.com)
- Restart API server (optional, for clean state)

**After suite**:
- Optional: Delete test employees created (keep for audit or manual verification)
- Do not delete pre-existing test data

**Between tests**:
- No cleanup needed for most tests (use unique emails)
- TC010-12 may require cleanup of created employee

---

## Traceability

### Use Case Mapping

| Test Case | Use Case Section | Coverage |
|-----------|------------------|----------|
| TC010-01, TC010-02 | UC-010 Basic Flow | 100% |
| TC010-03, TC010-04, TC010-05 | UC-010 Business Rules | 100% |
| TC010-06, TC010-07 | UC-010 Preconditions (Admin only, Authenticated) | 100% |
| TC010-08 | UC-010 Database Impact | 100% |
| TC010-09, TC010-10 | UC-010 Data Requirements (boundaries) | 100% |
| TC010-11 | UC-010 Non-functional Requirements | 100% |
| TC010-12 | UC-010 Postconditions + Integration | 100% |

### Functional Specification Mapping

| Test Case | Functional Spec Section | Document |
|-----------|------------------------|----------|
| TC010-01, TC010-02 | POST /api/employees | api-specification.yaml |
| TC010-03, TC010-04, TC010-05 | Validation Rules | business-rules.md |
| TC010-06, TC010-07 | Authentication & Authorization | authentication.md |
| TC010-08 | employees table schema | database-schema.md |
| TC010-12 | Employee Management UI | ui-components.md |

### Business Rules Coverage

| Business Rule | Test Cases | Status |
|---------------|------------|--------|
| BR-001: Email must be unique | TC010-04 | ✅ Covered |
| BR-002: Admin only can create | TC010-06 | ✅ Covered |
| BR-003: Required fields enforced | TC010-03 | ✅ Covered |
| BR-004: Email format validation | TC010-04 | ✅ Covered |
| BR-005: Hire date cannot be future | TC010-05 | ✅ Covered |
| BR-006: Salary must be positive | TC010-05 | ✅ Covered |
| BR-007: Auto-generate employee ID | TC010-08 | ✅ Covered |
| BR-008: Default status = "active" | TC010-08 | ✅ Covered |
| BR-009: Response time < 500ms | TC010-11 | ✅ Covered |

---

## Notes

### Implementation Details

1. **Email Uniqueness**: Enforced by UNIQUE constraint in database. API should check before insert to provide better error message.

2. **Password Hashing**: Employees don't have passwords in this system. Authentication is through separate users table.

3. **Salary Field**: Optional field. Business decision needed: Allow $0 salary? Currently treated as invalid in TC010-05.

4. **Phone Validation**: No format validation specified. Stored as string. Consider adding phone format validation in future.

5. **Department Reference**: Currently stored as string. Consider foreign key to departments table for referential integrity.

### Known Limitations

1. **Concurrent Creates**: No test for simultaneous employee creation with same email. Race condition possible.

2. **Bulk Create**: No API endpoint for bulk employee creation. Each employee must be created individually.

3. **Field Length**: Maximum lengths assumed (50 for names, 255 for email). Confirm with database schema.

4. **Soft Delete**: Delete operation not tested here (see TC014). If soft delete, status should change to "inactive".

### Future Enhancements

1. **Add validation for phone format**: (###) ###-#### or similar
2. **Add department foreign key**: Ensure department exists before creating employee
3. **Add bulk create API**: POST /api/employees/bulk with array of employees
4. **Add email verification**: Send welcome email, verify email address
5. **Add audit logging**: Track who created employee and when

### Test Maintenance

- **When to update**: 
  - Use case UC-010 changes
  - API specification changes
  - Business rules change
  - Database schema changes

- **How to update**:
  1. Update use case document first
  2. Regenerate test cases: `@test_case_generation Regenerate test cases for UC-010`
  3. Review changes
  4. Update automated test scripts

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-12-06 | Test Case Generation Agent | Initial generation from UC-010 |

---

**End of Test Case Document**
