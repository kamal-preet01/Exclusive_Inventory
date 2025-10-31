# Aadhunik Estates - Deployment Guide

## Running Locally

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open in browser:**
The app will be available at `http://localhost:8080`

---

## Deploying to GitHub Pages

### Step 1: Update vite.config.ts

Before deploying, you need to set the correct base path. Open `vite.config.ts` and update line 7:

```typescript
export default defineConfig(({ mode }) => ({
  base: '/your-repository-name/', // <- Add this line with your repo name
  server: {
    host: "::",
    port: 8080,
  },
  // ... rest of config
}));
```

Replace `your-repository-name` with your actual GitHub repository name.

**Example:** If your repo is `https://github.com/yourusername/aadhunik-estates`, then use:
```typescript
base: '/aadhunik-estates/',
```

### Step 2: Install gh-pages package

```bash
npm install --save-dev gh-pages
```

### Step 3: Add deployment scripts to package.json

Open `package.json` and add these scripts in the "scripts" section:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 4: Build and Deploy

```bash
npm run deploy
```

This will:
1. Build your app
2. Create a `gh-pages` branch
3. Deploy the `dist` folder to GitHub Pages

### Step 5: Configure GitHub Pages

1. Go to your GitHub repository
2. Click on **Settings**
3. Scroll to **Pages** section (in the left sidebar)
4. Under **Source**, select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click **Save**

### Step 6: Access Your Site

Your site will be live at:
```
https://yourusername.github.io/your-repository-name/
```

Wait 2-3 minutes for GitHub to build and deploy.

---

## Updating Property Data

To add/edit/delete properties, edit the `src/data/properties.ts` file:

```typescript
export const properties: Property[] = [
  {
    id: "unique-id",
    title: "Property Title",
    category: "apartments", // apartments, builderFloors, kothis, offices, plots, rented
    type: "sale", // sale or rent
    mainImage: "image-url",
    gallery: ["image1-url", "image2-url"],
    videoLink: "youtube-or-drive-link", // optional
    fields: [
      { label: "Location", value: "Address" },
      { label: "Area", value: "2000 sq ft" },
      // Add as many fields as needed
    ],
    dealDone: false // set to true to mark as "Deal Closed"
  },
  // Add more properties...
];
```

After editing, rebuild and redeploy:
```bash
npm run deploy
```

---

## Troubleshooting

### White Screen / 404 Error

**Problem:** Assets not loading correctly.

**Solution:** Make sure you've set the correct `base` path in `vite.config.ts` (Step 1 above).

### CSS Not Loading

**Problem:** Styles not applied.

**Solution:** 
1. Clear browser cache
2. Ensure `base` path is correct
3. Try hard refresh: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)

### Images Not Showing

**Problem:** Using local images.

**Solution:** 
- Use full URLs for images (like Unsplash URLs in sample data)
- Or add images to `public/images/` folder and reference as `/images/filename.jpg`

---

## Tips

- **Testing before deploy:** Always test locally with `npm run dev` before deploying
- **Fast updates:** After making changes, just run `npm run deploy` again
- **Multiple environments:** You can have the app running locally while the deployed version is live

---

## Need Help?

- Check GitHub Pages documentation: https://pages.github.com/
- Vite deployment guide: https://vitejs.dev/guide/static-deploy.html
