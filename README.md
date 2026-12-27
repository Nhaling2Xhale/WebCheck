# WebCheck

All-in-one OSINT tool for analyzing any website. Performs DNS, SSL, header, security, and threat checks.

This is a maintained copy/fork-style mirror of the excellent [Lissy93/web-check](https://github.com/Lissy93/web-check) project (MIT licensed).

## Quick start

```bash
# Using Docker (recommended)
docker run -p 3000:3000 lissy93/web-check
# Then open http://localhost:3000
```

Or build from source (Node.js + yarn required):

```bash
git clone https://github.com/Nhaling2Xhale/WebCheck.git
cd WebCheck
yarn
yarn dev
```

## Features

- DNS records and DNSSEC
- SSL/TLS certificate chain
- HTTP security headers
- Open ports and traceroute
- Technology stack detection
- And many more checks

## Detailed documentation

See the full README, screenshots, and deployment options in [`.github/README.md`](./.github/README.md).

## License

MIT © original author Alicia Sykes / Lissy93. This copy retains the original license.
