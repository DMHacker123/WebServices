# Contributing Guide

Thanks for collaborating on this repo! To keep `main` stable (Render auto-deploys from it), please follow this workflow.

## Workflow

1. **Pull the latest `main` before starting work:**
```bash
   git checkout main
   git pull origin main
```

2. **Create a new branch for your change:**
```bash
   git checkout -b feature/short-description
```
   Examples: `feature/add-login-endpoint`, `fix/swagger-host-bug`, `docs/update-readme`

3. **Make your changes, then commit:**
```bash
   git add .
   git commit -m "Clear, descriptive commit message"
```

4. **Push your branch:**
```bash
   git push origin feature/short-description
```

5. **Open a Pull Request** on GitHub comparing your branch into `main`.
   - Give it a clear title and short description of what changed and why.
   - If it affects a deployed service (e.g. Movies API, Contacts API), mention which one.

6. **Wait for review/approval** before merging (if required), then merge via GitHub's UI.

## Rules

- **Never push directly to `main`.** All changes go through a Pull Request.
- **One feature/fix per branch** — keep PRs focused and easy to review.
- **Delete your branch** after it's merged (GitHub usually offers a button for this automatically).

## Project structure

This is a monorepo — each subfolder is deployed as its own service on Render:
- `cse-341-project1/` — Contacts API
- `cse-341-graphql-books/` — GraphQL Books API
- `cse-341-movies-api/` — Movies and Reviews API (OAuth-protected)
- (add others as needed)

Only touch files within the service you're working on unless the change is intentionally cross-cutting.

## Environment variables

Never commit `.env` files or real credentials. Check `.gitignore` before committing if you're unsure.
