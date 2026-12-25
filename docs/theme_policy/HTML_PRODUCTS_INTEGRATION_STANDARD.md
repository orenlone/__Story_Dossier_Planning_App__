# HTML Products Theme Integration Standard
## Authoritative Architecture & Protocol for Existing and Greenfield Applications

- **Module:** `web_themes_app`
- **Location:** `C:\Work\Agro_Farms\Themes_App\docs\HTML_PRODUCTS_INTEGRATION_STANDARD.md`
- **Specification Version:** 1.0.0
- **Applies To:** All Agro HTML/CSS/YAML Products (`SV_Idea_Factory`, `Pre-Writing_Checklist`, documentation properties, dashboards, viewers)

---

## 1. Prototype & Custom-Installation Paradigm

> [!IMPORTANT]
> **Zero Runtime Relationship:** `Themes_App` is an independent development prototype, visual laboratory, and master source catalog. Target applications (HTML products, websites, text viewers) have **no technical relationship, symlinks, or runtime imports** to `Themes_App`.
> 
> When an instance needs a Theme Chooser, we **custom-install** the standalone bundle directly into that instance's own assets folder by copying the self-contained distribution files. Once installed, the target product is completely autonomous and self-sufficient.

To achieve consistency across diverse web tools without forcing every product to adopt identical DOM class names or layouts, the prototype provides a **three-tier architecture**:

```
┌────────────────────────────────────────────────────────┐
│  Tier 1: 102 Theme Palettes (Core Color Substrates)    │
│  - 6 Classic Themes (Midnight, Hearth, Forest, etc.)   │
│  - 4 Full Spectrum Light Themes (Pastel Pastures...)  │
│  - 92 Full Spectrum Dark Themes (Nord, Dracula...)     │
└──────────────────────────┬─────────────────────────────┘
                           │ Bound to universal tokens
                           ▼
┌────────────────────────────────────────────────────────┐
│  Tier 2: Semantic Visual Role Contract                 │
│  - Abstract UI roles: Canvas, Surface, Header,         │
│    Primary Nav, Secondary Nav, Fields, Prose, Badges   │
└──────────────────────────┬─────────────────────────────┘
                           │ Consumed by
                           ▼
┌────────────────────────────────────────────────────────┐
│  Tier 3: Product Implementation                        │
│  - Option A: Greenfield Product (Direct Consumption)   │
│  - Option B: Existing Product (Lightweight Adapter)    │
└────────────────────────────────────────────────────────┘
```

### Compiled Distribution Assets

Every host application integrates the identical zero-dependency distribution files located in `dist/`:

| Distribution File | Size | Role | Description |
|---|---|---|---|
| `themes.all.css` | ~408 KB | Core Palettes + Semantic Bridge | Inlines all 102 palettes (`[data-theme="..."]`) and the Tier 2 Semantic Role bridge (`--theme-*`). |
| `themes.picker.css` | ~12 KB | Chooser Stylesheet | Zero-dependency styles for the dropdown, swatches, active states, and keyboard navigation. |
| `themes.picker.js` | ~37 KB | Chooser Engine | Self-contained ES module bundling the 102-theme registry and the accessible `initThemePicker()` component. |

---

## 2. Integration Methodology A: Greenfield / New HTML Products

When building a new HTML/YAML application from scratch, design directly against the **Tier 2 Semantic Role contract**. This eliminates the need for an adapter stylesheet entirely.

### Step 1: Place Distribution Assets
Place the distribution files in your web assets directory (e.g. `public/vendor/themes/` or `client/vendor/themes/`).

```
my-new-app/
├── public/
│   ├── index.html
│   ├── app.js
│   ├── styles.css
│   └── vendor/
│       └── themes/
│           ├── themes.all.css
│           ├── themes.picker.css
│           └── themes.picker.js
```

### Step 2: Write Native Styles using `--theme-*` Tokens
In your product's `styles.css`, write all styling rules using the semantic tokens directly:

