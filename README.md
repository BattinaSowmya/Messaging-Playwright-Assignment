# Messaging Application – Playwright Automation

## Project Overview

This project contains an end-to-end automation framework developed using Playwright and TypeScript to test a simple messaging application.

The framework validates message submission, input handling, multiple message submissions, and API failure scenarios.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Git and GitHub
- HTML
- Python HTTP Server (for local application hosting)

## Project Structure

```text
Messaging-Playwright-Assignment/
│
├── app/
│   └── dummy-messaging-app.html
│
├── fixtures/
│
├── pages/
│   └── MessagingPage.ts
│
├── test-data/
│   └── messages.ts
│
├── tests/
│   └── messaging.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Framework Design

The framework follows the Page Object Model (POM) design pattern.

- **Pages:** Contains page classes, locators, and reusable application actions.
- **Tests:** Contains test scenarios and validation logic.
- **Test Data:** Maintains reusable test data separately from test scripts.
- **App:** Contains the dummy messaging application.
- **Playwright Config:** Defines browser settings, test execution, reporting, and local web server configuration.

## Automated Test Scenarios

The following scenarios are covered:

1. Verify successful message submission.
2. Verify that an empty message is not submitted.
3. Verify application behavior when the API returns an HTTP 500 response.
4. Verify that multiple messages can be submitted successfully.
5. Verify message submission with special characters.

## API Mocking

The application does not have a real backend service.

Playwright's `page.route()` is used to intercept API requests and mock API responses.

This allows the framework to validate both successful and unsuccessful API scenarios without depending on an external backend.

## Prerequisites

- Node.js
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/BattinaSowmya/Messaging-Playwright-Assignment.git
```

Navigate to the project directory:

```bash
cd Messaging-Playwright-Assignment
```

Install dependencies:

```bash
npm install
```

Install the Playwright Chromium browser:

```bash
npx playwright install chromium
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run TypeScript validation:

```bash
npx tsc --noEmit
```

## Test Reports

Generate and view the HTML report:

```bash
npx playwright show-report
```

The HTML report provides test execution results and details about failed tests.

## Notes

- The application is hosted locally using Python's HTTP server.
- API responses are mocked using Playwright route interception.
- The framework is configured to support parallel test execution.
- Test data and page interactions are maintained separately to improve reusability and maintainability.