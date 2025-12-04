# Locales Directory

This directory contains internationalization (i18n) and localization files for the application.

## Purpose

Store translation files, language resources, and locale-specific content to support multiple languages in your application.

## Structure

```
locales/
├── en/
│   ├── common.json
│   ├── errors.json
│   └── pages.json
├── es/
│   ├── common.json
│   ├── errors.json
│   └── pages.json
└── index.ts
```

## Usage Guidelines

### Adding New Locales

1. Create a new folder for each language code (e.g., `en`, `es`, `fr`, `de`)
2. Organize translations by feature or domain (common, errors, pages, etc.)
3. Use JSON files for translation keys and values
4. Export all locales from `index.ts`

### Example Structure

```typescript
// locales/en/common.json
{
  "welcome": "Welcome",
  "hello": "Hello, {{name}}!"
}

// locales/index.ts
export { default as en } from './en/common.json';
export { default as es } from './es/common.json';
```

### Best Practices

- Use nested keys for organization (e.g., `pages.home.title`)
- Keep translation keys consistent across all locales
- Use interpolation for dynamic values (e.g., `{{name}}`)
- Group related translations together
- Avoid hardcoding text in components - always use translation keys
- Maintain the same structure across all locale folders

### Integration

Import and use translations in your components:

```typescript
import { en } from '@/shared/locales';

// In your component
const t = en;
<h1>{t.welcome}</h1>
```

