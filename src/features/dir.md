# Features Directory

This directory contains feature-based modules that encapsulate complete business logic, components, hooks, utilities, and types for specific application features.

## Purpose

Organize code by feature/domain rather than by technical layer. Each feature is self-contained with all its related code (components, hooks, utils, types, etc.) in one place, making the codebase more maintainable and scalable.

## Structure

```text
features/
├── feature-name/
│   ├── components/        # Feature-specific components
│   ├── hooks/            # Feature-specific hooks
│   ├── utils/            # Feature-specific utilities
│   ├── types/            # Feature-specific types
│   ├── constants/        # Feature-specific constants
│   ├── services/         # API calls, data fetching
│   ├── stores/           # Feature-specific state (if needed)
│   ├── index.ts          # Public API of the feature
│   └── dir.md            # Feature documentation (optional)
├── index.ts              # Re-export all features
└── dir.md                # This file
```

## Usage Guidelines

### Feature Structure

Each feature should be self-contained and follow this structure:

```
feature-name/
├── components/           # UI components specific to this feature
│   ├── FeatureComponent.tsx
│   └── index.ts
├── hooks/                # Custom hooks for this feature
│   ├── useFeature.ts
│   └── index.ts
├── utils/                # Utility functions
│   ├── feature-helpers.ts
│   └── index.ts
├── types/                # TypeScript types
│   ├── feature.types.ts
│   └── index.ts
├── constants/            # Feature constants
│   └── index.ts
├── services/             # API services, data fetching
│   ├── feature-api.ts
│   └── index.ts
├── stores/               # State management (if needed)
│   ├── use-feature-store.ts
│   └── index.ts
└── index.ts              # Public API - export only what's needed
```

### Creating a New Feature

1. **Create feature folder**: Use kebab-case (e.g., `user-profile`, `product-catalog`)
2. **Set up structure**: Create subdirectories as needed (components, hooks, utils, etc.)
3. **Create index.ts**: Export only the public API of the feature
4. **Keep it self-contained**: Feature should not depend on other features directly
5. **Use shared resources**: Import from `@/shared` for common utilities/components

### Feature Index Pattern

Each feature should have an `index.ts` that exports its public API:

```typescript
// features/user-profile/index.ts
export { UserProfile } from './components/UserProfile';
export { UserProfileCard } from './components/UserProfileCard';
export { useUserProfile } from './hooks/useUserProfile';
export type { UserProfileData, UserProfileProps } from './types';
export { fetchUserProfile } from './services/user-profile-api';
```

### Best Practices

- **Self-contained**: Each feature should be independent and reusable
- **Public API**: Only export what other parts of the app need via `index.ts`
- **No cross-feature dependencies**: Features should not import from other features directly
- **Use shared resources**: Import common utilities/components from `@/shared`
- **Feature-specific code**: Keep feature-specific logic within the feature folder
- **Clear boundaries**: If code is used by multiple features, move it to `@/shared`
- **Documentation**: Add a `dir.md` in complex features explaining the feature structure

### Import Patterns

```typescript
// ✅ Good: Import from feature's public API
import { UserProfile, useUserProfile } from '@/features/user-profile';

// ✅ Good: Import shared resources
import { Button } from '@/components/atoms';
import { cn } from '@/utils';

// ❌ Bad: Direct import from feature internals
import { UserProfileCard } from '@/features/user-profile/components/UserProfileCard';

// ❌ Bad: Cross-feature dependency
import { something } from '@/features/other-feature';
```

### Feature Examples

#### Example: User Profile Feature

```
user-profile/
├── components/
│   ├── UserProfile.tsx
│   ├── UserProfileCard.tsx
│   ├── UserProfileEdit.tsx
│   └── index.ts
├── hooks/
│   ├── useUserProfile.ts
│   ├── useUpdateProfile.ts
│   └── index.ts
├── services/
│   ├── user-profile-api.ts
│   └── index.ts
├── types/
│   ├── user-profile.types.ts
│   └── index.ts
└── index.ts
```

#### Example: Product Catalog Feature

```
product-catalog/
├── components/
│   ├── ProductList.tsx
│   ├── ProductCard.tsx
│   ├── ProductFilters.tsx
│   └── index.ts
├── hooks/
│   ├── useProducts.ts
│   ├── useProductFilters.ts
│   └── index.ts
├── services/
│   ├── products-api.ts
│   └── index.ts
├── stores/
│   ├── use-product-store.ts
│   └── index.ts
├── types/
│   ├── product.types.ts
│   └── index.ts
└── index.ts
```

### When to Create a Feature

Create a new feature when:
- You have a distinct business domain/functionality
- The code is cohesive and related to one purpose
- It might be reused or extracted later
- It has multiple components, hooks, or utilities working together

### When NOT to Create a Feature

Don't create a feature for:
- Single reusable components (use `@/shared/components`)
- Utility functions used across the app (use `@/shared/utils`)
- Common hooks (use `@/shared/hooks`)
- Types used in multiple places (use `@/shared/types`)

### Integration with App Router

In Next.js App Router, features can be used in pages:

```typescript
// app/products/page.tsx
import { ProductList, useProducts } from '@/features/product-catalog';

export default function ProductsPage() {
  const { products, loading } = useProducts();
  
  return (
    <div>
      <ProductList products={products} />
    </div>
  );
}
```

