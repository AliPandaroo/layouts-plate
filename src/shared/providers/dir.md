# Providers Directory

This directory contains React Context providers and wrapper components for global state management and application-wide functionality.

## Purpose

Store React Context providers, provider components, and higher-order components that wrap your application to provide shared state, themes, authentication, and other global functionality.

## Structure

```
providers/
├── theme-provider.tsx    # Theme context provider
├── auth-provider.tsx     # Authentication provider
├── query-provider.tsx    # React Query provider
├── app-provider.tsx      # Main app provider (combines all)
└── index.ts              # Re-export all providers
```

## Usage Guidelines

### Types of Providers

1. **Theme Provider**: Theme context, dark mode, styling
2. **Auth Provider**: Authentication state, user session
3. **Query Provider**: React Query/TanStack Query setup
4. **Toast Provider**: Notification/toast system
5. **Modal Provider**: Global modal/dialog management

### Example Structure

```typescript
// providers/theme-provider.tsx
'use client';

import { createContext, useContext, useState } from 'react';

type Theme = 'light' | 'dark';

const ThemeContext = createContext<Theme>('light');

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

// providers/app-provider.tsx
'use client';

import { ThemeProvider } from './theme-provider';

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
    </ThemeProvider>
  );
}
```

### Best Practices

- Mark providers as `'use client'` in Next.js App Router
- Create custom hooks for consuming context (e.g., `useTheme()`)
- Combine multiple providers in an `AppProvider` for cleaner code
- Handle loading and error states in providers
- Keep provider logic focused and single-purpose
- Export providers through `index.ts` for easy imports
- Use TypeScript for type safety in context values

### Integration

Wrap your app with providers in `app/layout.tsx`:

```typescript
import { AppProvider } from '@/shared/providers';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
```

