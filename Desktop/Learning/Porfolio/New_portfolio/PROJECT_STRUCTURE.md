# Portfolio Project Structure

## Complete File Tree

```
New_portfolio/
├── .cursorrules              # Cursor AI rules for the project
├── .gitignore
├── README.md
├── SETUP.md                  # Setup instructions
├── PROJECT_STRUCTURE.md      # This file
├── package.json
├── astro.config.mjs
├── tsconfig.json
├── tailwind.config.mjs
│
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/               # Project images go here
│       └── .gitkeep
│
└── src/
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.astro      # Main layout with SEO
    │   │   ├── Header.astro      # Navigation header
    │   │   ├── Footer.astro      # Footer with contact info
    │   │   └── SkipLink.astro    # Accessibility skip link
    │   │
    │   ├── ui/
    │   │   ├── Button.astro          # Reusable button component
    │   │   ├── ProjectCard.astro     # Project card for listings
    │   │   ├── Skeleton.astro        # Loading skeleton screens
    │   │   ├── OptimizedImage.astro   # Image optimization wrapper
    │   │   └── ContactForm.astro     # Contact form component
    │   │
    │   └── portfolio/
    │       ├── ImageGallery.astro    # Image gallery component
    │       ├── ProcessStep.astro     # Process step display
    │       ├── MetricCard.astro      # Metric/KPI display
    │       ├── QuoteBlock.astro      # Testimonial/quote block
    │       ├── TechStack.astro       # Technology badges
    │       ├── Timeline.astro        # Timeline component
    │       └── BeforeAfter.astro     # Before/after comparison
    │
    ├── content/
    │   ├── config.ts                 # Content collections schema
    │   └── projects/
    │       ├── mvi-tracking.md       # MVI Tracking case study
    │       ├── sabito.md             # Sabito case study
    │       └── unext-global.md       # Unext Global case study
    │
    ├── pages/
    │   ├── index.astro               # Homepage
    │   ├── 404.astro                 # 404 error page
    │   ├── sitemap.xml.ts            # Dynamic sitemap
    │   └── work/
    │       ├── index.astro           # All projects listing
    │       └── [...slug].astro       # Dynamic case study pages
    │
    ├── styles/
    │   ├── tokens.css                # Design tokens (colors, spacing, etc.)
    │   ├── global.css                # Global styles and reset
    │   └── animations.css            # Animation utilities
    │
    └── utils/
        └── scrollAnimation.ts        # Scroll animation utility
```

## Component Usage Guide

### Layout Components

**Layout.astro**
- Main wrapper for all pages
- Handles SEO meta tags, Open Graph, Twitter Cards
- Includes ViewTransitions for smooth page changes

**Header.astro**
- Sticky navigation
- Responsive menu
- Active state highlighting

**Footer.astro**
- Contact information
- Social links
- Availability status

### UI Components

**Button.astro**
```astro
<Button href="/work" variant="primary" size="lg">View Work</Button>
```
- Variants: `primary`, `secondary`, `outline`
- Sizes: `sm`, `md`, `lg`

**ProjectCard.astro**
- Automatically displays project data from content collections
- Shows thumbnail, title, summary, tags, and impact metrics

**Skeleton.astro**
- Loading states for async content
- Variants: `text`, `title`, `image`, `card`

**ContactForm.astro**
- Accessible contact form
- Requires backend endpoint for submission (currently uses mailto:)

### Portfolio Components

**ImageGallery.astro**
```astro
<ImageGallery 
  images={[
    { src: '/image.jpg', alt: 'Description', caption: 'Optional caption' }
  ]}
  columns={2}
/>
```

**ProcessStep.astro**
```astro
<ProcessStep 
  step={1}
  title="Research"
  description="User interviews and analysis"
  icon="🔍"
/>
```

**MetricCard.astro**
```astro
<MetricCard 
  metric="1,000+"
  label="Vehicles Tracked"
  description="Real-time tracking system"
/>
```

**TechStack.astro**
```astro
<TechStack 
  technologies={['Vue.js', 'PostgreSQL', 'Redis']}
  title="Technologies Used"
/>
```

**Timeline.astro**
```astro
<Timeline 
  items={[
    { date: '2023 Q1', title: 'Discovery', description: '...' }
  ]}
/>
```

**BeforeAfter.astro**
```astro
<BeforeAfter 
  before={{ image: '/before.jpg', label: 'Before', description: '...' }}
  after={{ image: '/after.jpg', label: 'After', description: '...' }}
/>
```

## Content Collections

Projects are stored as MDX files in `src/content/projects/`. Each project must include:

```typescript
{
  title: string;
  role: string;
  company: string;
  year: number;
  tags: string[];
  featured: boolean;
  thumbnail: string;
  summary: string;
  website?: string;
  impact?: {
    metric?: string;
    description?: string;
  };
  heroImage?: string;
}
```

## Styling System

### Design Tokens
All design values are defined in `src/styles/tokens.css`:
- Typography scale
- Spacing system (8px base unit)
- Color palette (with dark mode)
- Shadows and borders
- Transitions

### Animations
Animation utilities in `src/styles/animations.css`:
- `.animate-fade-in`
- `.animate-slide-up`
- `.animate-stagger` (for lists)
- `.fade-in-on-scroll` (with Intersection Observer)

### CSS Architecture
- Scoped styles in Astro components
- Global styles in `global.css`
- Design tokens for consistency
- Mobile-first responsive design

## Pages

### Homepage (`index.astro`)
- Hero section
- Featured work grid
- About section with skills
- Contact section

### Work Listing (`work/index.astro`)
- All projects in a grid
- Sorted by year (newest first)

### Case Study Pages (`work/[...slug].astro`)
- Dynamic routing based on project slug
- Full case study content from MDX
- Navigation back to work

### 404 Page
- Custom error page
- Links back to homepage

## Utilities

### scrollAnimation.ts
Initializes Intersection Observer for scroll-triggered animations. Elements with `.fade-in-on-scroll` class will animate when they enter the viewport.

## Next Steps

1. Add project images to `public/images/`
2. Customize design tokens in `tokens.css`
3. Update personal information in components
4. Add more case studies following the MDX format
5. Test all pages and links
6. Deploy to Netlify/Vercel/Cloudflare Pages


