# Styles Directory

This directory contains global CSS files, CSS variables, mixins, and shared styling utilities.

## Purpose

Store global styles, CSS custom properties (variables), CSS mixins, and shared styling configurations that are used across the application.

## Structure

```text
styles/
├── variables.css        # CSS custom properties (variables)
├── mixins.css           # CSS mixins and reusable styles
├── globals.css          # Global styles, resets
└── index.ts             # Re-export style imports (optional)
```

## Usage Guidelines

### Types of Style Files

1. **Variables**: CSS custom properties for colors, spacing, typography
2. **Mixins**: Reusable CSS patterns, utility classes
3. **Globals**: Global resets, base styles, typography
4. **Themes**: Theme-specific styles, dark mode styles

### Example Structure

```css
/* styles/variables.css */
:root {
  --color-primary: #0ea5e9;
  --color-secondary: #a855f7;
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 2rem;
  --font-family-sans: system-ui, sans-serif;
  --border-radius: 0.5rem;
}

/* styles/mixins.css */
@layer utilities {
  .container-padding {
    padding: var(--spacing-md);
  }

  .card-shadow {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
}
```

### Best Practices

- Use CSS custom properties for themeable values
- Organize variables by category (colors, spacing, typography)
- Use Tailwind CSS for most styling (this folder for custom CSS)
- Keep global styles minimal (prefer component-level styles)
- Document CSS variables with comments
- Use CSS layers for better organization
- Import styles in your root layout or global CSS file
- Consider dark mode variables when applicable

### Integration

Import styles in your root layout or global CSS:

```typescript
// app/layout.tsx or app/globals.css
import '@/shared/styles/variables.css';
import '@/shared/styles/mixins.css';
```

Or in your main CSS file:

```css
/* app/globals.css */
@import '../shared/styles/variables.css';
@import '../shared/styles/mixins.css';
```

### Usage in Components

Use CSS variables in your components:

```tsx
<div style={{ color: 'var(--color-primary)' }}>Styled content</div>
```

Or use Tailwind with CSS variables (Tailwind v4 syntax):

```tsx
<div className="text-(--color-primary)">Styled content</div>
```
