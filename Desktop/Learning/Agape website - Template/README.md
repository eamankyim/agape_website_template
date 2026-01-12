# Charity/NGO Website Template

A complete, modern, and fully-animated website template for charities and NGOs built with Astro, React, and Tailwind CSS.

## Features

✨ **Modern Tech Stack**
- Astro for fast static site generation
- React components with Framer Motion animations
- Tailwind CSS for styling
- TypeScript for type safety

🎨 **Design Features**
- Fully responsive design
- Smooth scroll-triggered animations
- Equal-height cards in grid layouts
- Professional color scheme (customizable)
- Beautiful hero sections with background images
- Staggered animations for lists and grids

📄 **Pages Included**
- Homepage with hero, stats, mission/vision, programs, success stories
- About Us page with story, values, team, and approach
- Programs page with detailed program information
- Donate page with donation form and impact information
- Get Involved page with volunteer opportunities and forms
- Contact page with contact form and information
- News & Updates page with featured story and news grid

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## Customization Guide

### 1. Brand Colors
Update colors in `tailwind.config.mjs`:
```javascript
theme: {
  extend: {
    colors: {
      'stroke': '#F4F4F4', // Your border color
      // Add your brand colors here
    },
  },
}
```

### 2. Organization Name
Search and replace "AGAPE LINK INTERNATIONAL" across all files:
- `src/components/Header.astro`
- `src/components/Footer.astro`
- All page files in `src/pages/`

### 3. Content
- Update all text content in `src/pages/*.astro` files
- Replace images URLs with your own images
- Update contact information in `src/pages/contact.astro`
- Customize statistics and numbers

### 4. Images
- Replace Unsplash image URLs with your own images
- Place custom images in the `public/` folder
- Update image paths in the page files

### 5. Logo/Branding
- Update the header logo/brand name in `src/components/Header.astro`
- Update footer branding in `src/components/Footer.astro`

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository to Vercel
3. Vercel will auto-detect Astro and deploy

Or use the included `vercel.json` configuration.

### Other Platforms
The `dist/` folder after running `npm run build` contains static files that can be deployed to:
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## Project Structure

```
├── public/          # Static assets (images, etc.)
├── src/
│   ├── components/  # Reusable components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── AnimatedSection.tsx
│   │   ├── FadeIn.tsx
│   │   ├── StaggerContainer.tsx
│   │   ├── StaggerItem.tsx
│   │   └── ScaleOnHover.tsx
│   └── pages/       # Page files
│       ├── index.astro
│       ├── about.astro
│       ├── contact.astro
│       ├── donate.astro
│       ├── get-involved.astro
│       ├── news.astro
│       └── programs.astro
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

## Animation Components

The template includes pre-built animation components:

- **AnimatedSection**: Fade/slide animations on scroll
- **FadeIn**: Simple fade-in animation
- **StaggerContainer**: Container for staggered animations
- **StaggerItem**: Individual items in staggered lists
- **ScaleOnHover**: Hover scale effect

Usage example:
```astro
---
import AnimatedSection from '../components/AnimatedSection';
---

<AnimatedSection client:load>
  <h1>This will animate on scroll</h1>
</AnimatedSection>
```

## License

This template is free to use for any purpose, commercial or personal.

## Support

For issues or questions, please check the documentation or open an issue in the repository.

---

Built with ❤️ using Astro, React, and Tailwind CSS
