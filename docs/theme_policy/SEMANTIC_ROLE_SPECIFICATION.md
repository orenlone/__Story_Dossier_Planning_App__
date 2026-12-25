# Semantic Visual Role Specification
## Universal Variable Contract & Integration Guide

- **App:** `web_themes_app`
- **Location:** `C:\Work\Agro_Farms\Themes_App\docs\SEMANTIC_ROLE_SPECIFICATION.md`

---

## 1. Overview

The **Semantic Visual Role Contract** (Tier 2) serves as the abstract bridge between the **102 Curated Theme Palettes** (Tier 1) and **Host Application Components** (Tier 3).

Instead of forcing a host application to rewrite its HTML classes to match `SV_Idea_Factory`'s 5-column naming scheme (`.sidebar-nav`, `.sidebar-toc`, `.idea-card`), the host simply binds its components to this 10-role semantic vocabulary.

---

## 2. The 10 Semantic Roles

### 1. Canvas (`--theme-canvas-*`)
The primary background surface of the application or document workspace.
- `--theme-canvas-bg`: Main page background color.
- `--theme-canvas-text`: Standard body paragraph prose color.
- `--theme-canvas-muted`: Secondary labels, timestamps, subdued notes.
- `--theme-canvas-bright`: High-contrast prose text.

### 2. Surfaces & Cards (`--theme-surface-*`)
Discrete panels, containers, cards, and list rows.
- `--theme-surface-bg`: Resting card/panel background.
- `--theme-surface-hover`: Background on mouse hover.
- `--theme-surface-border`: Default perimeter border.
- `--theme-surface-glow`: Signature drop-shadow / glowing perimeter aura on hover.
- `--theme-surface-chosen`: Active / selected / chosen card background.
- `--theme-surface-border-chosen`: Active / selected glowing border highlight.

### 3. Header (`--theme-header-*`)
Top-level masthead, action bars, sticky toolbars.
- `--theme-header-bg`: Top bar background surface.
- `--theme-header-border`: Dividing border beneath the header.
- `--theme-header-text`: Title, logo, or brand text.

### 4. Primary Navigation (`--theme-nav-primary-*`)
Main section menus, drawer sidebars, root category trees.
- `--theme-nav-primary-bg`: Sidebar background canvas.
- `--theme-nav-primary-border`: Vertical dividing border separating navigation from content.
- `--theme-nav-primary-brand`: Top title / brand heading.
- `--theme-nav-primary-sub`: Subtitle / descriptor text.
- `--theme-nav-primary-item`: Inactive navigation link color.
- `--theme-nav-primary-item-hover-bg`: Hover background for links.
- `--theme-nav-primary-item-active-bg`: Selected / active link background.
- `--theme-nav-primary-item-active-text`: Selected / active link label text.

### 5. Secondary Navigation (`--theme-nav-secondary-*`)
Local table of contents, search sidebars, sub-filters.
- `--theme-nav-secondary-bg`: Column 2 / TOC sidebar canvas.
- `--theme-nav-secondary-border`: Vertical dividing border.
- `--theme-nav-secondary-header`: Group header ("SECTIONS", "TABLE OF CONTENTS").
- `--theme-nav-secondary-item`: TOC link text.
- `--theme-nav-secondary-item-hover-bg`: Link hover background.
- `--theme-nav-secondary-item-active-bg`: Active TOC entry background.
- `--theme-nav-secondary-item-active-text`: Active TOC entry label color.

### 6. Form Fields & Controls (`--theme-field-*`)
Inputs, selects, textareas, search boxes.
- `--theme-field-bg`: Input box background surface.
- `--theme-field-border`: Default border color.
- `--theme-field-focus`: Glowing focus ring color.
- `--theme-field-text`: Entered text color.
- `--theme-field-placeholder`: Placeholder text color.

### 7. Hero & Featured Banners (`--theme-hero-*`)
Prominent title cards, splash areas, and featured overview panels.
- `--theme-hero-bg`: Banner surface / gradient backdrop.
- `--theme-hero-border`: Top accent bar / perimeter border.

### 8. Typography & Prose Hierarchy (`--theme-accent-*`, `--theme-quote-*`, `--theme-code-*`)
Document typography, headings, quotes, code.
- `--theme-accent-primary`: H1 heading & primary accent color.
- `--theme-accent-secondary`: H2 heading & warm secondary accent.
- `--theme-accent-tertiary`: H3 heading & cool tertiary accent.
- `--theme-accent-quaternary`: H4 heading accent.
- `--theme-text-bold`: Strong / bold emphasis color.
- `--theme-quote-bg`: Blockquote background tint.
- `--theme-quote-border`: Blockquote left vertical bar (4px).
- `--theme-quote-text`: Blockquote text color.
- `--theme-code-bg`: Code block / inline code span background.
- `--theme-code-border`: Code perimeter border.
- `--theme-code-text`: Code monospace text color.
- `--theme-divider`: Section divider line (`<hr>`).

### 9. Metadata, Chips & Badges (`--theme-chip-*`, `--theme-badge-*`, `--theme-tag-*`)
Metadata chips, number tags, status pills.
- `--theme-chip-bg`: Metadata chip background.
- `--theme-chip-border`: Metadata chip border.
- `--theme-chip-text`: Metadata chip text.
- `--theme-badge-bg`: Number / count badge background (e.g. `[#01]`).
- `--theme-badge-border`: Number badge border.
- `--theme-badge-text`: Number badge text.
- `--theme-tag-bg`: Tag pill background.
- `--theme-tag-border`: Tag pill border.
- `--theme-tag-text`: Tag pill text.

### 10. Status Feedback & Scrollbars (`--theme-status-*`, `--theme-scrollbar-*`)
Operational status, saved state, and complementary scrollbars.
- `--theme-status-saved`: Green / saved state indicator.
- `--theme-status-saving`: Yellow / in-progress indicator.
- `--theme-status-unsaved`: Red / error / unsaved indicator.
- `--theme-scrollbar-track`: Custom scrollbar track color.
- `--theme-scrollbar-thumb`: Custom scrollbar thumb color.
- `--theme-scrollbar-thumb-hover`: Custom scrollbar thumb hover color.
