# Migration Test Automation Suite

This repository contains automated functional and E2E tests for the Book Service and PetClinic applications, designed to validate consistency between Source and Target environments during migration.

## Project Structure

- `functional_tests_book_service/`: Playwright tests for the Book Store application.
- `functional_tests_petclinic/`: Playwright tests for the Spring PetClinic application.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Setup Instructions

Choose the project you want to work with and navigate to its directory:

```powershell
# For Book Service
cd functional_tests_book_service

# For PetClinic
cd functional_tests_petclinic
```

Inside the project directory, install dependencies:

```powershell
npm install
```

Install Playwright browsers:

```powershell
npx playwright install
```

## Configuration

Each project uses a `.env` file to manage environment URLs. Ensure your `.env` file is configured correctly (e.g., in `functional_tests_book_service/`):

```dotenv
SOURCE_BASE_URL=https://source-env-url
TARGET_BASE_URL=https://target-env-url
```

## Running Tests

Tests are organized into two Playwright projects: `Source Environment` and `Target Environment`.

### Run all tests in both environments
```powershell
npx playwright test
```

### Run tests for a specific environment
```powershell
npx playwright test --project="Target Environment"
npx playwright test --project="Source Environment"
```

### Debugging & Visual Execution
To see the browser during execution and run tests sequentially:
```powershell
npx playwright test --headed --workers=1
```

### Run a specific test case
```powershell
npx playwright test -g "TC-E2E-002"
```

### Run tests in a specific file
```powershell
npx playwright test tests/book_store.spec.ts
```

## Viewing Reports

After running tests, a report is generated. To view it:
```powershell
npx playwright show-report
```

## Troubleshooting

- **Timeout Issues**: If tests fail due to timeouts, check if the environment is responding or increase the timeout in `playwright.config.ts`.
- **Browser Issues**: Run `npx playwright install` to ensure browsers are up to date.
- **Environment Variables**: Ensure `.env` files exist in the project root folders (`functional_tests_book_service/` or `functional_tests_petclinic/`).
