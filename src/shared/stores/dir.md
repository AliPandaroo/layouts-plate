# Stores Directory

This directory contains global state management stores, Zustand stores, Redux slices, or other state management solutions.

## Purpose

Store global application state, state management logic, and state-related utilities for managing complex application data.

## Structure

```
stores/
├── use-auth-store.ts      # Authentication state store
├── use-ui-store.ts        # UI state store (modals, sidebar, etc.)
├── use-theme-store.ts      # Theme state store
├── store-utils.ts          # Store helper utilities
└── index.ts                # Re-export all stores
```

## Usage Guidelines

### Types of Stores

1. **Auth Store**: User authentication, session, user data
2. **UI Store**: UI state (modals, sidebars, notifications)
3. **Theme Store**: Theme preferences, dark mode
4. **Data Store**: Application data, cached data
5. **Settings Store**: User preferences, app settings

### Example Structure (Zustand)

```typescript
// stores/use-auth-store.ts
'use client';

import { create } from 'zustand';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

// stores/use-ui-store.ts
'use client';

import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}));
```

### Best Practices

- Mark stores as `'use client'` in Next.js App Router
- Use TypeScript interfaces for store state
- Keep stores focused and single-purpose
- Use descriptive store names (e.g., `useAuthStore`, not `useStore`)
- Export stores through `index.ts` for easy imports
- Consider persistence for important state (localStorage, etc.)
- Keep business logic separate from UI state
- Use selectors for derived state

### Integration

Use stores in your components:

```typescript
'use client';

import { useAuthStore } from '@/shared/stores';

export function UserProfile() {
  const { user, logout } = useAuthStore();
  
  return (
    <div>
      <p>{user?.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

