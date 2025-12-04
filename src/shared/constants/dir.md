# Constants Directory

This directory contains application-wide constants, configuration values, and static data that don't change during runtime.

## Purpose

Centralize all constant values, magic numbers, configuration strings, and static data to improve maintainability and avoid duplication.

## Structure

```
constants/
├── api.ts          # API endpoints, base URLs
├── routes.ts       # Route paths and navigation constants
├── config.ts       # App configuration constants
├── messages.ts     # Error messages, success messages
├── limits.ts       # Validation limits, pagination sizes
└── index.ts        # Re-export all constants
```

## Usage Guidelines

### Types of Constants

1. **API Constants**: Endpoints, base URLs, API versions
2. **Route Constants**: Path names, route definitions
3. **Config Constants**: Feature flags, environment-specific values
4. **Message Constants**: User-facing messages, error codes
5. **Limit Constants**: Validation rules, pagination sizes, timeouts

### Example Structure

```typescript
// constants/api.ts
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.example.com';
export const API_ENDPOINTS = {
  USERS: '/users',
  POSTS: '/posts',
} as const;

// constants/routes.ts
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

// constants/index.ts
export * from './api';
export * from './routes';
```

### Best Practices

- Use `as const` for type safety and immutability
- Group related constants in separate files
- Use descriptive, UPPER_SNAKE_CASE names
- Document complex constants with JSDoc comments
- Avoid magic numbers/strings - always use constants
- Keep environment-specific values in constants, not hardcoded
- Export all constants through `index.ts` for easy imports

### Integration

Import constants in your components:

```typescript
import { ROUTES, API_ENDPOINTS } from '@/shared/constants';

// Usage
<Link href={ROUTES.ABOUT}>About</Link>
fetch(`${API_BASE_URL}${API_ENDPOINTS.USERS}`)
```

