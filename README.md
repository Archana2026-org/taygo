# TAYGO – Tailwind static screens

Static Tailwind CSS translation of the TAYGO Figma screens.

**Live demo:** https://Archana2026-org.github.io/taygo/

## Screens

| Page | Figma frame |
| --- | --- |
| `index.html` | Analytics Dashboard (sidebar expanded) |
| `index.html` → collapse button | Analytics Dashboard Shrink |
| `dialer.html` | Global Settings – Auto Dialer – Instant Call Transfer |
| `website-headers.html` | My Pages Editor – Website Page Headers |
| `website-footers.html` | My Pages Editor – Website Page Footers |

## How to view

Open the live demo link above.

To run it on your own machine, open the folder in VS Code and use the
**Live Server** extension (right-click `index.html` → *Open with Live Server*).

Opening the files by double-clicking them will not work: the sidebars are
loaded from `components/` with `fetch()`, and browsers block that on `file://` pages.

## Notes

- **Tailwind CSS v4 via the Play CDN** (`@tailwindcss/browser@4`), so there is no build step.
  For production, Tailwind would be compiled with the Tailwind CLI instead.
- **Only interaction:** collapsing and expanding the main sidebar. Everything else is static, as the brief asked.
- **Graphs** are images exported from Figma, as allowed in the brief. The Custom Events table is real HTML.
- **Font:** the design uses Aktiv Grotesk, a licensed font, so the pages fall back to Arial unless it is installed.
- **Reusable parts:** both sidebars live in `components/` and are loaded by `js/script.js`.
  Each page sets its active menu item and default sidebar state with `data-*` attributes on `<body>`.

## Folder structure

```
index.html, dialer.html, website-headers.html, website-footers.html
components/   sidebar.html, dialer-sidebar.html, website-settings-sidebar.html
css/          style.css (tokens), icons.css, buttons.css, navigation.css,
              dashboard.css, dialer.css, website-settings.css, website-footer.css
js/           script.js
assets/       icons/, images/, images/graphs/
```
