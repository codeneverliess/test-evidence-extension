# Test Evidence Recorder

A Chrome extension for capturing **step-by-step test execution evidence** and generating a structured **Microsoft Word (`.docx`) test evidence report**.

The goal is to make manual test evidence collection faster and more consistent by allowing testers to capture screenshots directly from the browser while executing a test case.

---

## 🚀 Overview

During manual testing, testers often need to:

1. Execute a test step.
2. Take a screenshot.
3. Save the screenshot.
4. Record what action was performed.
5. Record the expected result.
6. Record the actual result.
7. Record whether the step passed or failed.
8. Manually prepare a test evidence document.

This becomes especially time-consuming for applications with long end-to-end workflows.

**Test Evidence Recorder** simplifies this process.

```text
                    Test Execution
                          │
                          ▼
                 Chrome Extension
                          │
             ┌────────────┴────────────┐
             │                         │
             ▼                         ▼
       Step Details              Screenshot
             │                         │
             └────────────┬────────────┘
                          ▼
                    Test Run
                          │
                          ▼
                  Word Report (.docx)
```

---

## ✨ Features

### Current Features

* Create a new test run
* Enter test case name
* Capture browser screenshots
* Add step descriptions
* Add expected results
* Add actual results
* Mark step status:

  * PASS
  * FAIL
  * BLOCKED
* Display captured evidence
* Generate a Word document
* Embed screenshots directly into the Word document
* Generate a structured evidence report
* Preserve screenshot aspect ratio
* Run completely from a Chrome extension

---

## 📸 Example Workflow

### 1. Start a Test Run

Enter the test case name:

```text
Create Sales Order
```

### 2. Execute a Test Step

For example:

```text
Action:
Login to Dynamics

Expected Result:
User should be logged in successfully.

Actual Result:
User was logged in successfully.

Status:
PASS
```

### 3. Capture Evidence

Click:

```text
Capture Step
```

The extension captures the current browser screen and associates it with the test step.

### 4. Continue Testing

Repeat the process:

```text
Step 1 → Login
Step 2 → Navigate to Orders
Step 3 → Create Sales Order
Step 4 → Submit Order
```

### 5. Generate Report

Click:

```text
Generate Word
```

The extension generates a `.docx` report containing the test information, step details, status and screenshots.

---

# 🏗️ Architecture

The project is currently designed as a lightweight Chrome extension.

```text
┌─────────────────────────────────────┐
│          Chrome Browser             │
│                                     │
│  ┌───────────────────────────────┐  │
│  │       Popup UI                │  │
│  │                               │  │
│  │ Test Case                     │  │
│  │ Step Description              │  │
│  │ Expected Result               │  │
│  │ Actual Result                 │  │
│  │ Status                        │  │
│  │ Capture Step                  │  │
│  │ Generate Word                 │  │
│  └───────────────┬───────────────┘  │
│                  │                  │
│                  ▼                  │
│          Evidence Model            │
│                  │                  │
│                  ▼                  │
│          Word Report Service        │
│                  │                  │
│                  ▼                  │
│             docx library             │
└──────────────────┼──────────────────┘
                   │
                   ▼
            Test Evidence.docx
```

---

# 🛠️ Technology Stack

| Technology       | Purpose                  |
| ---------------- | ------------------------ |
| TypeScript       | Application development  |
| Chrome Extension | Browser integration      |
| Vite             | Build and bundling       |
| `docx`           | Word document generation |
| HTML             | Popup UI                 |
| CSS              | Popup styling            |
| Git              | Version control          |
| GitHub           | Source code repository   |

---

# 📁 Project Structure

```text
test-evidence-extension/
│
├── src/
│   │
│   ├── models/
│   │   └── evidence.ts
│   │
│   ├── services/
│   │   └── word-report.ts
│   │
│   ├── popup.html
│   ├── popup.ts
│   └── ...
│
├── public/
│   └── ...
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

---

# 💻 Local Development

## Prerequisites

Install:

* Node.js
* npm
* Google Chrome

Verify Node.js:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

---

## Install Dependencies

Clone the repository:

```bash
git clone https://github.com/codeneverliess/test-evidence-extension.git
```

Navigate into the project:

```bash
cd test-evidence-extension
```

Install dependencies:

```bash
npm install
```

---

# ▶️ Development

Run the development build:

```bash
npm run dev
```

For the Chrome extension, build the project:

```bash
npm run build
```

The generated extension will be available under:

```text
dist/
```

---

# 🌐 Load the Extension in Chrome

Open:

```text
chrome://extensions
```

Enable:

```text
Developer mode
```

Click:

```text
Load unpacked
```

Select the project's:

```text
dist/
```

directory.

The extension should now appear in Chrome.

---

# 🧪 Testing the Extension

A basic test flow:

```text
1. Open a web application.

