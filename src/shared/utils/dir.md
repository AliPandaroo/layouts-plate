# Utils Directory

This directory contains utility functions, helper functions, and pure functions that provide reusable functionality.

## Purpose

Store pure utility functions, helper functions, formatters, validators, and other reusable logic that doesn't depend on React or component state.

## Structure

```
utils/
├── cn.ts                # Class name utility (clsx + tailwind-merge)
├── format.ts            # Formatting utilities (dates, numbers, currency)
├── validate.ts          # Validation functions
├── string.ts            # String manipulation utilities
├── array.ts             # Array manipulation utilities
└── index.ts             # Re-export all utilities
```

## Usage Guidelines

### Types of Utilities

1. **Formatting**: Date, number, currency formatters
2. **Validation**: Input validation, email validation, etc.
3. **String Utils**: String manipulation, truncation, slugification
4. **Array Utils**: Array operations, filtering, sorting
5. **Object Utils**: Object manipulation, deep merge, pick/omit
6. **Class Utils**: Class name merging (cn function)

### Example Structure

```typescript
// utils/format.ts
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

// utils/validate.ts
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// utils/string.ts
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
```

### Best Practices

- Keep functions pure (no side effects)
- Use TypeScript for type safety
- Write small, focused functions
- Document function parameters and return values
- Export all utilities through `index.ts`
- Group related utilities in the same file
- Consider edge cases and error handling
- Use JSDoc for complex functions
- Avoid dependencies on React or component state
- Make functions reusable and generic when possible

### Integration

Import and use utilities:

```typescript
import { formatDate, formatCurrency, isValidEmail, truncate } from '@/shared/utils';
import { cn } from '@/shared/utils';

// Usage
const date = formatDate(new Date());
const price = formatCurrency(100);
const emailValid = isValidEmail('user@example.com');
const shortText = truncate('Long text...', 50);

// Class names
<div className={cn('base-class', condition && 'conditional-class')} />
```

