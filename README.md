# Security Scanner Dashboard

[![Scan, test and deploy](https://github.com/Shruti-Kakkar/security-scanner-dashboard/actions/workflows/deploy.yml/badge.svg)](https://github.com/Shruti-Kakkar/security-scanner-dashboard/actions/workflows/deploy.yml)

This project turns raw Bandit JSON into something readable: a findings table, a severity chart, and the exact code behind every issue.

**Live demo:** https://shruti-kakkar.github.io/security-scanner-dashboard/

![Dashboard overview](docs/screenshots/dashboard.png)

## What it does

[Bandit](https://bandit.readthedocs.io/) is a static security scanner for Python. Its output is a long JSON file that's hard to read. This dashboard makes it usable:

- **Summary** of findings by severity, plus a per-file chart showing where to start fixing
- **Sortable table** of all findings: severity, confidence, rule, file and line
- **Filters** by severity and file, and a text search across rules, files and messages. The summary and table always reflect the current filters.
- **Detail view** for each finding with the code snippet, the vulnerable line highlighted, advice on how to fix it, and links to the CWE entry and Bandit docs

![Filtered view](docs/screenshots/filtered.png)

![Finding detail](docs/screenshots/detail.png)

## How it works

```
insecure-demo-app/  →  Bandit (JSON)  →  Angular dashboard  →  GitHub Pages
```

1. `insecure-demo-app/` is a small Python app with **intentionally insecure code** (command injection, SQL injection, unsafe deserialization, weak hashing and more). It exists only to give the scanner something to find. Do not use it.
2. On every push, a GitHub Actions workflow runs Bandit on it, runs the unit tests, builds the Angular app and deploys it to GitHub Pages. If a test fails, nothing is deployed.
3. The dashboard loads the JSON and converts it into its own data model. Only one small mapper knows Bandit's format, so support for other scanners (Semgrep, SARIF) can be added without touching the UI.

## Tech stack

- **Angular 22** with standalone components, signals and lazy-loaded routes
- **TypeScript** in strict mode
- **Vitest** for unit tests
- **Bandit** for scanning, **GitHub Actions** for CI/CD, **GitHub Pages** for hosting
- No UI or chart libraries; the chart is plain HTML and CSS

## Design decisions

- **Separate model and mapper.** The UI never sees Bandit's raw fields. Windows paths (`\`) are normalized to `/` during mapping, so results look the same wherever the scan ran.
- **Signals for state.** Filtered findings, counts and chart data are `computed()` values, so everything updates on its own when the filter changes.
- **Filters survive navigation.** Filter state lives in a shared service, so opening a finding and going back keeps the current view.
- **Accessible by default.** Sortable headers are real buttons (keyboard-friendly), the chart has text descriptions for screen readers, severity is never shown by color alone, and the severity colors were checked for color-vision deficiency.
- **Safe external links.** Links to CWE and Bandit docs use `rel="noopener noreferrer"`.

## Run it locally

Requirements: Node.js 24+, Python 3.12+

```bash
cd dashboard
npm install
npm start
```

Then open http://localhost:4200.

### Re-run the scan

```bash
python -m venv scanner
# Windows: .\scanner\Scripts\Activate.ps1   macOS/Linux: source scanner/bin/activate
pip install bandit
bandit -r insecure-demo-app -f json -o dashboard/public/data/bandit-results.json --exit-zero
```

### Run the tests

```bash
cd dashboard
npx ng test --watch=false
```

32 tests cover the Bandit mapping, filtering and statistics logic, the data service (with a fake HTTP backend), the filter bar, summary, table and detail page.

## Project structure

```
insecure-demo-app/          Intentionally vulnerable Python code (scan target)
dashboard/                  Angular app
  src/app/models/           Data types (Bandit format and app format)
  src/app/services/         Mapper, filter and statistics logic, data service, fix advice
  src/app/components/       Filter bar, severity summary, findings table
  src/app/pages/            Dashboard page and finding detail page
.github/workflows/          Scan, test, build and deploy pipeline
```

## Possible next steps

- Import **SARIF**, the standard output format used by most scanners (Semgrep, CodeQL and others)
- Upload a scan file directly in the browser
- Compare two scans to show new and fixed findings
- Dark mode