```css
/* Application Root & Canvas */
body {
  background-color: var(--theme-canvas-bg);
  color: var(--theme-canvas-text);
  font-family: system-ui, -apple-system, sans-serif;
  margin: 0;
}

/* Header Masthead */
.header-bar {
  background-color: var(--theme-header-bg);
  border-bottom: 1px solid var(--theme-header-border);
  color: var(--theme-header-text);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

/* Primary Sidebar */
.primary-sidebar {
  background-color: var(--theme-nav-primary-bg);
  border-right: 1px solid var(--theme-nav-primary-border);
}
.primary-sidebar a {
  color: var(--theme-nav-primary-item);
}
.primary-sidebar a:hover {
  background-color: var(--theme-nav-primary-item-hover-bg);
}
.primary-sidebar a.active {
  background-color: var(--theme-nav-primary-item-active-bg);
  color: var(--theme-nav-primary-item-active-text);
}

/* Content Cards */
.content-card {
  background-color: var(--theme-surface-bg);
  border: 1px solid var(--theme-surface-border);
  border-radius: 8px;
  padding: 20px;
}
.content-card:hover {
  background-color: var(--theme-surface-hover);
  border-color: var(--theme-accent-primary);
  box-shadow: var(--theme-surface-glow);
}
.content-card.chosen {
  background-color: var(--theme-surface-chosen);
  border-color: var(--theme-surface-border-chosen);
}

/* Form Fields */
input, select, textarea {
  background-color: var(--theme-field-bg);
  border: 1px solid var(--theme-field-border);
  color: var(--theme-field-text);
}
input:focus, select:focus, textarea:focus {
  border-color: var(--theme-field-focus);
}

/* Prose Typography */
h1, h2, h3 { color: var(--theme-accent-primary); }
blockquote {
  background-color: var(--theme-quote-bg);
  border-left: 4px solid var(--theme-quote-border);
  color: var(--theme-quote-text);
}
code, pre {
  background-color: var(--theme-code-bg);
  border: 1px solid var(--theme-code-border);
  color: var(--theme-code-text);
}
```

### Step 3: Embed Anti-FOUC Bootloader & Styles in `index.html`
Place the anti-FOUC bootloader at the very top of `<head>` before any stylesheets:

```html
<!DOCTYPE html>
<html lang="en" data-theme="midnight">
<head>
  <meta charset="UTF-8">
  <title>My New Application</title>

  <!-- 1. Universal Anti-FOUC Bootloader (Must execute first) -->
  <script>
    (function () {
      try {
        const saved = localStorage.getItem('my-app-theme') || 'midnight';
        document.documentElement.setAttribute('data-theme', saved);
      } catch (e) {}
    })();
  </script>

  <!-- 2. Theme Engine Stylesheets -->
  <link rel="stylesheet" href="./vendor/themes/themes.all.css">
  <link rel="stylesheet" href="./vendor/themes/themes.picker.css">

  <!-- 3. Product Native Styles -->
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  <header class="header-bar">
    <div class="logo">My App</div>
    <!-- 4. Theme Chooser Mount Slot -->
    <div id="theme-picker-mount"></div>
  </header>

  <!-- Product Content -->

  <!-- 5. Application ES Module -->
  <script type="module" src="./app.js"></script>
</body>
</html>
```

### Step 4: Mount the Theme Chooser in `app.js`
```javascript
import { initThemePicker } from './vendor/themes/themes.picker.js';

document.addEventListener('DOMContentLoaded', () => {
  const picker = initThemePicker({
    mountElement: document.getElementById('theme-picker-mount'),
    storageKey: 'my-app-theme',
    defaultTheme: 'midnight',
    onThemeChange: (themeId, themeObj) => {
      // Optional: synchronize external status pills or active labels
      const statusPill = document.getElementById('active-theme-label');
      if (statusPill && themeObj) {
        statusPill.textContent = themeObj.name;
      }
    }
  });
});
```

---

## 3. Integration Methodology B: Existing HTML Products (Retrofitting)

