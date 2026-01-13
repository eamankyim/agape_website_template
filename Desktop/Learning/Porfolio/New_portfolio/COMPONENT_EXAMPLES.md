# Component Usage Examples

This document provides practical examples of how to use all the portfolio components in your case studies and pages.

## Portfolio Components

### ImageGallery

Display a grid of images with optional captions:

```astro
---
import ImageGallery from '../components/portfolio/ImageGallery.astro';
---

<ImageGallery 
  images={[
    { 
      src: '/images/project-wireframes.jpg', 
      alt: 'Initial wireframes for the dashboard',
      caption: 'Early wireframe exploration'
    },
    { 
      src: '/images/project-mockups.jpg', 
      alt: 'High-fidelity mockups',
      caption: 'Final design mockups'
    }
  ]}
  columns={2}
/>
```

### ProcessStep

Show your design process steps:

```astro
---
import ProcessStep from '../components/portfolio/ProcessStep.astro';
---

<div class="process-grid">
  <ProcessStep 
    step={1}
    title="Research & Discovery"
    description="Conducted 15 user interviews and analyzed competitor products to understand user needs and market gaps."
    icon="🔍"
  />
  <ProcessStep 
    step={2}
    title="Ideation"
    description="Facilitated design workshops with stakeholders to generate and prioritize feature ideas."
    icon="💡"
  />
  <ProcessStep 
    step={3}
    title="Prototyping"
    description="Created interactive prototypes in Figma and tested with 10 users to validate design concepts."
    icon="🎨"
  />
  <ProcessStep 
    step={4}
    title="Development"
    description="Collaborated with engineering team to implement designs and ensure pixel-perfect execution."
    icon="⚡"
  />
</div>
```

### MetricCard

Highlight key metrics and achievements:

```astro
---
import MetricCard from '../components/portfolio/MetricCard.astro';
---

<div class="metrics-grid">
  <MetricCard 
    metric="40%"
    label="Reduction in Checkout Time"
    description="Users now complete purchases 40% faster"
    icon="⚡"
  />
  <MetricCard 
    metric="1,000+"
    label="Vehicles Tracked"
    description="Real-time tracking system"
    icon="🚗"
  />
  <MetricCard 
    metric="95%"
    label="User Satisfaction"
    description="Based on post-launch survey"
    icon="⭐"
  />
</div>
```

### QuoteBlock

Display testimonials or key quotes:

```astro
---
import QuoteBlock from '../components/portfolio/QuoteBlock.astro';
---

<QuoteBlock 
  quote="This redesign has completely transformed how our team works. The new interface is intuitive and saves us hours every week."
  author="Sarah Johnson"
  role="Product Manager, Company Name"
/>
```

### TechStack

Show technologies used in the project:

```astro
---
import TechStack from '../components/portfolio/TechStack.astro';
---

<TechStack 
  technologies={[
    'Vue.js',
    'TypeScript',
    'PostgreSQL',
    'Redis',
    'Docker',
    'AWS'
  ]}
  title="Technologies Used"
/>
```

### Timeline

Display project timeline or milestones:

```astro
---
import Timeline from '../components/portfolio/Timeline.astro';
---

<Timeline 
  items={[
    {
      date: '2023 Q1',
      title: 'Discovery & Research',
      description: 'Conducted user interviews, competitive analysis, and defined project scope.'
    },
    {
      date: '2023 Q2',
      title: 'Design & Prototyping',
      description: 'Created wireframes, high-fidelity designs, and interactive prototypes.'
    },
    {
      date: '2023 Q3',
      title: 'Development',
      description: 'Built MVP with core features and conducted internal testing.'
    },
    {
      date: '2023 Q4',
      title: 'Launch & Iteration',
      description: 'Launched to beta users, collected feedback, and iterated on design.'
    }
  ]}
  title="Project Timeline"
/>
```

### BeforeAfter

Show before and after comparisons:

```astro
---
import BeforeAfter from '../components/portfolio/BeforeAfter.astro';
---

<BeforeAfter 
  before={{
    image: '/images/old-dashboard.jpg',
    label: 'Before',
    description: 'Cluttered interface with poor information hierarchy'
  }}
  after={{
    image: '/images/new-dashboard.jpg',
    label: 'After',
    description: 'Clean, organized layout with clear visual hierarchy'
  }}
  title="Dashboard Redesign"
/>
```

