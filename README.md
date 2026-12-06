# VIVID Browser 0.1

A monochrome, responsive browser-style PWA for iPhone and desktop.

## Files
All project files are placed in the ZIP root (no enclosing project folder).

## Publish on GitHub Pages
1. Create a GitHub repository.
2. Upload **the contents of this ZIP** directly to the repository root.
3. Open Settings → Pages.
4. Choose Deploy from a branch → `main` → `/ (root)` → Save.
5. Wait for deployment and open the Pages URL.

## Install
- iPhone: open the published site in Safari → Share → Add to Home Screen.
- Desktop: open the published site in Chrome or Edge and use the install icon/menu.

## Important browser limitation
This is a web-based browser interface, not a standalone browser engine. Many websites block iframe embedding through security headers. For those sites use **Open website** to open them in Safari/Chrome. A web app cannot replace the system browser engine or freely embed every website.

## Features
- Responsive iPhone / desktop interface
- Address bar with Google search fallback
- Tabs, back / forward / reload / home
- Local bookmarks and browsing history
- Private-mode UI (new visits are not saved to local history)
- Animated panels, buttons, transitions and progress indicator
- PWA manifest and service worker
- Keyboard shortcuts: Ctrl/Cmd+L, Ctrl/Cmd+T, Ctrl/Cmd+W

## Note
The app requires HTTPS hosting for service worker and PWA installation. Google Fonts are optional; the system font fallback remains available.
