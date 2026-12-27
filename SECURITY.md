# Security notes for this copy

WebCheck talks to the public internet by design. These are the rules for this repository.

## Secrets

- Real API keys belong in `.env` only. That file is gitignored.
- `.env.example` must stay empty. Commented names are fine. Values are not.
- If a key was ever committed, rotate it at the provider. Deleting the file from the latest commit does not remove it from history.

## Workflows

- GitHub Actions should declare the smallest `permissions` block the job needs.
- Do not put long-lived credentials in a workflow file. Use repository secrets.

## Dependencies

- Prefer Dependabot pull requests over a hand-edited lockfile when a package has a known vulnerability.
- Review those pull requests before merging. A version bump can change behavior.

## Reporting

This is a personal copy of an upstream project. For a vulnerability in the application itself, also check the original project: https://github.com/Lissy93/web-check
