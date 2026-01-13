# Deployment Guide

## Pre-Deployment Checklist

- [ ] All images added to `public/images/` and optimized
- [ ] Site URL updated in `astro.config.mjs`
- [ ] Personal information updated in:
  - `src/pages/index.astro`
  - `src/components/layout/Footer.astro`
  - `src/components/layout/Header.astro` (if needed)
- [ ] All links tested (internal and external)
- [ ] Build succeeds: `npm run build`
- [ ] Preview works: `npm run preview`
- [ ] Lighthouse scores 90+ on all metrics
- [ ] Accessibility audit passed (axe DevTools)
- [ ] Cross-browser testing completed
- [ ] Mobile responsive on all breakpoints
- [ ] 404 page works
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Favicon displays correctly

## Deployment Options

### Netlify (Recommended)

1. **Connect Repository**
   - Push code to GitHub/GitLab/Bitbucket
   - Connect repository to Netlify

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18 or higher

3. **Environment Variables** (if needed)
   - Add any required env vars in Netlify dashboard

4. **Custom Domain**
   - Add custom domain in Netlify settings
   - Update `site` in `astro.config.mjs` to match
   - Configure DNS as instructed by Netlify

5. **Deploy**
   - Netlify will auto-deploy on push to main branch
   - Or trigger manual deploy from dashboard

**Netlify Configuration File** (optional `netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/404.html"
  status = 404
```

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Or Connect via Dashboard**
   - Import repository from GitHub
   - Vercel auto-detects Astro
   - Deploy automatically

4. **Configuration**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Framework preset: Astro

### Cloudflare Pages

1. **Connect Repository**
   - Go to Cloudflare Dashboard > Pages
   - Connect Git repository

2. **Build Settings**
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`

3. **Environment Variables**
   - Add Node.js version: 18 or higher

4. **Deploy**
   - Cloudflare will build and deploy automatically

## Post-Deployment

### Verify Deployment

1. **Check All Pages**
   - Homepage loads correctly
   - All case study pages accessible
   - 404 page works
   - Work listing page works

2. **Test Performance**
   - Run Lighthouse audit
   - Check Core Web Vitals
   - Verify image optimization

3. **Test Accessibility**
   - Keyboard navigation works
   - Screen reader compatibility
   - Color contrast meets WCAG AA
   - All images have alt text

4. **SEO Verification**
   - Meta tags present on all pages
   - Open Graph tags working
   - Sitemap accessible
   - robots.txt configured

### Analytics (Optional)

Consider adding privacy-friendly analytics:

**Plausible**
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

**Fathom**
```html
<script src="https://cdn.usefathom.com/script.js" data-site="YOUR_SITE_ID" defer></script>
```

### Monitoring

- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor Core Web Vitals
- Track error rates
- Set up alerts for build failures

## Custom Domain Setup

### DNS Configuration

1. **Add Domain in Hosting Platform**
   - Netlify: Site settings > Domain management
   - Vercel: Project settings > Domains
   - Cloudflare: Pages > Custom domains

2. **Configure DNS Records**
   - Add A/CNAME records as instructed
   - Wait for DNS propagation (can take up to 48 hours)

3. **SSL Certificate**
   - All platforms provide free SSL
   - Usually automatic, but verify HTTPS works

4. **Redirects**
   - Set up www to non-www (or vice versa)
   - Update `astro.config.mjs` `site` property

## Continuous Deployment

All recommended platforms support automatic deployments:

- **Push to main branch** → Auto-deploy
- **Pull requests** → Preview deployments
- **Build failures** → Email notifications

## Performance Optimization

### Image Optimization

1. **Format**
   - Use WebP or AVIF when possible
   - Fallback to JPEG/PNG

2. **Sizing**
   - Hero images: max 2400px width
   - Thumbnails: max 1200px width
   - Quality: 85% for JPEG

3. **Lazy Loading**
   - Already implemented with `loading="lazy"`
   - Below-fold images load on scroll

### Caching

Platforms handle caching automatically, but you can configure:

- **Static assets**: Long cache times
- **HTML**: Short cache, revalidate
- **Images**: Long cache with versioning

## Troubleshooting

### Build Fails

1. Check Node.js version (need 18+)
2. Verify all dependencies installed
3. Check for TypeScript errors
4. Review build logs

### Images Not Loading

1. Verify image paths in `public/images/`
2. Check file names match case study references
3. Ensure images are committed to repo

### 404 Errors

1. Verify `astro.config.mjs` `site` property
2. Check sitemap generation
3. Test all internal links

### Performance Issues

1. Optimize images (reduce size, use WebP)
2. Check bundle size
3. Verify lazy loading works
4. Test on slow connections

## Maintenance

### Regular Updates

- Update Astro and dependencies monthly
- Refresh case studies every 6-12 months
- Monitor analytics for insights
- Test on new browser versions
- Keep design tokens current

### Backup

- Code: Git repository (GitHub/GitLab)
- Images: Keep originals in separate location
- Content: MDX files in version control


