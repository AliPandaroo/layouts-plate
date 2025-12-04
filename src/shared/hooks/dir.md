# Hooks Directory

This directory contains custom React hooks that encapsulate reusable logic and state management.

## Purpose

Store custom React hooks that provide reusable functionality, state management, and side effects that can be shared across components.

## Structure

```
hooks/
├── use-local-storage.ts      # LocalStorage hook
├── use-debounce.ts            # Debounce hook
├── use-media-query.ts         # Media query hook
├── use-click-outside.ts       # Click outside detection hook
└── index.ts                   # Re-export all hooks
```

## Usage Guidelines

### Types of Hooks

1. **State Hooks**: Custom state management (useLocalStorage, useToggle)
2. **Effect Hooks**: Side effects (useDebounce, useThrottle)
3. **UI Hooks**: UI-related logic (useMediaQuery, useClickOutside)
4. **Data Hooks**: Data fetching and caching
5. **Utility Hooks**: General purpose utilities

### Example Structure

```typescript
// hooks/use-local-storage.ts
'use client';

import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
}

// hooks/use-media-query.ts
'use client';

import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}
```

### Best Practices

- Mark hooks as `'use client'` in Next.js App Router if they use browser APIs
- Use TypeScript for type safety
- Follow React hooks naming convention (start with `use`)
- Keep hooks focused and single-purpose
- Handle edge cases (SSR, undefined values, etc.)
- Document hook parameters and return values
- Export all hooks through `index.ts`
- Consider memoization for expensive operations
- Return consistent data structures (tuples, objects)

### Integration

Import and use hooks in your components:

```typescript
'use client';

import { useLocalStorage, useMediaQuery } from '@/shared/hooks';

export function MyComponent() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return <div>...</div>;
}
```