2. Open Test Evidence Recorder.

3. Enter the test case name.

4. Enter the step description.

5. Enter expected result.

6. Enter actual result.

7. Select PASS / FAIL / BLOCKED.

8. Click Capture Step.

9. Repeat for additional steps.

10. Click Generate Word.

11. Open the generated .docx file.
```

Expected Word structure:

```text
TEST EVIDENCE REPORT

Test Case: Create Sales Order

Execution Date: ...

STEP 1

Action:
Login to Dynamics

Expected Result:
User should be logged in successfully.

Actual Result:
User was logged in successfully.

Status:
PASS

Evidence:
[Screenshot]
```

---

# 🗺️ Roadmap

The project is intentionally being developed in small iterations.

## v0.1 — Project Foundation

* Chrome extension skeleton
* Basic popup
* TypeScript setup

## v0.2 — Screenshot Capture

* Detect Chrome
* Capture current browser screen
* Display screenshot

## v0.3 — Evidence Model

* Test case
* Test steps
* Screenshot storage

## v0.4 — Test Run

* Start new test run
* Capture multiple steps
* Display captured evidence

## v0.5 — Evidence UI

* Step descriptions
* Evidence display
* Basic user experience

## v0.6 — Build Stabilization

* Vite build
* Chrome extension packaging
* Resource/path fixes

## v0.7 — Word Export

* Add `docx`
* Generate Word document
* Embed screenshots

## v0.8 — Structured Evidence Report

* Test case information
* Step descriptions
* Expected result
* Actual result
* Status
* Screenshot evidence
* Improved report layout

## v0.9 — Evidence Management

Planned:

* Edit captured steps
* Delete steps
* Reorder steps
* Replace screenshots
* Add/remove evidence
* Clear test run

## v1.0 — Production-ready MVP

Planned:

* Polished UI
* Robust error handling
* Better report formatting
* Test run management
* Configuration
* Documentation
* Automated tests
* Chrome extension packaging

---

# 🎯 Future Ideas

Potential future capabilities include:

### Test Case Templates

```text
Test Case
├── Preconditions
├── Test Data
├── Steps
├── Expected Results
└── Evidence
```

### Rich Evidence

Support:

* Screenshots
* Multiple screenshots per step
* Browser URL
* Timestamp
* Browser information
* User comments

### Advanced Reports

Generate:

* Word
* PDF
* HTML

### Test Management Integration

Potential integrations:

* Jira
* Azure DevOps
* Zephyr
* TestRail

### Automation Integration

Future versions could consume results from automation frameworks such as:

```text
Playwright
Selenium
Cypress
```

and combine automated execution evidence with manually captured evidence.

---

# 🔐 Privacy

The initial version is designed to process test evidence locally within the browser.

Screenshots are captured for the purpose of generating test evidence and are not intentionally uploaded to an external server by the current implementation.

Before using the extension with sensitive production data, review the extension permissions and implementation to ensure they comply with your organization's security requirements.

---

# 🤝 Contributing

Contributions are welcome.

A typical development workflow:

```bash
git checkout -b feature/my-feature

npm install

npm run build

git add .

git commit -m "feat: add my feature"

git push origin feature/my-feature
```

Then create a Pull Request.

---

# 📌 Versioning

The project follows incremental development versions:

```text
v0.1
v0.2
v0.3
...
v0.8
v0.9
v1.0
```

Each version represents a small, independently testable milestone.

Git tags are used to mark stable checkpoints.

Example:

```bash
git tag v0.8.2
git push origin v0.8.2
```

---

# 📄 License

License information will be added before the v1.0 release.

---

## Project Status

🚧 **Active Development**

Current milestone:

```text
v0.8.x
```

The core workflow is currently working:

```text
Capture Test Evidence
        ↓
Store Test Steps
        ↓
Generate Word Report
        ↓
Embed Screenshots
```

The next major milestone is **v0.9 — Evidence Management**.
