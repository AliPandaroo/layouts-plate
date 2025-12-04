# Assets Directory

This directory contains static assets such as images, icons, fonts, and other media files used throughout the application.

## Purpose

Centralize all static assets (images, SVGs, fonts, videos, etc.) for easy management and consistent usage across the application.

## Structure

```
assets/
├── images/
│   ├── logo.png
│   ├── hero.jpg
│   └── icons/
│       └── icon.svg
├── fonts/
│   ├── inter.woff2
│   └── inter-bold.woff2
├── icons/
│   ├── home.svg
│   └── user.svg
└── index.ts              # Re-export asset paths
```

## Usage Guidelines

### Types of Assets

1. **Images**: Photos, illustrations, graphics (PNG, JPG, WebP)
2. **Icons**: SVG icons, icon sets
3. **Fonts**: Custom font files (WOFF, WOFF2, TTF)
4. **Videos**: Video files (MP4, WebM)
5. **Other**: PDFs, documents, etc.

### Example Structure

```typescript
// assets/index.ts
export const images = {
  logo: '/assets/images/logo.png',
  hero: '/assets/images/hero.jpg',
} as const;

export const icons = {
  home: '/assets/icons/home.svg',
  user: '/assets/icons/user.svg',
} as const;
```

### Best Practices

- Organize assets by type (images, icons, fonts)
- Use descriptive file names (e.g., `user-avatar.png` not `img1.png`)
- Optimize images before adding (compress, use WebP when possible)
- Store frequently used assets in this shared directory
- Use Next.js Image component for images
- Export asset paths through `index.ts` for type safety
- Keep asset sizes reasonable (optimize large files)
- Use SVG for icons when possible (scalable, small file size)

### Integration

Import and use assets in your components:

```typescript
import Image from 'next/image';
import { images, icons } from '@/shared/assets';

// Usage
<Image src={images.logo} alt="Logo" width={100} height={100} />
<img src={icons.home} alt="Home" />
```

### Next.js Specific

For Next.js, you can also place assets in the `public/` folder and reference them:

```typescript
// public/assets/logo.png -> /assets/logo.png
<Image src="/assets/logo.png" alt="Logo" />
```

