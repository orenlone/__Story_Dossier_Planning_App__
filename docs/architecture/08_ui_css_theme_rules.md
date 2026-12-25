# 08 — UI, CSS & Theme Policy Rules

Derived from the four `Themes_App` policy documents (`/docs/theme_policy/`):
- `THEMES_APP_ARCHITECTURE_PLAN.md`
- `SEMANTIC_ROLE_SPECIFICATION.md`
- `HTML_PRODUCTS_INTEGRATION_STANDARD.md`
- `HOST_INTEGRATION_GUIDE.md`

---

## Core Styling Rules

1. **Greenfield Direct Consumption (`--theme-*` Only — No Hardcoded Colors):**
   - Never hardcode hex/RGB colors or fixed Tailwind color palettes (`slate-*`, `amber-*`, `emerald-*`, etc.) for surfaces, text, borders, inputs, accents, badges, or statuses.
   - Bind all visual colors strictly to the **10 Tier 2 Semantic Visual Roles**:
     - **Canvas:** `--theme-canvas-bg`, `--theme-canvas-text`, `--theme-canvas-muted`, `--theme-canvas-bright`
     - **Surfaces & Cards:** `--theme-surface-bg`, `--theme-surface-hover`, `--theme-surface-border`, `--theme-surface-glow`, `--theme-surface-chosen`, `--theme-surface-border-chosen`
     - **Header:** `--theme-header-bg`, `--theme-header-border`, `--theme-header-text`
     - **Primary Nav (7-Pass Rail):** `--theme-nav-primary-bg`, `--theme-nav-primary-border`, `--theme-nav-primary-brand`, `--theme-nav-primary-sub`, `--theme-nav-primary-item`, `--theme-nav-primary-item-hover-bg`, `--theme-nav-primary-item-active-bg`, `--theme-nav-primary-item-active-text`
     - **Secondary Nav (Job List / Filters / TOC):** `--theme-nav-secondary-bg`, `--theme-nav-secondary-border`, `--theme-nav-secondary-header`, `--theme-nav-secondary-item`, `--theme-nav-secondary-item-hover-bg`, `--theme-nav-secondary-item-active-bg`, `--theme-nav-secondary-item-active-text`
     - **Form Fields:** `--theme-field-bg`, `--theme-field-border`, `--theme-field-focus`, `--theme-field-text`, `--theme-field-placeholder`
     - **Hero Banners:** `--theme-hero-bg`, `--theme-hero-border`
     - **Typography & Prose:** `--theme-accent-primary` (H1), `--theme-accent-secondary` (H2), `--theme-accent-tertiary` (H3), `--theme-accent-quaternary` (H4), `--theme-text-bold`, `--theme-quote-bg`, `--theme-quote-border`, `--theme-quote-text`, `--theme-code-bg`, `--theme-code-border`, `--theme-code-text`, `--theme-divider`
     - **Metadata / Chips / Badges / Tags:** `--theme-chip-*`, `--theme-badge-*`, `--theme-tag-*`
     - **Status & Scrollbars:** `--theme-status-saved`, `--theme-status-saving`, `--theme-status-unsaved`, `--theme-scrollbar-track`, `--theme-scrollbar-thumb`, `--theme-scrollbar-thumb-hover`

2. **Layout vs. Skin Separation:**
   - Tailwind utilities and app CSS control **layout, spacing, responsive grids, sizing, and motion only**; all color, border, glow, and scrollbar values reference `var(--theme-*)`.

3. **Autonomous Custom-Installation Model (Zero Adapter Needed):**
   - No runtime link or build dependency to `Themes_App`.
   - Keep `public/vendor/themes/` ready for the standalone bundle (`themes.all.css`, `themes.picker.css`, `themes.picker.js`). Because this app consumes `--theme-*` directly, no adapter stylesheet is required. Provide clean `:root` default fallback values (`midnight`) so the UI works cleanly even before/without external assets.

4. **Anti-FOUC Bootloader & Strict Load Order:**
   - Place the inline `localStorage` script at the very top of `<head>` before any CSS to immediately set `document.documentElement.setAttribute('data-theme', saved || 'midnight')`.
   - Load stylesheets strictly in order: `themes.all.css` → `themes.picker.css` → app styles.

5. **Isolated Storage Key & Header Mount Slot:**
   - Use a dedicated app storage key: `'adventure-dossier-builder-theme'`.
   - Reserve `<div id="theme-picker-container"></div>` in the top header bar (visible on desktop & mobile) and initialize via `initThemePicker()` with keyboard accessibility (`ArrowUp/Down`, `Home`, `End`, `Enter`, `Escape`) and synchronized active theme label if displayed.

6. **Light & Dark Theme Parity (WCAG AA Contrast):**
   - Never assume dark-only backgrounds or hardcoded white text on tinted panels.
   - Set `color-scheme: light` on light theme attributes (`pastelpastures`, `antiquarian`, `gruvbox-light`, `paintedparchment9`) so native checkboxes, dropdowns, and scrollbars invert cleanly with sharp contrast.
