# Quick Client Website Workflow

## Step-by-Step Process for Building Client Sites

### 1. Setup New Client Project (5 minutes)
```bash
# Copy this template folder
# Rename it to client-name
cd client-name
npm install
```

### 2. Customize Content (30-60 minutes)
- Edit `src/pages/index.astro` - Homepage
- Edit `src/pages/about.astro` - About page
- Edit `src/pages/contact.astro` - Contact page
- Add more pages as needed
- Add images to `public/` folder

### 3. Customize Design (30-60 minutes)
- Change colors in Tailwind classes
- Update logo/branding
- Customize fonts
- Add client images

### 4. Test Locally
```bash
npm run dev
# Visit http://localhost:4321
```

### 5. Build for Production
```bash
npm run build
# Creates dist/ folder with static files
```

### 6. Deploy (2 minutes)
**Option A: Netlify (Recommended)**
1. Go to netlify.com
2. Drag & drop `dist/` folder
3. Get live URL instantly!

**Option B: GitHub + Netlify**
1. Push to GitHub
2. Connect to Netlify
3. Auto-deploy on every push

### 7. Handoff to Client
- Share the live URL
- Set up domain (client provides, you add in Netlify)
- Done! 🎉

## Typical Timeline

- **Simple Site (3-5 pages):** 2-3 hours
- **Medium Site (5-10 pages):** 4-6 hours  
- **Complex Site (10+ pages):** 1-2 days

## Tips for Speed

✅ Use Tailwind utility classes (no custom CSS needed)
✅ Copy/paste sections between client sites
✅ Keep a library of common components
✅ Use placeholder images initially, swap later
✅ Client reviews → quick iterations → deploy

## Pricing Template

You can charge clients based on:
- Number of pages
- Custom functionality
- Design complexity
- Content updates

Example: $500-2000 for a simple static site

## Maintenance

- Sites are static = very low maintenance
- Updates: Edit files → Build → Deploy (5 minutes)
- Hosting: FREE on Netlify/Vercel
- No servers to manage!

---

**This workflow lets you build professional client sites FAST!** ⚡