When integrating into an existing application that already has established HTML classes and CSS variables (e.g. `Pre-Writing_Checklist`), **never rename or rewrite existing HTML classes**. Instead, insert a lightweight **Host Adapter Stylesheet** (~20 lines).

### Step 1: Copy Dist Assets to Vendor Folder
Copy `themes.all.css`, `themes.picker.css`, and `themes.picker.js` into your host repository (e.g. `Pre-Writing_Checklist/client/vendor/themes/`).

### Step 2: Create the Host Adapter (`themes-adapter.css`)
Map the product's existing CSS custom properties to the Tier 2 semantic variables.

#### Example: `Pre-Writing_Checklist` Adapter
```css
/* ==========================================================================
   Pre-Writing Checklist — Theme Engine Adapter
   Binds host CSS variables (--bg, --panel, --paper...) to --theme-* roles
   ========================================================================== */

:root, [data-theme] {
  --bg: var(--theme-canvas-bg);
  --text: var(--theme-canvas-text);
  --muted: var(--theme-canvas-muted);
  --panel: var(--theme-nav-primary-bg);
  --paper: var(--theme-surface-bg);
  --border: var(--theme-surface-border);
  --input: var(--theme-field-bg);
  --gold: var(--theme-accent-primary);
  --green: var(--theme-status-saved);
  --red: var(--theme-status-unsaved);
}

/* Light Theme Browser Support */
[data-theme="pastelpastures"],
[data-theme="antiquarian"],
[data-theme="gruvbox-light"],
[data-theme="paintedparchment9"] {
  color-scheme: light;
}
```

### Step 3: Link in Host `index.html`
In `<head>`, immediately after the anti-FOUC script, load the stylesheets in this exact sequence:

