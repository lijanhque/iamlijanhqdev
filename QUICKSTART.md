# Quick Start Guide

## 5-Minute Setup

### 1. Run Dependencies
```bash
npm install  # Already completed
```

### 2. Create Sanity Account
- Go to [sanity.io](https://sanity.io)
- Create free account
- Create new project
- Copy Project ID

### 3. Create Environment File
Create `.env.local` in project root:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=paste_your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
```

### 4. Start Development
```bash
npm run dev
```

Visit: `http://localhost:3000`

### 5. Access Sanity Studio
```bash
npx sanity dev
```

Visit: `http://localhost:3333`

## What You Get

✓ **ProfileShowcase** - Display your profile with photo
✓ **ProjectShowcase** - Featured project cards with hover effects
✓ **DatabaseSection** - Database & backend tech stack showcase
✓ **Sanity CMS** - Manage content without touching code
✓ **Responsive Design** - Works on all devices
✓ **Modern Animations** - Smooth Framer Motion transitions

## Adding Your First Project

1. Go to Sanity Studio (http://localhost:3333)
2. Click **Projects** in sidebar
3. Click **Create** button
4. Fill in:
   - **Title**: "My Awesome Project"
   - **Description**: Project details
   - **Image**: Upload project screenshot
   - **Technologies**: React, Next.js, Tailwind
   - **Project URL**: https://example.com
   - **Featured**: Toggle ON
   - **Order**: 1
5. Click **Publish**

Projects appear on homepage immediately!

## Key Files

| File | Purpose |
|------|---------|
| `/sanity/client.ts` | Sanity API client |
| `/sanity/schemaTypes/project.ts` | Project content schema |
| `/components/ProjectShowcase.tsx` | Project display component |
| `/components/DatabaseSection.tsx` | Database tech showcase |
| `/data/index.ts` | Sample project data |
| `.env.local` | Environment variables |

## Deployment

### Deploy to Vercel
```bash
# Push to GitHub first
git add .
git commit -m "Add Sanity CMS integration"
git push origin main

# Then deploy
vercel deploy
```

Add environment variables in Vercel Settings:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`

### Deploy Sanity Studio
```bash
sanity deploy
```

Your studio will be live at `your-project.sanity.studio`

## Customization

### Change Colors
Edit component files and update Tailwind classes:
- Primary: `from-blue-400 to-cyan-400`
- Background: `bg-slate-900`
- Hover: `hover:border-blue-500`

### Adjust Grid Layout
In `ProjectShowcase.tsx`, change grid columns:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//                                    ^^^ Change number
```

### Modify Database List
In `DatabaseSection.tsx`, edit the `databases` array.

## Troubleshooting

**"Cannot find module '@sanity/vision'"**
```bash
npm install @sanity/vision
```

**"NEXT_PUBLIC_SANITY_PROJECT_ID is undefined"**
- Check `.env.local` file exists
- Verify Project ID is correct
- Restart dev server: `npm run dev`

**Images not showing**
- Upload images to Sanity (not local)
- Clear browser cache
- Rebuild: `npm run build`

## Next Steps

1. Customize colors to match your brand
2. Add all your projects to Sanity
3. Update testimonials in data/index.ts
4. Deploy to Vercel
5. Deploy Sanity Studio

## Resources

- [Full Implementation Guide](./IMPLEMENTATION_GUIDE.md)
- [Sanity Setup Details](./SANITY_SETUP.md)
- [Sanity Docs](https://www.sanity.io/docs)
- [Next.js Docs](https://nextjs.org/docs)

Ready to go! Start by running `npm run dev` 🚀
