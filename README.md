# VIVID Browser 0.2 — Privacy-first PWA prototype

A responsive monochrome browser-style PWA for iPhone and Windows, with a local-first privacy design. All files are at the ZIP root.

## Run / publish

Serve these files from an HTTPS host (for example GitHub Pages). Upload the ZIP contents directly to the repository root.

- iPhone: open the HTTPS URL in Safari → Share → Add to Home Screen.
- Windows: open in Chrome or Edge → Install app.

## Included

- Responsive VIVID black-glass interface and animated panels
- Address/search bar (DuckDuckGo search by default)
- Tabs, back/forward/reload, bookmarks and local history
- Private-mode UI: visits are not written to VIVID history
- Privacy centre with plain-language disclosures
- Clear local history and bookmarks controls
- No analytics, no account system, no remote font or analytics requests
- `Referrer-Policy: no-referrer` for embedded navigation
- PWA manifest and service worker caching only same-origin app assets

## Important privacy and platform limits

This build is a **PWA browser interface**, not a standalone browser engine. It displays sites in an iframe where allowed; many sites block embedding. It cannot provide the same isolation, cookie controls, anti-fingerprinting, network filtering, or private-session cleanup as a hardened native browser. Private mode in this build prevents VIVID from recording new history, but does not guarantee removal of cookies/cache or data saved by websites.

Websites receive the user's network address when visited. Search terms are sent directly to DuckDuckGo. VIVID does not proxy, encrypt beyond HTTPS, or anonymize network traffic. Do not describe this prototype as providing absolute anonymity or confidentiality.

For a production browser with stronger guarantees, implement a native browser shell (for example platform WebView integration) with isolated non-persistent private data stores, verified tracker protection lists, strict permission controls, security updates, and independent security testing.
