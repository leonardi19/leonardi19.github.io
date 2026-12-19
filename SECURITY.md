# Security Policy

## Reporting a Vulnerability

If you discover a security or privacy issue affecting **https://leonardi19.github.io/**, please report it responsibly by email before opening a public issue:

- **Contact**: `jeanlonardi@yahoo.fr` (cc `leonardidjossou@gmail.com`)
- **Subject**: `[Security] leonardi19.github.io — <short summary>`

Please include the affected URL, reproduction steps, and potential impact.

## Implemented Controls

- **Static architecture**: No server-side code, database, cookies, or third-party analytics/trackers.
- **Content Security Policy (CSP)**: Strict policy via `<meta http-equiv="Content-Security-Policy">` (active on GitHub Pages) and HTTP headers (`_headers`, `netlify.toml`), including `script-src 'self'`, `object-src 'self'`, `base-uri 'self'`, `frame-src 'self'`, `frame-ancestors 'self'` (HTTP headers), and `upgrade-insecure-requests`.
- **HTTP security headers** (applied on Netlify): `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and `X-Robots-Tag: noindex, nofollow, noarchive` on `/assets/credentials/*`.
- **DOM XSS & path traversal hardening**: Context-aware HTML escaping (`& < > " '`), strict URL allowlisting (`https:` external links only and regex-validated `assets/credentials/*.pdf` paths rejecting `..`, `\`, and encoded traversal sequences), no inline scripts, no `eval`, and `rel="noopener noreferrer"` on all external tabs.
- **Document hygiene**: All PDFs in `assets/credentials/` are watermarked copies with internal PDF/XMP metadata stripped, excluded from search engines via `robots.txt`. Raw originals (`Academic_Credentials_Dr_DJOSSOU/`) are excluded via `.gitignore`.
- **Automated scanning**: GitHub Actions runs CodeQL JavaScript analysis on pushes, pull requests, and weekly schedules (`.github/workflows/security.yml`), with an optional Strix pentest step ready to enable via repository secrets.
