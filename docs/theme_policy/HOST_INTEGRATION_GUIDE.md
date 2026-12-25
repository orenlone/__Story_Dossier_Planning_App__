# Host Integration Guide
## Embedding the Standalone Themes Engine into Host Applications

- **App:** `web_themes_app`
- **Location:** `C:\Work\Agro_Farms\Themes_App\docs\HOST_INTEGRATION_GUIDE.md`
- **Comprehensive Standard:** See [`HTML_PRODUCTS_INTEGRATION_STANDARD.md`](file:///C:/Work/Agro_Farms/Themes_App/docs/HTML_PRODUCTS_INTEGRATION_STANDARD.md) for full greenfield & existing application rules.

---

## 1. Custom-Installation Paradigm

`Themes_App` is an independent prototype laboratory and master catalog. Target applications do **not** maintain a technical relationship, build dependency, or runtime link with the `Themes_App` directory.

Instead, each target instance receives a **custom installation** by copying the standalone distribution bundle (`themes.all.css`, `themes.picker.css`, `themes.picker.js`) directly into its own local file tree. The 5-step custom installation process:

1. **Copy Standalone Assets:** Copy `dist/themes.all.css`, `dist/themes.picker.css`, and `dist/themes.picker.js` into the target app's assets/vendor folder.
2. **Adapter Stylesheet (for existing apps):** Create a lightweight ~20-line CSS file mapping your host's existing variables to the Tier 2 Semantic Visual Roles (`--theme-*`). For new greenfield apps, consume `--theme-*` directly with zero adapter.
3. **Anti-FOUC Script:** Insert a lightweight 4-line snippet in `<head>` to prevent theme flicker on load.
4. **Mount Component:** Place `<div id="theme-picker-container">` in the host's navigation bar or header.
5. **Initialize:** Call `initThemePicker()` in the host's script entry point.

---

## 2. Integration Case Study: Pre-Writing Checklist

### Host Environment
- **Path:** `C:\Work\Agro_Farms\Pre-Writing_Checklist`
- **Existing Files:** `client/index.html`, `client/styles.css`, `client/app.js`
- **Existing Color Variables:** `:root { --bg, --panel, --paper, --input, --border, --muted, --text, --gold, --green, --red }`

### Step 1: Copy Dist Assets
Copy the compiled distribution files into a vendor folder:
```
Pre-Writing_Checklist/client/vendor/themes/
  ├── themes.all.css
  ├── themes.picker.css
  └── themes.picker.js
```

### Step 2: Create Host Adapter (`client/themes-adapter.css`)
```css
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

[data-theme="pastelpastures"],
[data-theme="antiquarian"],
[data-theme="gruvbox-light"],
[data-theme="paintedparchment9"] {
  color-scheme: light;
}
```

### Step 3: Link in `client/index.html`
In `<head>`:
```html
<script>
  (function() {
    const saved = localStorage.getItem('prewriting-checklist-theme') || 'midnight';
    document.documentElement.setAttribute('data-theme', saved);
  })();
</script>
<link rel="stylesheet" href="/vendor/themes/themes.all.css">
<link rel="stylesheet" href="/vendor/themes/themes.picker.css">
<link rel="stylesheet" href="/themes-adapter.css">
```

Mount slot in `.topbar`:
```html
<div id="theme-picker-container"></div>
```

### Step 4: Initialize in `client/app.js`
```javascript
import { initThemePicker } from '/vendor/themes/themes.picker.js';

initThemePicker({
  mountElement: document.getElementById('theme-picker-container'),
  storageKey: 'prewriting-checklist-theme',
  defaultTheme: 'midnight'
});
```

---

## 3. Reverse-Installation Case Study: SV Idea Factory

When authorized to replace the legacy monolithic CSS in `SV_Idea_Factory`:

1. **Deploy Compiled Assets:** Copy `dist/themes.all.css` and `dist/themes.picker.js` into `SV_Idea_Factory/public/`.
2. **Surgical Stylesheet Cleanup:**
   - In `SV_Idea_Factory/public/styles.css`, delete the 12,000 lines of hardcoded `[data-theme="..."]` blocks (lines 8–12020).
   - Delete the hardcoded `.theme-opt-item[data-theme-id="..."]` blocks (lines 12700–13422).
   - Link `themes.all.css` in `index.html`.
3. **Mount Component:**
   - In `SV_Idea_Factory/public/app.js`, replace the custom `initThemes()` function with `initThemePicker({ mountElement: '#theme-picker-container', storageKey: 'sv-idea-factory-theme' })`.
4. **Result:**
   - Reduces `SV_Idea_Factory/public/styles.css` from 13,900 lines down to ~1,500 lines of pure layout rules!
   - All 102 themes continue to render with 100% pixel-perfect fidelity.
