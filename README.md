# Layouts Plate

A modern, production-ready Next.js application template featuring a collection of beautiful and responsive layout components built with Atomic Design principles.

## 🚀 Features

- **Next.js 15** with App Router
- **React 19** with TypeScript
- **Tailwind CSS v4** with CSS-based configuration
- **Atomic Design** component architecture
- **Type-safe** development with TypeScript
- **Code Quality** tools (ESLint, Prettier)
- **Path Aliases** for clean imports
- **Organized Structure** following best practices

## 📋 Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd layouts-plate
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run typecheck` - Run TypeScript type checking
- `npm run clean` - Remove node_modules and .next

## 📁 Project Structure

```
layouts-plate/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── demo/               # Demo page
│   │
│   ├── features/               # Feature-based modules
│   │   ├── alignify/
│   │   ├── formic/
│   │   ├── overlay/
│   │   └── skins/
│   │
│   ├── screens/                # Screen components
│   │   ├── Home.tsx
│   │   └── Demo.tsx
│   │
│   └── shared/                 # Shared resources
│       ├── assets/             # Static assets
│       ├── components/        # Reusable components (Atomic Design)
│       │   ├── atoms/         # Basic building blocks
│       │   ├── molecules/     # Simple component groups
│       │   ├── organisms/     # Complex UI sections
│       │   ├── templates/     # Page-level layouts
│       │   ├── layouts/       # Layout components
│       │   └── kits/          # Component collections
│       ├── configs/           # Configuration files
│       ├── constants/         # Application constants
│       ├── hooks/             # Custom React hooks
│       ├── libs/              # Third-party library wrappers
│       ├── locales/           # Internationalization
│       ├── providers/         # React Context providers
│       ├── stores/            # State management
│       ├── styles/            # Global styles
│       ├── types/             # TypeScript types
│       └── utils/             # Utility functions
│
├── public/                     # Static files
├── .vscode/                    # VS Code settings
└── Configuration files
```

## 🎨 Component Architecture

This project follows **Atomic Design** methodology:

- **Atoms**: Basic building blocks (Button, Input, Label)
- **Molecules**: Simple combinations (FormField, SearchBar)
- **Organisms**: Complex sections (Header, Footer, CardList)
- **Templates**: Page-level layouts
- **Layouts**: Structural components (Container, Grid)
- **Kits**: Component collections (FormKit, DataDisplayKit)

Each component folder contains a `dir.md` file with detailed guidelines.

## 🔧 Path Aliases

The project uses TypeScript path aliases for clean imports:

```typescript
// App & Features
import { Component } from '@/app/...'
import { Feature } from '@/features/...'

// Shared Resources
import { Button } from '@/components/atoms'
import { useHook } from '@/hooks'
import { type User } from '@/types'
import { cn } from '@/utils'

// Or use specific aliases
import { Component } from '@components/atoms'
import { useHook } from '@hooks'
```

## 🎯 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Code Quality**:
  - [ESLint](https://eslint.org/)
  - [Prettier](https://prettier.io/)
  - [TypeScript ESLint](https://typescript-eslint.io/)

## 📝 Code Style

- **Formatter**: Prettier with import sorting and Tailwind class ordering
- **Linter**: ESLint with Next.js and React rules
- **Type Safety**: Strict TypeScript configuration

Run `npm run format` before committing to ensure consistent code style.

## 🎨 Styling

The project uses **Tailwind CSS v4** with CSS-based theme configuration:

- CSS custom properties in `src/shared/styles/variables.css`
- Tailwind v4 syntax: `text-(--color-primary)` for CSS variables
- Global styles in `src/shared/styles/globals.css`

## 📚 Documentation

Each folder in `src/shared/` contains a `dir.md` file with:
- Purpose and usage guidelines
- Structure examples
- Best practices
- Integration examples

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm i -g vercel
vercel
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` and `npm run typecheck`
4. Format code with `npm run format`
5. Submit a pull request

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

Built with modern web technologies and best practices for scalable, maintainable applications.

