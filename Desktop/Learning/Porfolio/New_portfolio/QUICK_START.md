# Quick Start Guide

Get your portfolio up and running in minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Add Your Images

Place project images in `public/images/`:

- `mvi-tracking-thumbnail.jpg` (1200x675px recommended)
- `mvi-tracking-hero.jpg` (2400x1350px recommended)
- `sabito-thumbnail.jpg`
- `sabito-hero.jpg`
- `unext-global-thumbnail.jpg`
- `unext-global-hero.jpg`
- `og-image.jpg` (1200x630px for social sharing)
- `resume.pdf` (your resume file)

## 3. Update Personal Information

### Homepage (`src/pages/index.astro`)
- Update hero section text
- Modify about section with your story
- Update contact information

### Footer (`src/components/layout/Footer.astro`)
- Update contact links
- Modify availability status

### Site URL (`astro.config.mjs`)
```javascript
site: 'https://yourdomain.com', // Update this
```

## 4. Customize Design (Optional)

Edit `src/styles/tokens.css` to customize:
- Colors (light and dark mode)
- Typography scale
- Spacing system
- Border radius values

## 5. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:4321` to see your portfolio!

## 6. Build for Production

```bash
npm run build
npm run preview
```

## 7. Deploy

See `DEPLOYMENT.md` for detailed deployment instructions.

**Quick Deploy Options:**

### Netlify
1. Push to GitHub
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### Vercel
```bash
npm i -g vercel
vercel
```

## What's Included

✅ **3 Complete Case Studies**
- MVI Tracking Software
- Sabito Marketplace  
- Unext Global

✅ **15+ Reusable Components**
- Layout components (Header, Footer, Layout)
- UI components (Button, ProjectCard, etc.)
- Portfolio components (ImageGallery, ProcessStep, etc.)

✅ **Full Feature Set**
- Responsive design (mobile-first)
- Dark mode support
- SEO optimization
- Accessibility (WCAG 2.1 AA)
- Social sharing
- Project filtering
- Resume download
- 404 page
- Sitemap generation

✅ **Documentation**
- `SETUP.md` - Detailed setup guide
- `PROJECT_STRUCTURE.md` - File structure
- `COMPONENT_EXAMPLES.md` - Component usage
- `DEPLOYMENT.md` - Deployment guide

## Next Steps

1. **Add More Projects**
   - Create new `.md` files in `src/content/projects/`
   - Follow the schema in `src/content/config.ts`
   - See existing projects for examples

2. **Customize Content**
   - Update case study content in MDX files
   - Add more images
   - Refine your story

3. **Enhance Design**
   - Adjust colors in `tokens.css`
   - Modify component styles
   - Add custom animations

4. **Test Everything**
   - Test all links
   - Check mobile responsiveness
   - Run Lighthouse audit
   - Test accessibility

5. **Deploy & Share**
   - Deploy to your preferred platform
   - Share with potential employers/clients
   - Monitor analytics

## Need Help?

- Check `COMPONENT_EXAMPLES.md` for component usage
- Review `PROJECT_STRUCTURE.md` for file organization
- See `DEPLOYMENT.md` for deployment issues
- All components follow the patterns in `.cursorrules`

## Common Tasks

### Add a New Project

1. Create `src/content/projects/your-project.md`
2. Add frontmatter following the schema
3. Write your case study content
4. Add images to `public/images/`
5. Project appears automatically!

### Update Colors

Edit `src/styles/tokens.css`:
```css
--color-accent: #your-color;
--color-accent-hover: #your-hover-color;
```

### Add Social Links

Edit `src/components/layout/Footer.astro`:
```astro
<a href="your-link" target="_blank" rel="noopener noreferrer">
  Your Platform
</a>
```

### Change Typography

Edit `src/styles/tokens.css`:
```css
--font-size-base: 1rem; /* Adjust as needed */
```

## Performance Tips

1. **Optimize Images**
   - Use WebP format
   - Max width: 2400px for heroes
   - Quality: 85% for JPEG

2. **Lazy Load Images**
   - Already implemented with `loading="lazy"`
   - Below-fold images load on scroll

3. **Minimize JavaScript**
   - Astro ships minimal JS
   - Only interactive components need JS

## Ready to Launch! 🚀

Your portfolio is production-ready. Just add your images, customize the content, and deploy!