## UI Components

### Button

```astro
---
import Button from '../components/ui/Button.astro';
---

<!-- Primary button -->
<Button href="/work" variant="primary" size="lg">
  View My Work
</Button>

<!-- Outline button -->
<Button href="/#contact" variant="outline" size="md">
  Get In Touch
</Button>

<!-- Secondary button -->
<Button href="/about" variant="secondary" size="sm">
  Learn More
</Button>
```

### ResumeDownload

```astro
---
import ResumeDownload from '../components/ui/ResumeDownload.astro';
---

<!-- As a button -->
<ResumeDownload resumeUrl="/resume.pdf" variant="button" />

<!-- As a link -->
<ResumeDownload resumeUrl="/resume.pdf" variant="link" />
```

### SocialShare

```astro
---
import SocialShare from '../components/ui/SocialShare.astro';
---

<SocialShare 
  url="https://ericamankyim.com/work/sabito"
  title="Sabito Marketplace - Case Study"
  description="A marketplace application built with microservices architecture"
/>
```

### ProjectFilter

Used on the work listing page to filter projects by tags:

```astro
---
import ProjectFilter from '../components/ui/ProjectFilter.astro';
---

<ProjectFilter currentTag={tagFromUrl} />
```

### Skeleton

Show loading states:

```astro
---
import Skeleton from '../components/ui/Skeleton.astro';
---

<!-- Text skeleton -->
<Skeleton variant="text" lines={3} width="80%" />

<!-- Title skeleton -->
<Skeleton variant="title" width="60%" />

<!-- Image skeleton -->
<Skeleton variant="image" />

<!-- Card skeleton -->
<Skeleton variant="card" />
```

## Complete Case Study Example

Here's a complete example of how to structure a case study using these components:

```astro
---
// In your MDX case study file
import ImageGallery from '../../components/portfolio/ImageGallery.astro';
import ProcessStep from '../../components/portfolio/ProcessStep.astro';
import MetricCard from '../../components/portfolio/MetricCard.astro';
import TechStack from '../../components/portfolio/TechStack.astro';
import BeforeAfter from '../../components/portfolio/BeforeAfter.astro';
---

## The Challenge

[Your problem statement here]

## My Process

<div class="process-grid">
  <ProcessStep step={1} title="Research" description="..." />
  <ProcessStep step={2} title="Design" description="..." />
  <ProcessStep step={3} title="Build" description="..." />
  <ProcessStep step={4} title="Launch" description="..." />
</div>

## Key Features

[Describe features with images]

<ImageGallery 
  images={[
    { src: '/feature1.jpg', alt: 'Feature 1' },
    { src: '/feature2.jpg', alt: 'Feature 2' }
  ]}
  columns={2}
/>

## Results

<div class="metrics-grid">
  <MetricCard metric="40%" label="Improvement" />
  <MetricCard metric="1,000+" label="Users" />
</div>

## Before & After

<BeforeAfter 
  before={{ image: '/before.jpg', label: 'Before' }}
  after={{ image: '/after.jpg', label: 'After' }}
/>

## Technologies

<TechStack technologies={['Vue.js', 'PostgreSQL', 'Redis']} />
```

## Styling Tips

### Grid Layouts

For process steps and metrics, use CSS Grid:

```css
.process-grid,
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-6);
  margin: var(--space-8) 0;
}
```

### Spacing

Use design tokens for consistent spacing:

```css
.section {
  margin: var(--space-12) 0; /* 96px */
  padding: var(--space-6);    /* 48px */
}
```

### Responsive Design

Components are mobile-first. Use media queries for larger screens:

```css
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

## Best Practices

1. **Use components consistently** - Maintain visual consistency across case studies
2. **Optimize images** - All images should be WebP/AVIF and properly sized
3. **Add alt text** - Every image needs descriptive alt text
4. **Test responsiveness** - Check components on mobile, tablet, and desktop
5. **Keep content focused** - Use components to enhance, not overwhelm
6. **Accessibility first** - All components include proper ARIA labels and keyboard navigation