1. `themes.all.css` (Base palettes and `--theme-*` tokens)
2. `themes.picker.css` (Dropdown component styles)
3. `styles.css` (Host's existing styles)
4. `themes-adapter.css` (Bridge overriding host variables with theme variables)

```html
<script>
  (function () {
    try {
      const saved = localStorage.getItem('prewriting-checklist-theme') || 'midnight';
      document.documentElement.setAttribute('data-theme', saved);
    } catch (e) {}
  })();
</script>

<link rel="stylesheet" href="./vendor/themes/themes.all.css">
<link rel="stylesheet" href="./vendor/themes/themes.picker.css">
<link rel="stylesheet" href="./styles.css">
<link rel="stylesheet" href="./themes-adapter.css">
```

Mount slot in host navigation/topbar:
```html
<div id="theme-picker-slot"></div>
```

### Step 4: Mount in Host `app.js`
```javascript
import { initThemePicker } from './vendor/themes/themes.picker.js';

initThemePicker({
  mountElement: document.getElementById('theme-picker-slot'),
  storageKey: 'prewriting-checklist-theme',
  defaultTheme: 'midnight'
});
```

---

## 4. Universal Variable Mapping Reference Matrix

Use this reference table to create adapters for any host application:

| Common Host Property | Tier 2 Semantic Role Variable | Intended Coverage |
|---|---|---|
| `--bg`, `--bg-main`, `--canvas` | `var(--theme-canvas-bg)` | Overall page / reading background |
| `--text`, `--foreground`, `--color-main` | `var(--theme-canvas-text)` | Primary body prose and labels |
| `--muted`, `--text-secondary` | `var(--theme-canvas-muted)` | Supporting notes, timestamps, subtext |
| `--panel`, `--sidebar`, `--sidebar-bg` | `var(--theme-nav-primary-bg)` | Primary navigation or left sidebar canvas |
| `--panel-border`, `--sidebar-border` | `var(--theme-nav-primary-border)` | Navigation dividing lines |
| `--paper`, `--surface`, `--card-bg` | `var(--theme-surface-bg)` | Cards, dialog boxes, elevated panels |
| `--paper-hover`, `--card-hover` | `var(--theme-surface-hover)` | Card hover background |
| `--border`, `--border-card` | `var(--theme-surface-border)` | Card outlines and containers |
| `--glow`, `--card-glow` | `var(--theme-surface-glow)` | Signature hover perimeter glow |
| `--input`, `--field-bg` | `var(--theme-field-bg)` | Text input, select, textarea background |
| `--input-border` | `var(--theme-field-border)` | Form control resting border |
| `--input-focus` | `var(--theme-field-focus)` | Glowing focus outline ring |
| `--gold`, `--accent`, `--primary` | `var(--theme-accent-primary)` | Primary headings, active pills, brand accent |
| `--accent-secondary`, `--secondary` | `var(--theme-accent-secondary)` | Secondary headings, warm badges |
| `--accent-tertiary` | `var(--theme-accent-tertiary)` | Tertiary headings, cool highlights |
| `--green`, `--status-ok`, `--saved` | `var(--theme-status-saved)` | Success, saved status dot |
| `--red`, `--status-warn`, `--unsaved` | `var(--theme-status-unsaved)` | Warning, unsaved status dot |
| `--code-bg` | `var(--theme-code-bg)` | Monospace code block background |
| `--chip-bg` | `var(--theme-chip-bg)` | Metadata chip and pill background |

---

## 5. State Persistence & UI Consistency Rules

To prevent state desynchronization and visual glitches across different products:

1. **Storage Key Isolation:** Every application MUST specify its own unique `storageKey` (e.g. `'prewriting-checklist-theme'`, `'sv-idea-factory-theme'`). Do not share generic keys across distinct applications unless cross-application synchronization is specifically desired.
2. **Synchronized Active Label:** If your host displays an "Active Theme" label or badge, always initialize it from `picker.getThemeObject().name` and update it inside `onThemeChange(themeId, themeObj)`:
   ```javascript
   const picker = initThemePicker({
     mountElement: '#theme-slot',
     storageKey: 'my-app-theme',
     onThemeChange: (themeId, themeObj) => {
       const label = document.getElementById('active-pill');
       if (label && themeObj) label.textContent = themeObj.name;
     }
   });
   // Immediate initialization on mount
   const active = picker?.getThemeObject();
   if (active) document.getElementById('active-pill').textContent = active.name;
   ```
3. **Anti-FOUC Pre-rendering:** Always place the anti-FOUC bootloader in `<head>` before CSS stylesheets. Never wait for `DOMContentLoaded` to set `data-theme` on `<html>`, otherwise the screen will flash with the default dark background before switching to a saved light theme.
4. **Light Theme Detection:** Whenever a light palette is chosen, set `color-scheme: light;` on the root so browser scrollbars and native checkboxes invert properly.

---

## 6. Pre-Flight Integration Checklist

Before declaring an integration complete, verify these 10 points:

- [ ] **1. Assets Present:** `themes.all.css`, `themes.picker.css`, and `themes.picker.js` exist in vendor directory.
- [ ] **2. Anti-FOUC Injected:** `<head>` contains the inline `localStorage` reader setting `document.documentElement.setAttribute('data-theme', saved)`.
- [ ] **3. Stylesheet Load Order:** `themes.all.css` -> `themes.picker.css` -> host styles -> adapter.
- [ ] **4. Mount Slot Located:** Dropdown is visible in the header/topbar and accessible on mobile/desktop.
- [ ] **5. Chooser Functional:** Clicking the button opens the categorized dropdown with 3 groups (Classic, Light, Dark).
- [ ] **6. Live Hover Rendering:** Hovering over items shows signature glow colors and mood descriptions.
- [ ] **7. Keyboard Accessibility:** `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, and `Escape` navigate the menu smoothly.
- [ ] **8. Active State Persists:** Selecting a theme, reloading the page, and inspecting both the dropdown button and any status pills shows the selected theme persisted without resetting.
- [ ] **9. Light Theme Contrast:** Switching to *Pastel Pastures* or *Antiquarian Vellum* renders sharp, legible dark text against light backgrounds across all cards and sidebars.
- [ ] **10. Zero Console Errors:** No 404s, missing module imports, or unhandled exceptions on load or theme change.
