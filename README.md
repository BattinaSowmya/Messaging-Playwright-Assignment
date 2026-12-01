# Messaging Application – Playwright Automation Framework

## 1. Project Overview

A UI automation framework developed using **Playwright and TypeScript** to test a simple messaging application.

The framework uses Page Object Model (POM), custom Playwright fixtures, API mocking, and GitHub Actions for CI/CD execution.

## 2. Tech Stack

- Playwright
- TypeScript
- Node.js and npm
- Python 3 (local application server)
- Git and GitHub
- GitHub Actions
- Playwright HTML Reporter

## 3. Project Structure

```text
Messaging-Playwright-Assignment/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
├── app/
│   └── dummy-messaging-app.html
├── fixtures/
│   └── messaging.fixture.ts
├── pages/
│   └── MessagingPage.ts
├── test-data/
│   └── messages.ts
├── tests/
│   └── messaging.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## 4. Setup and Execution

### Prerequisites

- Node.js 22 or compatible
- npm
- Python 3
- Git

### Clone the repository

```bash
git clone https://github.com/BattinaSowmya/Messaging-Playwright-Assignment.git
cd Messaging-Playwright-Assignment
```

### Install dependencies and browser

```bash
npm ci
npx playwright install chromium
```

### Run the application manually (optional)

```bash
python3 -m http.server 4173 --bind 127.0.0.1 --directory app
```

Application URL:

`http://127.0.0.1:4173/dummy-messaging-app.html`

The application server is automatically started by Playwright's `webServer` configuration during test execution.

### Run tests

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

## 5. Test Coverage

The framework covers five scenarios:

| Scenario | Validation |
|---|---|
| Successful message submission | Message displayed and input cleared |
| Empty message submission | API request is not triggered |
| API failure (HTTP 500) | Message is not displayed and input retains its value |
| Multiple messages | Multiple messages are submitted and displayed correctly |
| Special characters | Special characters, numbers, and emojis are handled correctly |

## 6. Framework Design

The framework follows the **Page Object Model (POM)** design pattern.

- **Page Object:** Centralizes locators and reusable UI actions in `MessagingPage.ts`.
- **Custom Fixtures:** `messaging.fixture.ts` initializes the page object and navigates to the application, avoiding repeated setup code.
- **Test Data:** Reusable test data is maintained separately in `test-data/messages.ts`.

This structure improves readability, reusability, and maintainability.

## 7. API Mocking Approach

Since the application does not have a real backend, Playwright's `page.route()` is used to intercept the `POST /api/send-message` request and return controlled mock responses.

Scenarios include:
- Successful API response.
- HTTP 500 server error.
- Multiple message submissions.

**Reason for choosing this approach:** It eliminates backend dependency and provides predictable, repeatable test execution while allowing positive and negative API scenarios to be validated.

## 8. Reporting and CI/CD

**Reporting:** Playwright's built-in HTML reporter generates execution reports containing test results, execution details, and failure information.

View the report locally:

```bash
npx playwright show-report
```

**CI/CD:** GitHub Actions automatically executes the automation suite on pushes and pull requests to the `main` branch.

The workflow performs dependency installation, browser setup, TypeScript validation, test execution, and HTML report artifact upload. The report upload is configured to run even when tests fail.

## 9. AI Tools Used and Technical Decisions

### AI Tools Used

**ChatGPT** was used as an assistance tool for:
- Understanding assignment requirements.
- Exploring framework design and implementation approaches.
- Troubleshooting and reviewing code.
- Improving technical documentation.

The implementation and test execution were validated as part of the development process.

### Key Technical Decisions

| Decision | Reason |
|---|---|
| Playwright with TypeScript | Type safety and maintainable automation |
| Page Object Model | Separation of UI interactions and test logic |
| Custom Playwright fixtures | Reusable test setup and reduced duplication |
| `page.route()` | Backend-independent API mocking |
| Playwright HTML reporter | Detailed reporting without additional dependencies |
| GitHub Actions | Automated CI/CD execution |

## 10. Future Improvements

Potential enhancements as the framework grows:

- Cross-browser execution using Firefox and WebKit.
- Environment-specific configurations.
- Reusable authentication and test data fixtures.
- API contract validation.
- Allure reporting for advanced reporting needs.
- Integration with test management tools such as Jira and Zephyr.
- Docker-based execution for consistent environments.

---

**Conclusion:** This project demonstrates a lightweight and maintainable Playwright TypeScript automation framework with reusable components, API mocking, HTML reporting, and CI/CD integration.