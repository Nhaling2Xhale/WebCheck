# WebCheck

All-in-one OSINT tool for analyzing a website: DNS, TLS, headers, ports, and related checks.

This repository is a maintained copy of [Lissy93/web-check](https://github.com/Lissy93/web-check). The original project is MIT licensed, and this copy keeps that license.

## Quick start

Docker, if you only want to run it:

```bash
docker run -p 3000:3000 lissy93/web-check
```

Then open http://localhost:3000.

From this source tree:

```bash
git clone https://github.com/Nhaling2Xhale/WebCheck.git
cd WebCheck
cp .env.example .env
yarn
yarn dev
```

Leave `.env` commented out unless you have a key for a specific provider. The app still runs; some checks simply stay empty.

## What you will see

- DNS records and DNSSEC
- TLS certificate chain
- HTTP security headers
- Open ports and traceroute, where the host allows it
- Technology fingerprints

The long-form guide, screenshots, and deployment notes live in [`.github/README.md`](.github/README.md).

## Security notes for this copy

- Do not put real API keys in git. Use `.env`, which is gitignored, and keep `.env.example` empty.
- GitHub Actions in this repo should keep `permissions` as small as the job allows.
- Dependency update pull requests come from Dependabot once that config is merged and alerts are enabled in repository settings.

## License

MIT. Credit for the application belongs to Alicia Sykes / Lissy93. See [LICENSE](LICENSE).
