# GitHub Copilot Custom Agents - GenAI in Testing

This directory contains custom GitHub Copilot Chat agents for automating various testing activities in the GenAI Testing project.

---

## 🤖 Available Agents

### 1. **Functional Specification Agent** 📋
**File**: `functional_spec_generation.agent.md`

**Purpose**: Converts use cases into comprehensive functional specifications including:
- API specifications (OpenAPI/Swagger format)
- Database schemas with relationships
- Business rules and validation logic
- Data flow diagrams
- UI component specifications

**Usage**:
```
@functional_spec Generate functional specification for UC-020 (Submit Leave Request)
@functional_spec Generate complete functional spec for leave management module
```

**Output**: Comprehensive functional specification documents in `functional_spec/` directory

---

### 2. **Test Case Generation Agent** ✅
**File**: `test_case_generation.agent.md`

**Purpose**: Converts use cases and functional specifications into executable test cases in consolidated tabular format with:
- All 10 required columns (Functional Area, Test Case ID, Description, Tags, Priority, etc.)
- Test steps and expected results
- Legacy test traceability
- 30-40% optimization through intelligent consolidation
- Multiple test types (positive, negative, edge, security, integration)

**Usage**:
```
@test_case_generation Generate test cases for UC-020 (Submit Leave Request)
@test_case_generation Generate all test cases for leave management module
@test_case_generation Perform gap analysis against legacy test cases
```

**Output**: Comprehensive test case documents in `test_cases/` directory

---

### 3. **Test Script Generation Agent** 🎭
**File**: `test_script_generation.agent.md`

**Purpose**: Converts test case documents into executable Playwright-based pytest test scripts with:
- Application inspection using Playwright MCP
- Best locator strategies (role-based, labels, text)
- Comprehensive assertions
- Configuration management (conftest.py, pytest.ini, config.ini)
- Both UI and API tests
- Proper fixtures for setup/teardown

**Usage**:
```
@test_script_generation Generate test script for TC020 (Submit Leave Request)
@test_script_generation Generate all test scripts for leave management module
@test_script_generation Inspect application and create locator reference
```

**Output**: Executable pytest test scripts in `test_scripts/` directory

---

## 🔄 Complete Testing Pipeline

### End-to-End Workflow

```mermaid
graph LR
    A[Use Cases] --> B[@functional_spec]
    B --> C[Functional Specs]
    C --> D[@test_case_generation]
    D --> E[Test Cases]
    E --> F[@test_script_generation]
    F --> G[Test Scripts]
    G --> H[Execute Tests]
```

### Step-by-Step Process

1. **Start with Use Cases** (in `use_cases/` directory)
   - UC-020: Submit Leave Request
   - UC-021: View Leave Requests
   - UC-022: Approve Leave Request
   - UC-023: Reject Leave Request

2. **Generate Functional Specifications**
   ```
   @functional_spec Generate functional spec for leave management module
   ```
   - Creates API specs, database schemas, business rules
   - Output: `functional_spec/` directory

3. **Generate Test Cases**
   ```
   @test_case_generation Generate test cases for leave management module
   ```
   - Creates consolidated test case documents
   - Output: `test_cases/leave-management/` directory
   - Examples: TC020, TC021, TC022, TC023

4. **Generate Test Scripts**
   ```
   @test_script_generation Generate test scripts for leave management test cases
   ```
   - Creates executable Playwright pytest scripts
   - Output: `test_scripts/test_leave_management/` directory
   - Includes configuration files and fixtures

5. **Execute Tests**
   ```powershell
   cd test_scripts
   pytest -m smoke
   pytest test_leave_management/
   ```

---

## 📂 Directory Structure

