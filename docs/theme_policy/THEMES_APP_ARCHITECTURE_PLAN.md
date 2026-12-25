# Standalone Themes Application (`web_themes_app`)
## Architecture Plan, Semantic Role Contract & Portability Specification

- **Repository Root:** `C:\Work\Agro_Farms\Themes_App`
- **Status:** Implemented, Fully Verified & Committed (102 Themes, Standalone Viewer, Zero-Dependency Distribution)
- **Authoritative Integration Standard:** [`HTML_PRODUCTS_INTEGRATION_STANDARD.md`](file:///C:/Work/Agro_Farms/Themes_App/docs/HTML_PRODUCTS_INTEGRATION_STANDARD.md)

---

## 1. Executive Summary & Purpose

The goal of this project is to create an independent, target-agnostic, and reusable theme system application—tentatively named **`web_themes_app`**—located at:

```
C:\Work\Agro_Farms\Themes_App
```

### Core Mission
1. **Preserve Complete Substance:** Extract all **102 completed visual themes** and the interactive theme-selection dropdown chooser from `SV_Idea_Factory` without loss of color fidelity, metadata, or component interaction states.
2. **Eliminate the Monolithic Bottleneck:** Replace the 13,900-line monolithic CSS structure with a safe, modular architecture where individual themes can be added, tested, and edited independently.
3. **Target-Agnostic Portability:** Package the theme engine so it can be installed into any HTML, CSS, or YAML-driven application (documentation hubs, text viewers, web tools, dashboards) without requiring host applications to rewrite their internal class names.
4. **Clean Reverse-Installation Path:** Maintain 100% token compatibility with `SV_Idea_Factory` so the new system can be surgically reverse-installed into `SV_Idea_Factory` in the future without layout breakage or stylistic regression.
5. **Zero External Backend / Framework Dependencies:** Built entirely with modern web standards (vanilla ES modules, CSS Custom Properties, and optional web components). No Python scripts, no build-chain bloat, and no Tektos or Foundry dependencies.

---

## 2. The Architectural Challenge & The 3-Tier Solution

### The Core Dilemma
Every recipient software environment has its own HTML structure, DOM hierarchy, and CSS class names. Furthermore:
- `SV_Idea_Factory` uses hyper-specific tokens designed around its 5-column layout (`--bg-sidebar1`, `--bg-sidebar2`, `--border-search-focus`, `--chip-monster`, `--bg-card-chosen`, etc.).
- Renaming or deleting these tokens to fit generic conventions would break backward compatibility with `SV_Idea_Factory` and discard rich, deliberate styling decisions.
- Conversely, forcing new host applications to adopt `SV_Idea_Factory`'s unique class names (`.sidebar-nav`, `.sidebar-toc`, `.idea-card`) would violate separation of concerns and make integration brittle.

### The 3-Tier Layered Architecture
To resolve this, `web_themes_app` establishes a three-tier decoupling:

```
┌────────────────────────────────────────────────────────┐
│  Tier 1: Core Theme Token Engine                       │
│  - 102 Theme Definitions (100% Token Preservation)    │
│  - Modular CSS per Theme / Group                       │
│  - Authentic Palettes, Glows, Borders, Scrollbars      │
└──────────────────────────┬─────────────────────────────┘
                           │ Fallback inheritance
                           ▼
┌────────────────────────────────────────────────────────┐
│  Tier 2: Semantic Visual Role Contract                 │
│  - Abstract UI Roles (Header, Canvas, Card, Prose...) │
│  - Coordinated State Tuples (bg, text, border, glow)   │
│  - Uniform Default Mappings                            │
└──────────────────────────┬─────────────────────────────┘
                           │ Consumer mapping
                           ▼
┌────────────────────────────────────────────────────────┐
│  Tier 3: Host Application Adapters                     │
│  - Recipient CSS Selectors -> Visual Roles / Tokens   │
│  - Host controls layout, dimensions, and flow          │
│  - Specific Adapters (e.g. Idea Factory, Doc Viewer)   │
└────────────────────────────────────────────────────────┘
```

---

## 3. Tier 1: Core Theme Token Engine

### 100% Preservation Rule
Every token currently defined in `SV_Idea_Factory/public/styles.css` is preserved verbatim. No styles are deleted, flattened, or discarded.

#### Preserved Structural Token Groups:
1. **Top Header & Controls:** `--bg-topnav`, `--border-topnav`, `--text-topnav-title`, `--bg-pills`, `--border-pills`, `--pill-text`, `--pill-active-bg`, `--pill-active-text`, `--bg-topnav-btn`, `--border-topnav-btn`, `--text-topnav-btn`.
2. **Column 1 (Primary Navigation):** `--bg-sidebar1`, `--border-sidebar1`, `--bg-sidebar1-header`, `--sidebar1-brand`, `--sidebar1-sub`, `--sidebar1-group`, `--sidebar1-item-text`, `--sidebar1-item-hover-bg`, `--sidebar1-item-hover-text`, `--sidebar1-item-active-bg`, `--sidebar1-item-active-border`, `--sidebar1-item-active-text`, `--sidebar1-badge-bg`, `--sidebar1-badge-text`, `--sidebar1-badge-border`, `--sidebar1-badge-active-bg`, `--sidebar1-badge-active-text`, `--sidebar1-badge-active-border`, `--sidebar1-chosen-bg`, `--sidebar1-chosen-border`, `--sidebar1-chosen-text`.
3. **Column 2 (Secondary Navigation & Search):** `--bg-sidebar2`, `--border-sidebar2`, `--bg-search-header`, `--bg-search-input`, `--border-search`, `--border-search-focus`, `--text-search`, `--bg-toc-header`, `--text-toc-header`, `--toc-h1`, `--toc-h2`, `--toc-item-text`, `--toc-item-hover-bg`, `--toc-item-hover-text`, `--toc-item-active-bg`, `--toc-item-active-border`, `--toc-item-active-text`, `--scrollbar-toc-thumb`, `--scrollbar-toc-track`.
4. **Reading Canvas & Scroller:** `--bg-reading`, `--bg-primary`, `--bg-canvas`, `--scrollbar-track`, `--scrollbar-thumb`, `--scrollbar-thumb-hover`.
5. **Content Units & Cards:** `--bg-card`, `--bg-card-hover`, `--border-card`, `--card-glow`, `--shadow-card`, `--shadow-hover`, `--bg-card-chosen`, `--border-card-chosen`, `--border-chosen`, `--bg-badge`, `--border-badge`, `--text-badge`, `--text-card-title`.
6. **Prose & Typography:** `--accent`, `--accent-secondary`, `--accent-tertiary`, `--accent-quaternary`, `--text-main`, `--text-muted`, `--text-bright`, `--text-bold`, `--bg-quote`, `--border-quote`, `--text-quote`, `--border-hr`, `--bg-code`, `--border-code`, `--text-code`.
7. **Metadata Chips & Badges:** `--bg-chips-strip`, `--border-chips`, `--chip-bg`, `--chip-border`, `--chip-text`, `--chip-level`, `--chip-duration`, `--chip-setting`, `--chip-monster`.
8. **Card Tags & Status Feedback:** `--bg-tag`, `--border-tag`, `--text-tag`, `--status-saved`, `--status-saving`, `--status-unsaved`.
9. **Dropdown Menu Per-Item Signature Preview:** `.theme-opt-item[data-theme-id="..."]` definitions: `--item-accent`, `--item-bg`, `--item-border`, `--item-glow`.

### Modular Theme File Layout
Instead of one unmaintainable 13,900-line file, themes are stored as independent files organized by category:

```
src/
  themes/
    classic/
      midnight.css
      hearth.css
      forest.css
      twilight.css
      abyssal.css
      crimson.css
    light/
      pastelpastures.css
      antiquarian.css
      gruvbox-light.css
      paintedparchment9.css
    dark/
      nord.css
      gruvbox-dark.css
      everforest.css
      catppuccin.css
      tokyonight.css
      dracula.css
      wlk44.css
      ... (all 92 dark themes)
```

Each individual theme file is self-contained (typically 60–110 lines of CSS), making theme editing, tuning, and additions 100% safe from cascading syntax errors.

---

## 4. Tier 2: The Reusable Visual Role Contract

To allow any host application to bind to the themes without copying Idea Factory's specific DOM structure, the system establishes a clean, 10-role semantic contract.

Each role defines a coordinated set of properties: **background, text, border, and interaction states**.

| Visual Role | Description / Intended Coverage | Default Theme Token Fallback |
| :--- | :--- | :--- |
| **`Header`** | Top-level application header, masthead, global action bars | `--bg-topnav`, `--border-topnav`, `--text-topnav-title` |
| **`PrimaryNav`** | Main category navigation, sidebar trees, primary navigation tabs | `--bg-sidebar1`, `--border-sidebar1`, `--sidebar1-item-*` |
| **`SecondaryNav`**| Sub-navigation, table of contents, local filters, index lists | `--bg-sidebar2`, `--border-sidebar2`, `--toc-item-*` |
| **`Canvas`** | Overall page canvas, reading area background, custom scrollbars | `--bg-reading` (or `--bg-primary`), `--scrollbar-*` |
| **`Hero`** | Prominent overview banners, title splash cards, featured callouts | `--bg-hero`, `--accent`, `--border-card` |
| **`Card`** | Discrete content containers, panels, list items, active cards | `--bg-card`, `--bg-card-hover`, `--border-card`, `--card-glow` |
| **`Fields`** | Search bars, form inputs, textareas, selects, focus rings | `--bg-search-input`, `--border-search`, `--border-search-focus`, `--text-search` |
| **`Prose`** | Body typography, headings H1–H6, blockquotes, code spans, rules | `--accent` (H1), `--accent-secondary` (H2), `--text-main`, `--bg-quote` |
| **`Metadata`** | Chips, tags, pills, count badges, status labels | `--chip-bg`, `--chip-border`, `--chip-text`, `--bg-tag`, `--border-tag` |
| **`Feedback`** | Status indicators, selection highlights, active indicators, toasts | `--status-saved`, `--border-chosen`, `--accent-glow` |

### Semantic CSS Custom Properties
The Tier 2 layer exposes universal role tokens that host applications can use directly:

```css
/* Universal Semantic Role Bridge */
:root {
  /* Canvas & Base */
  --theme-canvas-bg: var(--bg-reading, var(--bg-primary));
  --theme-canvas-text: var(--text-main);
  --theme-canvas-muted: var(--text-muted);

  /* Surfaces & Cards */
  --theme-surface-bg: var(--bg-card);
  --theme-surface-hover: var(--bg-card-hover);
  --theme-surface-border: var(--border-card);
  --theme-surface-glow: var(--card-glow, var(--shadow-hover));

  /* Headers & Nav */
  --theme-header-bg: var(--bg-topnav, var(--bg-secondary));
  --theme-header-border: var(--border-topnav, var(--border-color));
  --theme-nav-primary-bg: var(--bg-sidebar1, var(--bg-secondary));
  --theme-nav-secondary-bg: var(--bg-sidebar2, var(--bg-sidebar-alt));

  /* Inputs & Controls */
  --theme-field-bg: var(--bg-search-input, var(--bg-card));
  --theme-field-border: var(--border-search, var(--border-card));
  --theme-field-focus: var(--border-search-focus, var(--accent));
  --theme-field-text: var(--text-search, var(--text-main));

  /* Typography */
  --theme-accent-primary: var(--accent);
  --theme-accent-secondary: var(--accent-secondary, var(--accent));
  --theme-accent-tertiary: var(--accent-tertiary, var(--accent));
  --theme-text-bold: var(--text-bold, var(--text-bright));
  --theme-quote-bg: var(--bg-quote, rgba(0, 0, 0, 0.2));
  --theme-quote-border: var(--border-quote, var(--accent));

  /* Badges & Tags */
  --theme-chip-bg: var(--chip-bg, var(--bg-card));
  --theme-chip-border: var(--chip-border, var(--border-card));
  --theme-chip-text: var(--chip-text, var(--text-muted));
}
```

---

## 5. Tier 3: Host Application Adapters

When installing `web_themes_app` into any host software, the host simply provides an **Adapter stylesheet**.

### Adapter Pattern Example: Simple 1-Column Documentation App
```css
/* adapters/doc-viewer.css */
body {
  background-color: var(--theme-canvas-bg);
  color: var(--theme-canvas-text);
}
header.site-header {
  background-color: var(--theme-header-bg);
  border-bottom: 1px solid var(--theme-header-border);
}
nav.doc-sidebar {
  background-color: var(--theme-nav-primary-bg);
}
article.content-panel {
  background-color: var(--theme-surface-bg);
  border: 1px solid var(--theme-surface-border);
}
article.content-panel:hover {
  box-shadow: 0 4px 20px var(--theme-surface-glow);
}
```

### Adapter Pattern Example: SV Idea Factory (Zero Modification)
For `SV_Idea_Factory`, the adapter is an **identity mapping**:
Because all original token names (`--bg-sidebar1`, `--bg-card`, `--chip-monster`, etc.) are 100% preserved in Tier 1, SV Idea Factory requires **zero changes** to its component selectors.

---

## 6. Explicit Surgical Roadmap for Integrating into Other Apps (Case Study: Pre-Writing_Checklist)

To ensure `web_themes_app` is truly portable and reusable across diverse software properties, this section details the **explicit surgical protocol** for integrating the engine into an existing application, using [`C:\Work\Agro_Farms\Pre-Writing_Checklist`](file:///C:/Work/Agro_Farms/Pre-Writing_Checklist) as the concrete reference implementation.

### Target Analysis: Pre-Writing Checklist Architecture
- **Root Directory:** `C:\Work\Agro_Farms\Pre-Writing_Checklist`
- **Client Assets:** `client/index.html`, `client/styles.css`, `client/app.js`
- **Host Color Paradigm:** `Pre-Writing_Checklist` currently hardcodes its color scheme in `client/styles.css` (line 1):
  ```css
  :root {
    color-scheme: dark;
    --bg: #0c1117;
    --panel: #151c24;
    --paper: #111820;
    --input: #0d131a;
    --border: #303a45;
    --muted: #9aaabb;
    --text: #eef1f5;
    --gold: #e6b641;
    --green: #80c89b;
    --red: #f3a2a2;
    --serif: 'Cinzel', Georgia, serif;
    --sans: 'Inter', system-ui, sans-serif;
  }
  ```
- **Layout Architecture:** Fixed left sidebar (`#sidebar`, 304px), sticky top bar (`.topbar`), main scrolling document workspace (`#workspace`, `#editor`), expandable accordion requirement sections (`.foundation`, `.design-section`), form fields (`input`, `textarea`, `select`), and progress panels.

---

### Step-by-Step Surgical Integration Protocol

#### Step 1: Distribute Engine Assets to Host
Copy the compiled distribution files from `Themes_App/dist/` into a vendor directory within the host application (or link via relative path):
```
Pre-Writing_Checklist/client/
  └── vendor/
      └── themes/
          ├── themes.all.css        <-- All 102 themes & Tier 2 semantic role bridge
          ├── themes.picker.css     <-- Scoped dropdown menu styles
          └── themes.picker.js      <-- Standalone picker ES module
```

#### Step 2: Create Host Adapter Stylesheet (`adapters/prewriting-checklist.css`)
Rather than editing hundreds of lines of host CSS, create a surgical adapter (or append to `client/styles.css`) that maps the host's 10 native variables directly to the Semantic Visual Roles:

```css
/* client/themes-adapter.css — Host Variable Bridge */
:root, [data-theme] {
  /* Canvas & Text */
  --bg: var(--theme-canvas-bg);
  --text: var(--theme-canvas-text);
  --muted: var(--theme-canvas-muted);

  /* Surfaces & Sidebars */
  --panel: var(--theme-nav-primary-bg);      /* Sidebar background */
  --paper: var(--theme-surface-bg);          /* Card/Section background */
  --border: var(--theme-surface-border);     /* Structural borders */

  /* Form Fields */
  --input: var(--theme-field-bg);            /* Inputs, textareas, selects */

  /* Accents & Brand Elements */
  --gold: var(--theme-accent-primary);       /* Primary gold highlights, numbers, outlines */

  /* Status Feedback */
  --green: var(--status-saved);              /* Saved / Done status indicator */
  --red: var(--status-unsaved);              /* Error status & danger buttons */
}

/* Light Theme Enhancements (Automatic Color Scheme Switching) */
[data-theme="pastelpastures"],
[data-theme="antiquarian"],
[data-theme="gruvbox-light"],
[data-theme="paintedparchment9"] {
  color-scheme: light;
}
```

> [!NOTE]
> Because `Pre-Writing_Checklist` styles every UI component using `var(--bg)`, `var(--panel)`, `var(--paper)`, `var(--gold)`, etc., this 25-line adapter instantly skins the entire application across all 102 themes without changing a single existing component rule!

#### Step 3: Update Host HTML (`client/index.html`)
1. **Link Stylesheets:** Add the theme engine stylesheet and adapter to `<head>`:
   ```html
   <!-- Theme Engine & Adapter -->
   <link rel="stylesheet" href="/vendor/themes/themes.all.css">
   <link rel="stylesheet" href="/vendor/themes/themes.picker.css">
   <link rel="stylesheet" href="/themes-adapter.css">
   ```
2. **Prevent Flash of Unstyled Content (Anti-FOUC Bootloader):** Add an inline script at the top of `<head>` to apply the saved theme before the browser paints:
   ```html
   <script>
     (function() {
       const saved = localStorage.getItem('prewriting-checklist-theme') || 'midnight';
       document.documentElement.setAttribute('data-theme', saved);
     })();
   </script>
   ```
3. **Insert Component Mount Point:** Add a mount target container in the sticky `.topbar` (e.g. between the sidebar toggle button and the save status indicator):
   ```html
   <header class="topbar">
     <button id="toggle-sidebar" aria-label="Toggle checklist sidebar">☰ <span>Checklists</span></button>
     <span class="tool-name">Pre-Writing Checklist</span>
     
     <!-- Theme Picker Mount Target -->
     <div id="theme-picker-container" class="theme-picker-slot"></div>
     
     <span id="save-status" role="status" aria-live="polite">Ready</span>
   </header>
   ```

#### Step 4: Mount Picker in Host Application (`client/app.js`)
In `client/app.js`, import and initialize the standalone picker:
```javascript
import { initThemePicker } from '/vendor/themes/themes.picker.js';

// Mount the theme selector once DOM is ready
initThemePicker({
  mountElement: document.getElementById('theme-picker-container'),
  storageKey: 'prewriting-checklist-theme',
  defaultTheme: 'midnight',
  onThemeChange: (themeId, themeObj) => {
    // Optional: hook into host notification or document metadata
    console.log(`Switched to theme: ${themeObj.name}`);
  }
});
```

#### Step 5: Surgical Verification Matrix
Once integrated, run the verification checklist on `Pre-Writing_Checklist`:
1. **Light Theme Verification:** Switch to *Pastel Pastures* and *Painted Parchment 9*. Confirm:
   - Sidebar `#sidebar` renders with clean light vellum/cream surface.
   - Foundation and section cards (`.foundation`, `.design-section`) invert text to high-contrast dark ink.
   - Textareas and inputs retain readable text and clear borders.
2. **Dark & High-Saturation Verification:** Switch to *WLK44 V2*, *Tokyo Night*, and *Crimson Synod*. Confirm:
   - Section numbers (`.section-number`) and brand mark (`.brand-mark`) inherit vibrant accent tones.
   - Progress bar (`progress::-webkit-progress-value`) reflects active theme accent.
   - Dialog modals (`dialog`) display appropriate dark backdrop and theme borders.
3. **Persistence:** Reload page; verify active theme persists without FOUC flicker.

---

### Universal 5-Step Checklist for ANY Recipient Application

| Phase | Action | Deliverable |
| :--- | :--- | :--- |
| **1. Token Inventory** | Inspect host stylesheet for root color variables or background/text rules | List of host color variables |
| **2. Adapter Creation** | Map host variables to Tier 2 Semantic Visual Roles (`--theme-*`) | `themes-adapter.css` (~20–40 lines) |
| **3. Asset Inclusion** | Copy or link `themes.all.css`, `themes.picker.css`, and `themes.picker.js` | Host `<link>` and `<script>` tags |
| **4. Mount Picker** | Add `<div id="theme-picker-container">` to header or nav and call `initThemePicker()` | Interactive dropdown mounted |
| **5. Verification** | Test across Light, Dark, and High-Saturation themes + reload persistence | Zero regressions, 100% theme coverage |

---

## 7. The Standalone Theme Dropdown Component

The theme selector is extracted as a zero-dependency, self-contained component.

### Key Capabilities
1. **Swatch Dot Chips:** Every entry renders its exact 4-color palette swatches (`.theme-swatch-dot`).
2. **Signature Live Hover Preview:** Hovering over any theme item renders that theme's authentic `--item-accent`, `--item-bg`, `--item-border`, and `--item-glow` tokens directly on that row.
3. **Dynamic Category Grouping:** Replaces the brittle hardcoded index threshold (`i === 0`, `i === 6`, `i === 10`) with dynamic grouping based on explicit `group` metadata:
   - `Classic` (6 themes)
   - `Full Spectrum Light Themes` (4 themes, including *Painted Parchment 9*)
   - `Full Spectrum Dark Themes` (92 themes)
4. **Accessible Interaction:** Full keyboard support (Arrow keys, Enter, Space, Escape to close, focus return to toggle button), ARIA menu semantics (`role="menu"`, `role="menuitem"`).
5. **Configurable Persistence:**
   - Configurable `localStorage` key (defaults to host preference or `'agro-theme-selected'`, with backward compatibility for `'sv-idea-factory-theme'`).
   - Anti-FOUC (Flash of Unstyled Content) boot script: applies the saved theme attribute before DOM render.
6. **Configurable Mount Point:** Can mount to any DOM container (e.g. `#theme-picker-container`) via a simple function call.

### Component API Contract
```javascript
import { initThemePicker } from './theme-picker.js';

const picker = initThemePicker({
  mountElement: document.getElementById('theme-container'),
  storageKey: 'sv-idea-factory-theme', // Or custom app key
  defaultTheme: 'midnight',
  onThemeChange: (themeId, themeObj) => {
    console.log(`Theme switched to: ${themeObj.name} (${themeId})`);
  }
});
```

---

## 8. Standalone HTML/YAML Demonstration Viewer

`C:\Work\Agro_Farms\Themes_App` will include a self-contained preview application with bogus/sample data to verify, compare, and design themes.

### Demonstration Components Included
- **Top Navigation Bar:** With integrated Theme Picker dropdown, title, and sample action buttons.
- **Left Navigation Surface:** Primary category list, badges, and active item indicators.
- **Search & Secondary Navigation:** Filter inputs, Table of Contents hierarchy, and hover states.
- **Main Reading Canvas:** Neutral dummy content (creative lore/technical prose).
- **Hero Overview Card:** High-contrast gradient banner testing title rendering.
- **Content Cards:** Showing standard, hover, active, and "Chosen" states with glowing borders.
- **Typography Matrix:** Testing H1–H6 headings, lead paragraphs, blockquotes, code blocks, bold/italic accents, and dividers.
- **Metadata Strip:** Level chips, duration chips, environment tags, and status pills.
- **Form Controls:** Text input, focus outlines, button hover states.
- **Custom Scrollbars:** Testing track and thumb styling across light, dark, and vibrant themes.

### Demonstration Content via YAML
To make testing flexible, the sample text can be loaded from a simple neutral YAML/JSON manifest (e.g., `viewer/sample-content.yaml` compiled to `sample-content.json` for browser consumption).

### Local Preview Method
- Documented Node.js zero-config static server command:
  ```powershell
  npx serve .
  # or
  node scripts/preview-server.mjs
  ```
- **No Python commands or scripts.**

---

## 9. Directory Structure of `Themes_App`

```
C:\Work\Agro_Farms\Themes_App\
├── docs/
│   ├── THEMES_APP_ARCHITECTURE_PLAN.md      <-- This document
│   ├── SEMANTIC_ROLE_SPECIFICATION.md       <-- Detailed variable catalog
│   └── HOST_INTEGRATION_GUIDE.md            <-- How to drop into any app
│
├── src/
│   ├── data/
│   │   └── themes.json                      <-- Complete 102-theme registry
│   ├── picker/
│   │   ├── theme-picker.js                  <-- Component logic & keyboard a11y
│   │   └── theme-picker.css                 <-- Scoped dropdown menu styles
│   ├── roles/
│   │   └── semantic-roles.css               <-- Tier 2 visual role bridge
│   ├── themes/
│   │   ├── classic/                         <-- 6 Classic themes
│   │   │   ├── midnight.css
│   │   │   ├── hearth.css
│   │   │   └── ...
│   │   ├── light/                           <-- 4 Full Spectrum Light themes
│   │   │   ├── pastelpastures.css
│   │   │   ├── antiquarian.css
│   │   │   ├── gruvbox-light.css
│   │   │   └── paintedparchment9.css
│   │   └── dark/                            <-- 92 Full Spectrum Dark themes
│   │       ├── nord.css
│   │       ├── wlk44.css
│   │       └── ...
│   └── adapters/
│       ├── standalone-viewer.css            <-- Demo viewer mapping
│       ├── idea-factory.css                 <-- SV Idea Factory compatibility mapping
│       └── prewriting-checklist.css         <-- Pre-Writing Checklist adapter mapping
│
├── dist/                                    <-- Built release bundle for hosts
│   ├── themes.all.css                       <-- All 102 themes + semantic roles
│   ├── themes.picker.css                    <-- Standalone picker styling
│   └── themes.picker.js                     <-- Standalone picker ES module
│
├── viewer/                                  <-- Self-contained demo viewer
│   ├── index.html                           <-- Neutral test viewer
│   ├── viewer.js                            <-- Demo viewer logic
│   └── sample-data.json                     <-- Bogus showcase content
│
├── scripts/
│   ├── build.mjs                            <-- Bundle modular CSS -> dist/
│   └── preview-server.mjs                   <-- Lightweight Node local preview
│
└── package.json                             <-- Node configuration
```

---

## 10. Workflow & Protocol for Reverse-Installation into SV_Idea_Factory

When authorized in the future to reverse-install `web_themes_app` back into `SV_Idea_Factory`:

1. **Verify Integrity:** Run automated validation comparing the 102 theme IDs and token outputs in `dist/themes.all.css` against `SV_Idea_Factory/public/styles.css`.
2. **Deploy Built Assets:** Copy `dist/themes.all.css` and `dist/themes.picker.js` into `SV_Idea_Factory/public/`.
3. **Surgical Stylesheet Cleanup:** Remove lines 8–12020 (the 12,000 lines of hardcoded theme tokens) and lines 12606–13488 (the hardcoded dropdown styles) from `SV_Idea_Factory/public/styles.css`, replacing them with an `@import` or link to `themes.all.css`.
4. **Mount Component:** Replace the inline `initThemes()` in `SV_Idea_Factory/public/app.js` with `initThemePicker()`.
5. **Verify Zero Regressions:** Verify every set, card, badge, search input, and banner in `SV_Idea_Factory`.

---

## 11. Verification & Quality Assurance Baseline

1. **Token Parity Check:** Automated Node script that verifies all 102 theme IDs and 100% of their CSS tokens exist in `dist/themes.all.css`.
2. **Contrast & Legibility Verification:** Automated WCAG 2.1 AA luminance ratio audit for text-to-background across all themes, particularly the Light group (*Pastel Pastures*, *Antiquarian Vellum*, *Gruvbox Light*, *Painted Parchment 9*) and high-saturation pixel palettes.
3. **Dropdown Interactive Test:** Verification that swatch dots and hover glow states match exact source behavior.
4. **Keyboard Accessibility Test:** Focus trapping, arrow key traversal, Enter selection, and Escape dismissal.

---

## 12. Next Steps

This plan is submitted for review. Upon operator approval:
1. Create directory structure in `C:\Work\Agro_Farms\Themes_App`.
2. Extract and modularize the 102 themes from `SV_Idea_Factory` into `src/themes/`.
3. Build the theme picker component with dynamic grouping.
4. Assemble the demonstration viewer with neutral mock data.
5. Validate all 102 themes live in the standalone viewer.
