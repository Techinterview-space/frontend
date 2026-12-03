# Design Guideline

## Warm & Friendly Theme

A comprehensive design system for techinterview.space focused on readability, comfort for long reading sessions, and a welcoming aesthetic.

---

## Table of Contents

1. [Design Philosophy](#1-design-philosophy)
2. [Color System](#2-color-system)
3. [Typography](#3-typography)
4. [Spacing & Layout](#4-spacing--layout)
5. [Shadow System](#5-shadow-system)
6. [Components](#6-components)
7. [Browser Appearance](#7-browser-appearance)
8. [CSS Variables Reference](#8-css-variables-reference)
9. [Accessibility](#9-accessibility)
10. [Code Patterns](#10-code-patterns)

---

## 1. Design Philosophy

### Core Principles

| Principle           | Description                                                         |
| ------------------- | ------------------------------------------------------------------- |
| **Eye Comfort**     | Soft, low-glare surfaces support extended reading                  |
| **Clear Hierarchy** | Consistent typography and spacing for easy scanning                 |
| **Subtle Depth**    | Layered warm-tinted shadows create visual layers without harshness  |
| **Warmth**          | Terracotta brings warmth to the cool gray light theme               |
| **Consistency**     | Unified design language across all pages and components             |

### Target Users

Users who spend extended time reading company reviews, analyzing salary charts, and comparing data. The design prioritizes readability and reduces cognitive load.

### Visual Identity

- **NOT** corporate cold blues
- **NOT** harsh pure whites or blacks
- **YES** cool gray backgrounds
- **YES** terracotta and deep blue solid buttons
- **YES** friendly, rounded corners

---

## 2. Color System

### 2.1 Background Colors

Cool gray surfaces distinguish page, section, and elevated backgrounds.

| Variable              | Color     | Usage                                      |
| --------------------- | --------- | ------------------------------------------ |
| `--warm-bg-primary`   | `#f2f4f7` | Main page background                       |
| `--warm-bg-secondary` | `#e9edf3` | Alternating sections, card headers/footers |
| `--warm-bg-tertiary`  | `#f6f8fb` | Subtle variations                          |
| `--warm-bg-accent`    | `#e7edf4` | Highlighted areas, hover states            |
| `--warm-bg-elevated`  | `#fcfdfe` | Cards, modals, elevated surfaces           |
| `--warm-bg-inverse`   | `#3d3d3d` | Inverted backgrounds                       |

### 2.2 Text Colors

Warm grays for reduced eye strain (not pure black):

| Variable                | Color     | Usage                         |
| ----------------------- | --------- | ----------------------------- |
| `--warm-text-primary`   | `#3d3d3d` | Body text                     |
| `--warm-text-secondary` | `#5c5c5c` | Secondary text, descriptions  |
| `--warm-text-muted`     | `#6b6b6b` | Captions, hints, placeholders |
| `--warm-text-heading`   | `#2d2d2d` | Headings                      |
| `--warm-text-inverse`   | `#f5f5f5` | Text on dark backgrounds      |

### 2.3 Accent Colors

Solid button fills use dedicated tokens.

| Variable                        | Color     | Usage            |
| ------------------------------- | --------- | ---------------- |
| `--warm-btn-primary-bg`          | `#a74732` | Terracotta       |
| `--warm-btn-primary-hover-bg`    | `#8d3929` | Terracotta hover |
| `--warm-btn-secondary-bg`        | `#233b5a` | Deep blue        |
| `--warm-btn-secondary-hover-bg`  | `#192c45` | Deep blue hover  |

Shared accent tokens are used by links, focus indicators, and other components.

| Variable                        | Color     | Usage                                   |
| ------------------------------- | --------- | --------------------------------------- |
| `--warm-accent-primary`         | `#e07a5f` | **Terracotta** - Links and focus states |
| `--warm-accent-primary-hover`   | `#c96a52` | Hover state for primary                 |
| `--warm-accent-secondary`       | `#81b29a` | **Sage** - Success, secondary actions   |
| `--warm-accent-secondary-hover` | `#6fa089` | Hover state for secondary               |
| `--warm-accent-tertiary`        | `#f2cc8f` | **Gold** - Highlights, warnings         |
| `--warm-accent-soft`            | `#f4a261` | **Orange** - CTAs, attention elements   |

### 2.4 Semantic Colors

| Variable            | Color     | Usage                       |
| ------------------- | --------- | --------------------------- |
| `--warm-danger`     | `#d95550` | Errors, destructive actions |
| `--warm-danger-bg`  | `#fef2f2` | Danger background           |
| `--warm-warning`    | `#e9a820` | Warnings                    |
| `--warm-warning-bg` | `#fffbeb` | Warning background          |
| `--warm-success`    | `#81b29a` | Success states              |
| `--warm-success-bg` | `#f0fdf4` | Success background          |
| `--warm-info`       | `#6fa8c7` | Information                 |
| `--warm-info-bg`    | `#eff6ff` | Info background             |

### 2.5 Border & Divider Colors

| Variable               | Color                  | Usage             |
| ---------------------- | ---------------------- | ----------------- |
| `--warm-border-color`  | `rgba(61,45,35,0.12)`  | Subtle borders    |
| `--warm-border-strong` | `rgba(61,45,35,0.20)`  | Prominent borders |
| `--warm-border-focus`  | `rgba(224,122,95,0.5)` | Focus rings       |
| `--warm-divider`       | `rgba(61,45,35,0.08)`  | Section dividers  |

### 2.6 Chart Colors

Consistent palette for data visualization:

| Variable            | Color                 | Usage                  |
| ------------------- | --------------------- | ---------------------- |
| `--warm-chart-1`    | `#e07a5f`             | Primary chart color    |
| `--warm-chart-2`    | `#81b29a`             | Secondary chart color  |
| `--warm-chart-3`    | `#f2cc8f`             | Tertiary chart color   |
| `--warm-chart-4`    | `#f4a261`             | Quaternary chart color |
| `--warm-chart-5`    | `#6fa8c7`             | Quinary chart color    |
| `--warm-chart-6`    | `#c4a1d4`             | Senary chart color     |
| `--warm-chart-grid` | `rgba(61,45,35,0.08)` | Grid lines             |
| `--warm-chart-text` | `#5c5c5c`             | Axis labels            |

---

## 3. Typography

### 3.1 Font Stack

```scss
// Headings - Elegant serif for warmth and personality
$font-heading: "Lora", Georgia, serif;

// Body - Rounded sans-serif for excellent readability
$font-body:
  "Nunito",
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  sans-serif;

// Monospace - For code and data
$font-mono: "JetBrains Mono", "Fira Code", Consolas, monospace;
```

### 3.2 Type Scale

| Element        | Font   | Size                   | Weight | Line Height |
| -------------- | ------ | ---------------------- | ------ | ----------- |
| Display (hero) | Lora   | calc(1.625rem + 4.5vw) | 600    | 1.2         |
| h1             | Lora   | 2.5rem                 | 700    | 1.15        |
| h2             | Lora   | 2rem                   | 600    | 1.2         |
| h3             | Lora   | 1.5rem                 | 600    | 1.25        |
| h4             | Lora   | 1.25rem                | 600    | 1.3         |
| Body           | Nunito | 1rem                   | 400    | 1.6         |
| Body Large     | Nunito | 1.1rem                 | 400    | 1.7         |
| Small          | Nunito | 0.875rem               | 400    | 1.5         |
| Caption        | Nunito | 0.75rem                | 400    | 1.4         |

### 3.3 Usage Guidelines

- **Headings**: Always use Lora for h1-h6 and display titles. Serif is reserved for **display/heading** roles only.
- **Body text**: Nunito for all paragraph and UI text
- **Data & numbers**: Nunito with `font-variant-numeric: tabular-nums` (use the `.font-numeric` helper). **Do not** render stats, salaries, table headers, or other data in the serif heading font — serif is for titles, not figures.
- **Code/Data**: JetBrains Mono for code blocks and monospace needs
- **Color**: Use `--warm-text-heading` for headings, `--warm-text-primary` for body
- **Letter spacing**: Headings and display titles use `-0.01em` (tighter, modern); avoid positive tracking on Lora display type
- **Wrapping**: `text-wrap: balance` on headings, `text-wrap: pretty` on body paragraphs

---

## 4. Spacing & Layout

### 4.1 Spacing Scale

```scss
$space-1: 0.25rem; // 4px
$space-2: 0.5rem; // 8px
$space-3: 0.75rem; // 12px
$space-4: 1rem; // 16px
$space-5: 1.5rem; // 24px
$space-6: 2rem; // 32px
$space-7: 2.5rem; // 40px
$space-8: 3rem; // 48px
$space-9: 4rem; // 64px
$space-10: 5rem; // 80px
```

### 4.2 Border Radius

```scss
$radius-sm: 6px; // Small elements, badges
$radius-md: 10px; // Buttons, inputs, small cards
$radius-card: 14px; // Cards (crisper than $radius-lg)
$radius-lg: 16px; // Modals, large containers
$radius-xl: 24px; // Hero sections
$radius-full: 9999px; // Pills, avatars
```

Cards use `$radius-card` (14px) for a tighter, more modern edge; modals keep `$radius-lg`.

### 4.3 Container Widths

- Max container width: Bootstrap default (1320px at xxl)
- Content sections: Use `.container` or `.container-fluid`
- Feature sections: Full-width backgrounds with contained content

---

## 5. Shadow System

Layered, warm-tinted shadows for natural depth:

### 5.1 Shadow Variables

```scss
--warm-shadow-color: rgba(61, 45, 35, 0.08);
--warm-shadow-color-medium: rgba(61, 45, 35, 0.12);
--warm-shadow-color-strong: rgba(61, 45, 35, 0.16);
```

### 5.2 Shadow Levels

Two-layer elevation — a tight contact shadow plus a contained ambient layer with negative spread, so depth reads defined rather than diffuse.

| Level        | Definition                    | Usage                                   |
| ------------ | ----------------------------- | --------------------------------------- |
| `$shadow-sm` | `0 1px 2px`                   | Subtle elevation, cards/buttons at rest |
| `$shadow-md` | `0 1px 2px, 0 4px 8px -2px`   | Card/button hover, elevated content     |
| `$shadow-lg` | `0 2px 4px, 0 10px 20px -4px` | Dropdowns, lifted hover states          |
| `$shadow-xl` | `0 4px 8px, 0 18px 36px -6px` | Modals, dialogs                         |

### 5.3 Usage Example

```scss
.card {
  box-shadow: $shadow-sm;

  &:hover {
    box-shadow: $shadow-md;
  }
}

.modal-content {
  box-shadow: $shadow-xl;
}
```

---

## 6. Components

### 6.1 Cards

```scss
.card {
  background-color: var(--warm-card-bg);
  border: 1px solid var(--warm-card-border);
  border-radius: $radius-card; // 14px
  box-shadow: $shadow-sm; // hairline border + minimal contact shadow at rest

  &:hover {
    border-color: var(--warm-border-color);
    box-shadow: $shadow-md; // lifts on hover
  }
}

.card-header {
  background-color: var(--warm-bg-secondary);
  border-bottom: 1px solid var(--warm-divider);
}
```

### 6.2 Buttons

#### Primary Button (Terracotta)

```scss
.btn-primary {
  background-color: var(--warm-btn-primary-bg);
  border-color: var(--warm-accent-primary);
  color: white;
  border-radius: $radius-md;
  font-weight: 600;

  &:hover:not(:disabled) {
    background-color: var(--warm-btn-primary-hover-bg);
    transform: translateY(-1px);
    box-shadow: $shadow-md;
  }
}
```

#### Secondary Button (Deep Blue)

```scss
.btn-secondary {
  background-color: var(--warm-btn-secondary-bg);
  border-color: var(--warm-secondary);
  color: white;
}
```

#### Outline Buttons

```scss
.btn-outline-primary {
  color: var(--warm-accent-primary);
  border-color: var(--warm-accent-primary);

  &:hover {
    background-color: var(--warm-accent-primary);
    color: white;
  }
}
```

### 6.3 Form Inputs

```scss
.form-control {
  background-color: var(--warm-input-bg);
  border-color: var(--warm-input-border);
  color: var(--warm-text-primary);
  border-radius: $radius-md;

  &:focus {
    border-color: var(--warm-input-focus-border);
    box-shadow: 0 0 0 3px var(--warm-input-focus-ring);
  }

  &::placeholder {
    color: var(--warm-text-muted);
  }
}
```

### 6.4 Alerts

```scss
.alert-danger {
  background-color: var(--warm-danger-bg);
  border-color: var(--warm-danger);
  color: var(--warm-danger);
}

.alert-success {
  background-color: var(--warm-success-bg);
  border-color: var(--warm-success);
}
```

### 6.5 Tables

```scss
.table {
  color: var(--warm-text-primary);
  font-variant-numeric: tabular-nums; // aligned numeric columns

  th {
    // Column headers are UI labels (sans), not serif titles
    font-family: $font-body;
    font-weight: 700;
    letter-spacing: 0.01em;
    color: var(--warm-text-heading);
  }

  tbody tr:nth-of-type(odd) {
    background-color: var(--warm-table-stripe);
  }

  tbody tr:hover {
    background-color: var(--warm-table-hover);
  }
}
```

### 6.6 Chart Cards

```scss
.chart-card {
  background-color: var(--warm-card-bg);
  border: 1px solid var(--warm-card-border);
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  padding: 1.5rem;
  margin-bottom: 2rem;

  &:hover {
    box-shadow: $shadow-lg;
  }
}

.chart-title {
  font-family: $font-heading;
  font-weight: 600;
  font-size: 1.25rem;
  color: var(--warm-text-heading);

  i {
    color: var(--warm-accent-primary);
  }
}
```

### 6.7 Stats Cards

```scss
.stats-card {
  background: linear-gradient(
    135deg,
    var(--warm-bg-elevated) 0%,
    var(--warm-bg-secondary) 100%
  );
  border: 1px solid var(--warm-card-border);
  border-radius: $radius-md;
  padding: 1.25rem;
  text-align: center;

  &:hover {
    transform: translateY(-2px);
    box-shadow: $shadow-md;
  }
}

.stats-value {
  // Data reads as a tabular sans figure, never a serif headline
  font-family: $font-body;
  font-variant-numeric: tabular-nums;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--warm-accent-primary);
}

.stats-label {
  font-size: 0.875rem;
  color: var(--warm-text-secondary);
}
```

### 6.8 Chapter Titles (Section Headers)

```scss
.chapter-title {
  font-family: $font-heading;
  font-weight: 600;
  color: var(--warm-text-heading);
  margin-top: 4rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--warm-accent-primary);
  display: inline-block;
}
```

---

## 7. Browser Appearance

The site uses a single light palette. The `color-scheme` metadata in `src/index.html` and the global `color-scheme: only light` rule keep native browser controls in that palette. The `theme-color` metadata matches the page background.

---

## 8. CSS Variables Reference

### 8.1 Full Variable List

```scss
:root {
  // Fonts (mirror the $font-* SCSS vars; consumed via var() in components)
  --warm-font-heading: "Lora", Georgia, serif; // titles / headings only
  --warm-font-body: "Nunito", -apple-system, ...; // body, labels, and data
  --warm-font-mono: "JetBrains Mono", ...; // code, monospace data

  // Backgrounds
  --warm-bg-primary: #f2f4f7;
  --warm-bg-secondary: #e9edf3;
  --warm-bg-tertiary: #f6f8fb;
  --warm-bg-accent: #e7edf4;
  --warm-bg-elevated: #fcfdfe;
  --warm-bg-inverse: #3d3d3d;

  // Text
  --warm-text-primary: #3d3d3d;
  --warm-text-secondary: #5c5c5c;
  --warm-text-muted: #6b6b6b;
  --warm-text-heading: #2d2d2d;
  --warm-text-inverse: #f5f5f5;

  // Accents
  --warm-accent-primary: #e07a5f;
  --warm-accent-primary-hover: #c96a52;
  --warm-accent-secondary: #81b29a;
  --warm-accent-secondary-hover: #6fa089;
  --warm-accent-tertiary: #f2cc8f;
  --warm-accent-soft: #f4a261;

  // Solid button fills
  --warm-btn-primary-bg: #a74732;
  --warm-btn-primary-hover-bg: #8d3929;
  --warm-btn-secondary-bg: #233b5a;
  --warm-btn-secondary-hover-bg: #192c45;

  // Semantic
  --warm-danger: #d95550;
  --warm-danger-bg: #fef2f2;
  --warm-warning: #e9a820;
  --warm-warning-bg: #fffbeb;
  --warm-success: #81b29a;
  --warm-success-bg: #f0fdf4;
  --warm-info: #6fa8c7;
  --warm-info-bg: #eff6ff;

  // Borders
  --warm-border-color: rgba(61, 45, 35, 0.12);
  --warm-border-strong: rgba(61, 45, 35, 0.2);
  --warm-border-focus: rgba(224, 122, 95, 0.5);
  --warm-divider: rgba(61, 45, 35, 0.08);

  // Shadows
  --warm-shadow-color: rgba(61, 45, 35, 0.08);
  --warm-shadow-color-medium: rgba(61, 45, 35, 0.12);
  --warm-shadow-color-strong: rgba(61, 45, 35, 0.16);

  // Input
  --warm-input-bg: var(--warm-bg-elevated);
  --warm-input-border: rgba(61, 45, 35, 0.2);
  --warm-input-focus-border: #e07a5f;
  --warm-input-focus-ring: rgba(224, 122, 95, 0.25);

  // Card
  --warm-card-bg: var(--warm-bg-elevated);
  --warm-card-border: rgba(61, 45, 35, 0.08);

  // Modal
  --warm-modal-overlay: rgba(45, 45, 45, 0.5);
  --warm-modal-bg: var(--warm-bg-elevated);

  // Navbar
  --warm-navbar-bg: var(--warm-bg-primary);
  --warm-navbar-border: rgba(61, 45, 35, 0.1);

  // Footer
  --warm-footer-bg: #3d3d3d;
  --warm-footer-text: #f5f5f5;
  --warm-footer-muted: #c0c0c0;

  // Charts
  --warm-chart-1: #e07a5f;
  --warm-chart-2: #81b29a;
  --warm-chart-3: #f2cc8f;
  --warm-chart-4: #f4a261;
  --warm-chart-5: #6fa8c7;
  --warm-chart-6: #c4a1d4;
  --warm-chart-grid: rgba(61, 45, 35, 0.08);
  --warm-chart-text: #5c5c5c;

  // Code
  --warm-code-bg: var(--warm-bg-secondary);
  --warm-code-text: #3d3d3d;
  --warm-code-border: rgba(61, 45, 35, 0.12);

  // Table
  --warm-table-stripe: rgba(61, 45, 35, 0.03);
  --warm-table-hover: rgba(61, 45, 35, 0.06);
  --warm-table-border: rgba(61, 45, 35, 0.1);

  // Scrollbar
  --warm-scrollbar-track: var(--warm-bg-secondary);
  --warm-scrollbar-thumb: rgba(61, 45, 35, 0.2);
  --warm-scrollbar-thumb-hover: rgba(61, 45, 35, 0.35);
}
```

### 8.2 SCSS Variables

```scss
// Typography
$font-heading: "Lora", Georgia, serif;
$font-body:
  "Nunito",
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  sans-serif;
$font-mono: "JetBrains Mono", "Fira Code", Consolas, monospace;

// Border radius
$radius-sm: 6px;
$radius-md: 10px;
$radius-card: 14px;
$radius-lg: 16px;
$radius-xl: 24px;
$radius-full: 9999px;

// Transitions — exponential ease-out for confident, non-bouncy motion
$transition-fast: 0.16s var(--ease-out-quart);
$transition-normal: 0.22s var(--ease-out-quart);
$transition-slow: 0.32s var(--ease-out-quart);

// Easing curves (CSS variables)
// --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
// --ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);
```

---

## 9. Accessibility

### 9.1 Color Contrast

Evaluate text against the surface where it appears. Use a contrast ratio of at least 4.5:1 for regular text and 3:1 for large text.

### 9.2 Focus States

```scss
:focus-visible {
  outline: 2px solid var(--warm-accent-primary);
  outline-offset: 2px;
}

// Focus ring for inputs
.form-control:focus {
  box-shadow: 0 0 0 3px var(--warm-input-focus-ring);
}
```

### 9.3 Reduced Motion

Implemented globally in `styles.scss`. Animations and transitions collapse to near-instant and lift/scale hover effects are disabled, while theme color crossfades stay intact.

```scss
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  // Lift / scale effects are flattened
  .hover-lift:hover,
  .increasable-on-hover:hover,
  .card:hover,
  .stats-card:hover,
  .btn-primary:hover:not(:disabled) {
    transform: none !important;
  }
}
```

---

## 10. Code Patterns

### 10.1 Component SCSS Structure

```scss
// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT NAME STYLES
// Warm & Friendly Theme
// Component-specific styles only (global styles in styles.scss)
// ═══════════════════════════════════════════════════════════════════════════════

:host {
  display: block;
}

// ─────────────────────────────────────────────────────────────────────────────────
// SECTION NAME
// ─────────────────────────────────────────────────────────────────────────────────

.component-element {
  background-color: var(--warm-card-bg);
  color: var(--warm-text-primary);
  border-radius: $radius-md;

  &:hover {
    // Hover styles
  }
}

// ─────────────────────────────────────────────────────────────────────────────────
// RESPONSIVE
// ─────────────────────────────────────────────────────────────────────────────────

@media (max-width: 768px) {
  .component-element {
    // Mobile styles
  }
}
```

### 10.2 Using Theme Variables

```scss
// ALWAYS use CSS variables for colors
.my-component {
  // Good
  background-color: var(--warm-bg-primary);
  color: var(--warm-text-primary);
  border: 1px solid var(--warm-border-color);

  // Bad - hardcoded colors
  // background-color: #f2f4f7;
  // color: #3d3d3d;
}
```

### 10.3 Utility Classes

```html
<!-- Background utilities -->
<div class="bg-warm-primary">...</div>
<div class="bg-warm-secondary">...</div>
<div class="bg-warm-accent">...</div>

<!-- Text utilities -->
<p class="text-warm-primary">Primary text</p>
<p class="text-warm-secondary">Secondary text</p>
<p class="text-warm-muted">Muted text</p>
<p class="text-accent-primary">Accent text (terracotta)</p>

<!-- Numeric data: tabular sans figures (salaries, counts, ratings) -->
<span class="font-numeric">847 000.00</span>

<!-- Shadow utilities -->
<div class="shadow-warm-sm">...</div>
<div class="shadow-warm-md">...</div>
<div class="shadow-warm-lg">...</div>

<!-- Interactive effects -->
<div class="hover-lift">Lifts on hover</div>
<div class="increasable-on-hover">Scales on hover</div>
```

### 10.4 Responsive Patterns

```scss
// Mobile-first approach
.component {
  padding: 1rem;

  @media (min-width: 768px) {
    padding: 1.5rem;
  }

  @media (min-width: 992px) {
    padding: 2rem;
  }
}

// Mobile utility classes
.mobile-px-5 {
  padding-left: 3rem;
  padding-right: 3rem;

  @media (max-width: 768px) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
}
```

---

## File Structure

```
src/
├── _warm-theme.scss        # Theme variables (CSS custom properties + SCSS)
├── _colors.scss            # Legacy color definitions
├── styles.scss             # Global styles using warm theme
└── app/
    ├── components/         # Global components
    ├── modules/            # Feature modules
    └── shared/             # Shared components
```

---

## Quick Reference Card

| Element          | Background                        | Text                    | Accent            | Radius |
| ---------------- | --------------------------------- | ----------------------- | ----------------- | ------ |
| Page             | `--warm-bg-primary`               | `--warm-text-primary`   | -                 | -      |
| Card             | `--warm-card-bg`                  | `--warm-text-primary`   | -                 | 14px   |
| Button Primary   | `--warm-btn-primary-bg`           | white                   | -                 | 10px   |
| Button Secondary | `--warm-btn-secondary-bg`         | white                   | -                 | 10px   |
| Input            | `--warm-input-bg`                 | `--warm-text-primary`   | Focus: terracotta | 10px   |
| Heading          | -                                 | `--warm-text-heading`   | -                 | -      |
| Link             | -                                 | `--warm-accent-primary` | Hover: darker     | -      |
| Badge            | `--warm-accent-*`                 | white                   | -                 | full   |
| Modal            | `--warm-modal-bg`                 | `--warm-text-primary`   | -                 | 16px   |

---

## Changelog

- **Initial Version**: Warm & Friendly theme implementation
- **Components**: Cards, buttons, forms, tables, charts styled consistently
- **2026 Refresh** (identity-preserving): serif reserved for display/headings — data, stats, and table headers moved to tabular sans (`.font-numeric`); cards tightened to `$radius-card` (14px) with hairline-border + defined-shadow elevation; two-layer shadow ramp; exponential ease-out transition curves (`--ease-out-quart/expo`); softer warm paper-grain background; `prefers-reduced-motion` guard added in code. Defined the previously-undefined `--warm-font-heading` / `--warm-font-body` / `--warm-font-mono` CSS variables (referenced across components but never declared); data values that referenced the heading var (ratings, stat values, salary table headers) repointed to `--warm-font-body`.