```
gen_ai_in_testing/
├── .github/
│   └── agents/
│       ├── functional_spec_generation.agent.md    ✅ Agent 1
│       ├── test_case_generation.agent.md          ✅ Agent 2
│       ├── test_script_generation.agent.md        ✅ Agent 3
│       └── README.md                              ← You are here
│
├── use_cases/                    # Input: Use case documents
│   ├── leave-management/
│   │   ├── UC020-submit-leave-request.md
│   │   ├── UC021-view-leave-requests.md
│   │   ├── UC022-approve-leave-request.md
│   │   └── UC023-reject-leave-request.md
│   └── ...
│
├── functional_spec/              # Output: Agent 1
│   ├── api-specification.yaml
│   ├── database-schema.md
│   ├── business-rules.md
│   └── ...
│
├── test_cases/                   # Output: Agent 2
│   ├── leave-management/
│   │   ├── TC020_Submit_Leave_Request.md
│   │   ├── TC021_View_Leave_Requests.md
│   │   ├── TC022_Approve_Leave_Request.md
│   │   └── TC023_Reject_Leave_Request.md
│   └── ...
│
└── test_scripts/                 # Output: Agent 3
    ├── conftest.py
    ├── config.ini
    ├── pytest.ini
    ├── test_leave_management/
    │   ├── test_submit_leave.py
    │   ├── test_view_leaves.py
    │   ├── test_approve_leave.py
    │   └── test_reject_leave.py
    └── ...
```

---

## 🚀 Quick Start Examples

### Example 1: Complete Module (Leave Management)

```bash
# Step 1: Generate functional specs
@functional_spec Generate functional specification for leave management module (UC020-UC023)

# Step 2: Generate test cases
@test_case_generation Generate test cases for leave management module

# Step 3: Generate test scripts
@test_script_generation Generate test scripts for leave management test cases

# Step 4: Run tests
cd test_scripts
pytest test_leave_management/ -v
```

### Example 2: Single Feature (Submit Leave)

```bash
# Step 1: Functional spec
@functional_spec Generate functional spec for UC-020 (Submit Leave Request)

# Step 2: Test cases
@test_case_generation Generate test cases for UC-020

# Step 3: Test scripts
@test_script_generation Generate test script for TC020

# Step 4: Run test
cd test_scripts
pytest test_leave_management/test_submit_leave.py -v
```

### Example 3: Application Inspection

```bash
# Inspect application with Playwright MCP
@test_script_generation Inspect leave management page and document all locators
```

---

## 🎯 Agent Capabilities Comparison

| Feature | Functional Spec | Test Case Gen | Test Script Gen |
|---------|----------------|---------------|----------------|
| **Input** | Use cases | Use cases + Func specs | Test cases |
| **Output** | API specs, DB schemas | Test case documents | Executable scripts |
| **Format** | YAML, Markdown, Mermaid | Consolidated tables | Python (pytest) |
| **Tools** | File creation, diagrams | File creation, analysis | Playwright MCP, pytest |
| **Coverage** | System design | Test scenarios | Automation code |
| **Traceability** | UC → Spec | UC → TC | TC → Script |

---

## 🔧 Configuration

### Agent 3 (Test Scripts) Configuration

All test script configuration is in `test_scripts/config.ini`:

```ini
[DEFAULT]
base_url = http://localhost:3000
headless = false
timeout = 30000

[credentials]
admin_email = admin@company.com
admin_password = Admin@2025!Secure
```

**To change environment**:
- Edit `test_scripts/config.ini`
- Update URLs, credentials, timeouts

---

## 📊 Current Status

### Completed ✅

**Functional Specifications** (Agent 1):
- ✅ API Specification (OpenAPI format)
- ✅ Database Schema
- ✅ Business Rules
- ✅ Data Flow Diagrams
- ✅ Application Overview
- ✅ Authentication Specification
- ✅ UI Components

**Test Cases** (Agent 2):
- ✅ Leave Management Module
  - TC020: Submit Leave Request (14 tests)
  - TC021: View Leave Requests (12 tests)
  - TC022: Approve Leave Request (10 tests)
  - TC023: Reject Leave Request (9 tests)
