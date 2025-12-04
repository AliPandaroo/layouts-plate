# Libs Directory

This directory contains third-party library wrappers, adapters, and custom implementations of external libraries.

## Purpose

Create wrappers around third-party libraries, configure library instances, and provide consistent interfaces for external dependencies.

## Structure

```
libs/
├── api-client.ts          # API client wrapper (axios, fetch)
├── analytics.ts            # Analytics library wrapper
├── storage.ts              # LocalStorage/SessionStorage wrapper
├── validation.ts           # Validation library setup
└── index.ts                # Re-export all libs
```

## Usage Guidelines

### Types of Libraries

1. **API Client**: HTTP client configuration (Axios, Fetch wrapper)
2. **Analytics**: Analytics service wrappers (Google Analytics, etc.)
3. **Storage**: LocalStorage/SessionStorage utilities
4. **Validation**: Form validation library setup (Zod, Yup)
5. **Date Utils**: Date library wrappers (date-fns, dayjs)

### Example Structure

```typescript
// libs/api-client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;

// libs/storage.ts
export const storage = {
  get: <T>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },
  set: <T>(key: string, value: T): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove: (key: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  },
};
```

### Best Practices

- Create consistent interfaces for library usage
- Handle errors and edge cases in wrappers
- Add TypeScript types for better type safety
- Configure libraries once and reuse instances
- Export configured instances, not raw libraries
- Keep library-specific logic isolated
- Document library configuration and usage
- Export all libs through `index.ts`

### Integration

Import and use libraries in your application:

```typescript
import apiClient from '@/shared/libs/api-client';
import { storage } from '@/shared/libs/storage';

// Usage
const data = await apiClient.get('/users');
storage.set('user', userData);
```

