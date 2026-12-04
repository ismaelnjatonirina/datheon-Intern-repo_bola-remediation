# Application Security & API Pentesting Internship — Datheon

**Intern:** Ismael Njatonirina  
**Focus Areas:** OWASP API Security Top 10 (API1:2023 BOLA/IDOR), Black-Box Reconnaissance, Secure Backend Engineering (Next.js / TypeScript), and Automated Security Regression Testing.

---

## Repository Structure

| Task        | Folder                                                                   | Description                                                                                                                                                                                                                                              | Key Deliverables                                                                                                                |
| :---------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Task 01** | [`./task-01-blackbox-idor-discovery`](./task-01-blackbox-idor-discovery) | **Black-Box Reconnaissance & URL Parameter Fuzzing (IDOR Discovery)** — Intercepted client-side dashboard XHR calls, stripped authentication headers, enumerated sequential `appId` parameters via `cURL`, and documented findings.                      | Vulnerable lab (`target-app.mjs`) & CVSS 3.1 Responsible Vulnerability Disclosure Report (`VULNERABILITY_DISCLOSURE_REPORT.md`) |
| **Task 02** | [`./task-02-bola-idor-remediation`](./task-02-bola-idor-remediation)     | **Remediating BOLA/IDOR in Next.js / Node.js** — Hardened candidate API endpoints with a session authentication guard (`401`), scoped database ownership lookups (`id` + `ownerEmail`), uniform `404` responses, and automated Vitest integration tests. | Hardened Next.js API route, Vitest test suite, and [Merged Pull Request #1](https://github.com)                                 |

---

## How to Run the Labs

### Task 01 — Black-Box IDOR Lab

```bash
cd task-01-blackbox-idor-discovery
node target-app.mjs
# In a second terminal, test unauthenticated enumeration:
curl -i "http://localhost:3005/api/v1/applications?appId=DT-2026-002"
```

### Task 02 — Hardened Next.js API & Security Test Suite

```bash
cd task-02-bola-idor-remediation
npm install
npx vitest run
```
