# Portfolio Setup Guide

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Project Images**
   
   Place your project images in the `public/images/` directory:
   - `mvi-tracking-thumbnail.jpg` (recommended: 1200x675px)
   - `mvi-tracking-hero.jpg` (recommended: 2400x1350px)
   - `sabito-thumbnail.jpg`
   - `sabito-hero.jpg`
   - `unext-global-thumbnail.jpg`
   - `unext-global-hero.jpg`
   - `og-image.jpg` (recommended: 1200x630px for social sharing)

3. **Update Site URL**
   
   Edit `astro.config.mjs` and update the `site` property with your actual domain:
   ```javascript
   site: 'https://yourdomain.com',
   ```

4. **Customize Personal Information**
   
   Update the following files with your information:
   - `src/pages/index.astro` - Hero section, about section, contact info
   - `src/components/layout/Footer.astro` - Footer contact information
   - `src/components/layout/Header.astro` - Navigation (if needed)

## Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Adding New Projects

1. Create a new `.md` file in `src/content/projects/`
2. Follow the schema defined in `src/content/config.ts`
3. Set `featured: true` to show on homepage
4. Add images to `public/images/`
5. The project will automatically appear in the work section

## Customization

### Design Tokens
Edit `src/styles/tokens.css` to customize:
- Colors
- Typography scale
- Spacing system
- Shadows and borders

### Components
All reusable components are in:
- `src/components/ui/` - UI components (Button, ProjectCard, etc.)
- `src/components/layout/` - Layout components (Header, Footer, Layout)
- `src/components/portfolio/` - Portfolio-specific components (add as needed)

## Deployment

### Recommended Platforms
- **Netlify**: Excellent Astro support, automatic deployments
- **Vercel**: Great performance, easy setup
- **Cloudflare Pages**: Fast global CDN

### Pre-deployment Checklist
- [ ] All images optimized and added
- [ ] Site URL updated in `astro.config.mjs`
- [ ] Personal information updated
- [ ] Test all links
- [ ] Run `npm run build` successfully
- [ ] Test with `npm run preview`
- [ ] Check Lighthouse scores
- [ ] Test accessibility with axe DevTools

## Performance Optimization

The portfolio is built with performance in mind:
- Images should be optimized (WebP/AVIF format recommended)
- Max image width: 2400px for hero images
- Use `loading="lazy"` for below-fold images (already implemented)
- All CSS is scoped and optimized

## Next Steps

1. Add your project images
2. Customize colors and typography in `tokens.css`
3. Add more case studies following the existing format
4. Update the about section with your story
5. Test thoroughly before deploying


