# Configs Directory

This directory contains configuration objects, settings, and environment-specific configurations for the application.

## Purpose

Store application configuration, feature flags, environment variables, and settings that control application behavior.

## Structure

```
configs/
├── app.config.ts      # Main application configuration
├── env.config.ts      # Environment-specific settings
├── feature-flags.ts    # Feature toggle configurations
├── theme.config.ts    # Theme and styling configurations
└── index.ts           # Re-export all configs
```

## Usage Guidelines

### Types of Configs

1. **App Config**: General application settings, metadata
2. **Env Config**: Environment variables, API keys, service URLs
3. **Feature Flags**: Feature toggles, A/B test configurations
4. **Theme Config**: Color schemes, typography, spacing
5. **Service Config**: Third-party service configurations

### Example Structure

```typescript
// configs/app.config.ts
export const appConfig = {
  name: 'Layouts Plate',
  version: '1.0.0',
  description: 'A collection of beautiful layout components',
} as const;

// configs/env.config.ts
export const envConfig = {
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  apiUrl: process.env.NEXT_PUBLIC_API_URL,
} as const;

// configs/feature-flags.ts
export const featureFlags = {
  enableNewFeature: process.env.NEXT_PUBLIC_ENABLE_NEW_FEATURE === 'true',
  enableBeta: false,
} as const;
```

### Best Practices

- Use TypeScript interfaces/types for config structure
- Validate environment variables at build time
- Provide default values for optional configurations
- Group related configurations together
- Use `as const` for type inference
- Document configuration options with JSDoc
- Keep sensitive data out of client-side configs
- Export all configs through `index.ts`

### Integration

Import configs in your application:

```typescript
import { appConfig, envConfig, featureFlags } from '@/shared/configs';

// Usage
if (featureFlags.enableNewFeature) {
  // New feature code
}
```

