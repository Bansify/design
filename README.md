# Bansify Design

Universal UI design system for every Bansify app — Browser, Account, Drive, Mail, Notes and Pay.

One design language, one token source, 35 screens. Each screen is a live, self-contained HTML file
that runs directly in a browser with no build step and no CDN dependency.

**Browse everything:** open [`index.html`](index.html) — a gallery with live previews, app filters and search.

---

## What's inside

```
design/
├── index.html                    gallery of all 35 screens (live iframe previews)
├── design-system/
│   ├── bansify-design-system.md  the source of truth: colours, type, spacing, shapes, motion, voice
│   ├── tokens.json               same tokens as machine-readable JSON
│   └── tokens.css                same tokens as CSS custom properties (light + dark)
├── shared/
│   ├── bansify.css               compiled Tailwind CSS every screen links (built from the config)
│   ├── tailwind.config.js        the single Tailwind config — the only place tokens are defined
│   └── theme.css                 font imports + Material Symbols icon base rules
├── tools/                        rebuilds shared/bansify.css (npm run build:css)
└── apps/
    ├── browser/                  home, browser-menu, site-settings, appearance,
    │                             bookmarks, tab-switcher, settings (5 variants)
    ├── account/                  home, contact-info, menu-drawer, sign-in-2fa
    ├── drive/                    my-drive, file-details, menu-drawer
    ├── mail/                     inbox, email-detail, menu-drawer
    ├── notes/                    all-notes, editor
    ├── pay/                      checkout-payment, subscriptions-plans, billing-invoices
    └── shared/                   about-bansify
```

Every screen folder follows the same convention:

```
apps/browser/home/
├── index.html    the default (light) screen
└── dark.html     the dark theme of the same screen, where a dark version exists
```

Screens with design variants keep them side by side in one folder — for example
`apps/browser/settings/` holds `index.html`, `list.html`, `list-dark.html`, `flagship.html`,
`stylish-pro.html` and `bento-dark.html`.

## Screen index

| App | Screens |
| --- | --- |
| Browser | Home (light/dark), Browser Menu (light/dark), Site Settings (light/dark), Appearance (light/dark), Bookmarks (light/dark), Tab Switcher (light/dark), Settings + List / Flagship / Stylish Pro / Bento Dark variants |
| Account | Home, Contact Info, Menu Drawer, Sign In · 2FA |
| Drive | My Drive, File Details, Menu Drawer |
| Mail | Inbox, Email Detail, Menu Drawer |
| Notes | All Notes, Note Editor |
| Pay | Checkout · Payment, Subscriptions & Plans, Billing & Invoices |
| Shared | About Bansify (light/dark) |

## Tokens

Everything is driven from `design-system/bansify-design-system.md`:

- **Brand** — Indigo-Violet `#4B46C8` on an off-white canvas `#F7F5FA`, dark surfaces from `#121118`.
- **Expressive cards** — six pastel containers (`card-blue`, `card-purple`, `card-cyan`,
  `card-peach`, `card-mint`, `card-rose`), each with a matched high-contrast foreground.
- **Type** — Space Grotesk for display and titles, Instrument Sans for body, Source Code Pro for
  technical strings.
- **Icons** — Material Symbols Outlined, `18px` (`icon-sm`) and `20px` (`icon-md`).

Three ways to consume the same values:

| File | Use it when |
| --- | --- |
| `design-system/tokens.css` | plain CSS / HTML, or reading values as CSS variables |
| `design-system/tokens.json` | a build step, or generating platform themes |
| `shared/tailwind.config.js` | the Tailwind config the CSS is compiled from |

## Adding a screen

1. Copy the nearest existing screen into `apps/<app>/<screen>/index.html`.
2. Keep the three shared lines in `<head>` and point them at the repo root — do not paste a
   Tailwind config or font links back in:

```html
<link rel="stylesheet" href="../../../shared/bansify.css">
<link rel="stylesheet" href="../../../shared/theme.css">
```

3. Use tokens, not raw hex: `bg-light-primary`, `text-on-surface-variant`, `bg-card-mint`,
   `font-display`, `icon-md`.
4. If the screen needs a new colour, add it once to `shared/tailwind.config.js` and
   `design-system/tokens.*`, not to the screen.
5. Add the screen to the `TITLES` list in the gallery so it shows up on `index.html`.

## Rebuilding the CSS

`shared/bansify.css` is generated — never edit it by hand. After changing a token in
`shared/tailwind.config.js` or adding a screen with new classes:

```bash
cd tools
npm install
npm run build:css
```

Commit the regenerated `shared/bansify.css` along with the change.

## Notes

- Tailwind is compiled into `shared/bansify.css`, so screens do not depend on any CSS CDN.
  Only the Google Fonts in `shared/theme.css` come from the network; without it the layout still
  works and text falls back to system fonts.
- Open `index.html` from a local server (`python3 -m http.server`) rather than `file://` so the
  iframe previews load.
- These files are design references, not production components. Port the token values into the
  target app's theme (for example Jetpack Compose `Color.kt` / `Type.kt` for the Android apps)
  rather than shipping the HTML.
