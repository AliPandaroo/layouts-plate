# Types Directory

This directory contains TypeScript type definitions, interfaces, and type utilities shared across the application.

## Purpose

Centralize TypeScript type definitions, interfaces, enums, and type utilities to ensure type safety and consistency throughout the application.

## Structure

```
types/
├── api.ts              # API response types, request types
├── user.ts             # User-related types
├── common.ts           # Common types, utility types
├── index.ts            # Re-export all types
└── index.d.ts          # Global type declarations (optional)
```

## Usage Guidelines

### Types of Type Definitions

1. **API Types**: Request/response types, API error types
2. **Domain Types**: Business logic types (User, Product, Order)
3. **Common Types**: Utility types, generic types
4. **Component Types**: Props types, component-specific types
5. **Config Types**: Configuration object types

### Example Structure

```typescript
// types/user.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export type UserRole = 'admin' | 'user' | 'guest';

export interface UserProfile extends User {
  avatar?: string;
  bio?: string;
}

// types/api.ts
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// types/common.ts
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type ID = string | number;
```

### Best Practices

- Use descriptive type and interface names
- Group related types in the same file
- Use `type` for unions, intersections, and computed types
- Use `interface` for object shapes (can be extended)
- Export types through `index.ts` for easy imports
- Document complex types with JSDoc comments
- Use generic types for reusable type patterns
- Avoid `any` - use `unknown` or proper types instead
- Create utility types for common patterns

### Integration

Import and use types throughout your application:

```typescript
import type { User, UserRole, ApiResponse } from '@/shared/types';

// Usage
const user: User = {
  id: '1',
  name: 'John',
  email: 'john@example.com',
  role: 'user',
  createdAt: new Date().toISOString(),
};

async function fetchUser(): Promise<ApiResponse<User>> {
  // ...
}
```

