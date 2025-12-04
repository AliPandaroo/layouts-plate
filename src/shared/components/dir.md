# Components Directory

This directory contains reusable UI components organized using the Atomic Design methodology. Components are structured from smallest (atoms) to largest (kits) building blocks.

## Purpose

Store reusable React components following Atomic Design principles, making it easy to build complex UIs from simple, composable building blocks.

## Structure

```
components/
├── atoms/              # Basic building blocks (Button, Input, Label)
├── molecules/          # Simple component groups (FormField, SearchBar)
├── organisms/          # Complex UI sections (Header, Footer, CardList)
├── templates/          # Page-level layouts (HomeTemplate, DashboardTemplate)
├── layouts/            # Layout components (Container, Grid, Stack)
├── kits/               # Component collections (FormKit, DataDisplayKit)
├── index.ts            # Re-export all components
└── dir.md              # This file
```

## Atomic Design Hierarchy

### 1. Atoms (`atoms/`)
**Smallest, indivisible components** - Basic HTML elements with styling.

**Examples:**
- Button, Input, Label, Icon, Badge, Avatar, Spinner

**Characteristics:**
- Single responsibility
- No business logic
- Highly reusable
- Can't be broken down further

**Example Structure:**
```
atoms/
├── Button/
│   ├── Button.tsx
│   ├── Button.test.tsx
│   └── index.ts
└── Input/
    ├── Input.tsx
    └── index.ts
```

### 2. Molecules (`molecules/`)
**Simple combinations of atoms** - Small, functional UI groups.

**Examples:**
- FormField (Label + Input + Error), SearchBar (Input + Button), Card (Image + Title + Description)

**Characteristics:**
- Composed of 2-5 atoms
- Single, focused functionality
- Reusable across different contexts

**Example Structure:**
```
molecules/
├── FormField/
│   ├── FormField.tsx
│   └── index.ts
└── SearchBar/
    ├── SearchBar.tsx
    └── index.ts
```

### 3. Organisms (`organisms/`)
**Complex UI sections** - Distinct sections of an interface.

**Examples:**
- Header (Logo + Navigation + UserMenu), Footer, ProductCard, DataTable, CommentSection

**Characteristics:**
- Composed of molecules and/or atoms
- Form distinct sections of the UI
- May contain business logic
- Context-specific but still reusable

**Example Structure:**
```
organisms/
├── Header/
│   ├── Header.tsx
│   └── index.ts
└── ProductCard/
    ├── ProductCard.tsx
    └── index.ts
```

### 4. Templates (`templates/`)
**Page-level layouts** - Wireframes showing page structure.

**Examples:**
- HomeTemplate, DashboardTemplate, AuthTemplate, BlogTemplate

**Characteristics:**
- Define page structure and layout
- Placeholder for content
- Show content relationships
- No real content, just structure

**Example Structure:**
```
templates/
├── HomeTemplate/
│   ├── HomeTemplate.tsx
│   └── index.ts
└── DashboardTemplate/
    ├── DashboardTemplate.tsx
    └── index.ts
```

### 5. Layouts (`layouts/`)
**Layout components** - Structural components for organizing content.

**Examples:**
- Container, Grid, Stack, SidebarLayout, TwoColumnLayout

**Characteristics:**
- Focus on layout and spacing
- No business logic
- Highly reusable
- Handle responsive behavior

**Example Structure:**
```
layouts/
├── Container/
│   ├── Container.tsx
│   └── index.ts
└── Grid/
    ├── Grid.tsx
    └── index.ts
```

### 6. Kits (`kits/`)
**Component collections** - Pre-built component sets for specific use cases.

**Examples:**
- FormKit (all form components), DataDisplayKit (Table, List, Card), NavigationKit

**Characteristics:**
- Collections of related components
- Pre-configured for specific use cases
- May include utilities and hooks
- Complete solutions for common patterns

**Example Structure:**
```
kits/
├── FormKit/
│   ├── FormField.tsx
│   ├── FormButton.tsx
│   ├── FormContainer.tsx
│   ├── useForm.ts
│   └── index.ts
└── DataDisplayKit/
    ├── Table.tsx
    ├── List.tsx
    ├── Card.tsx
    └── index.ts
```

## Component Structure

Each component should follow this structure:

```
ComponentName/
├── ComponentName.tsx    # Main component file
├── ComponentName.test.tsx  # Tests (optional)
├── ComponentName.stories.tsx # Storybook stories (optional)
├── types.ts             # Component-specific types (optional)
└── index.ts             # Export component and types
```

## Usage Guidelines

### Creating New Components

1. **Determine the level**: Is it an atom, molecule, organism, template, layout, or kit?
2. **Create the folder**: Use PascalCase for folder name
3. **Create component file**: Use TypeScript, proper typing
4. **Export from index.ts**: Export component and types
5. **Re-export from main index.ts**: Add to `components/index.ts`

### Best Practices

- **Use TypeScript**: All components should be typed
- **Use `cn()` utility**: For conditional class names from `@/shared/utils`
- **Forward refs**: When needed for DOM access
- **Composition over configuration**: Make components composable
- **Single responsibility**: Each component should do one thing well
- **Accessibility**: Include ARIA attributes, keyboard navigation
- **Documentation**: Use JSDoc for complex props
- **Export types**: Export prop types for consumers

### Example Component

```typescript
// atoms/Button/Button.tsx
import { forwardRef } from 'react';
import { cn } from '@/shared/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'rounded-lg font-medium transition-colors',
          variant === 'primary' && 'bg-primary-600 text-white hover:bg-primary-700',
          variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300',
          variant === 'outline' && 'border border-gray-300 bg-transparent hover:bg-gray-50',
          size === 'sm' && 'px-3 py-1.5 text-sm',
          size === 'md' && 'px-4 py-2',
          size === 'lg' && 'px-6 py-3 text-lg',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

// atoms/Button/index.ts
export { Button } from './Button';
export type { ButtonProps } from './Button';
```

### Importing Components

```typescript
// Import from specific level
import { Button } from '@/shared/components/atoms';
import { FormField } from '@/shared/components/molecules';
import { Header } from '@/shared/components/organisms';

// Or import from main index (if re-exported)
import { Button, FormField, Header } from '@/shared/components';
```

### Component Composition Example

```typescript
// molecules/FormField/FormField.tsx
import { Label } from '@/shared/components/atoms';
import { Input } from '@/shared/components/atoms';

export function FormField({ label, error, ...inputProps }) {
  return (
    <div>
      <Label htmlFor={inputProps.id}>{label}</Label>
      <Input {...inputProps} aria-invalid={!!error} />
      {error && <span className="text-red-500">{error}</span>}
    </div>
  );
}
```

## Decision Tree

**Is it a basic HTML element with styling?** → `atoms/`
**Is it 2-5 atoms working together?** → `molecules/`
**Is it a distinct UI section?** → `organisms/`
**Is it a page structure/wireframe?** → `templates/`
**Is it for layout/spacing?** → `layouts/`
**Is it a collection of related components?** → `kits/`