- Total: 45 test cases with 100% coverage

**Test Scripts** (Agent 3):
- ✅ Configuration files (conftest.py, pytest.ini, config.ini)
- ✅ Authentication tests (test_login.py - example)
- ✅ Framework setup complete
- 🔄 Ready to generate more scripts

### To Be Generated 🔄

**Test Scripts** (using Agent 3):
- Employee Management (TC010-TC014)
- Leave Management (TC020-TC023)
- Attendance (TC030-TC031)
- Dashboard (TC040)

---

## 📚 Documentation

### Agent Documentation

1. **Functional Spec Agent**:
   - Agent definition: `functional_spec_generation.agent.md`
   - Usage guide: `FUNCTIONAL-SPEC-AGENT-SUMMARY.md`

2. **Test Case Agent**:
   - Agent definition: `test_case_generation.agent.md`
   - Usage guide: `HOW-TO-USE-TEST-CASES.md`
   - Template: `templates/test-case-template.md`
   - Summary: `TEST-CASE-AGENT-SUMMARY.md`

3. **Test Script Agent**:
   - Agent definition: `test_script_generation.agent.md`
   - Usage guide: `test_scripts/README.md`
   - Quick start: `test_scripts/QUICK_START.md`

---

## 🛠️ Technical Stack

### Agent 1: Functional Specification
- **Tools**: File creation, Mermaid diagrams
- **Formats**: YAML (OpenAPI), Markdown, Mermaid
- **Output**: Documentation and specifications

### Agent 2: Test Case Generation
- **Tools**: File reading, analysis, creation
- **Format**: Markdown tables (consolidated format)
- **Output**: Test case documents with traceability

### Agent 3: Test Script Generation
- **Framework**: Playwright + pytest
- **Language**: Python 3.8+
- **Tools**: Playwright MCP (browser automation)
- **Format**: Python test scripts
- **Features**:
  - Role-based locators
  - Fixtures for setup/teardown
  - Configuration management
  - HTML reports
  - Parallel execution support

---

## 🎓 Best Practices

### Using the Agents

1. **Sequential Generation**:
   - Always follow the order: Use Cases → Func Specs → Test Cases → Test Scripts
   - Each agent builds on the previous output

2. **Module-Based Approach**:
   - Generate by module (e.g., leave management)
   - Easier to review and maintain

3. **Iterative Refinement**:
   - Review generated output
   - Provide feedback to regenerate
   - Customize as needed

4. **Traceability**:
   - Maintain links: UC → Spec → TC → Script
   - Use consistent IDs (UC-020 → TC020 → test_submit_leave.py)

---

## 🔍 Troubleshooting

### Agent Not Found
```
Error: No agent found with name "@test_script_generation"
```
**Solution**: Check agent file exists in `.github/agents/` directory

### Application Not Running
```
Error: page.goto: net::ERR_CONNECTION_REFUSED
```
**Solution**: Start application first:
```powershell
cd d:\WORK\HCL\DEMO-APP\gen_ai_in_testing
npm start
```

### Playwright Browser Not Installed
```
Error: Executable doesn't exist at ...
```
**Solution**:
```powershell
playwright install chromium
```

---

## 📞 Support

For questions or issues:
1. Check agent documentation files
2. Review example outputs
3. Consult logs in `test_results/logs/`

---

## 🎯 Next Steps

1. ✅ **Agents Created**: All 3 agents operational
2. ✅ **Sample Output**: Example test cases and scripts generated
3. 🔄 **Generate More**: Use agents to create remaining test scripts
4. 🔄 **Execute Tests**: Run automated tests with pytest
5. 🔄 **CI/CD Integration**: Set up continuous testing

---

**Last Updated**: December 6, 2025  
**Pipeline**: Use Cases → Functional Specs → Test Cases → Test Scripts  
**Agents**: 3 custom agents for complete testing automation  
**Status**: Ready for production use
