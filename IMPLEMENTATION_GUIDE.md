# Portfolio Update Implementation Guide

## What's New

### 1. Sanity CMS Integration
- **Location**: `/sanity` directory
- **Features**: 
  - Centralized content management
  - Project showcase management
  - Easy content updates without code changes
  - Multi-language support ready

### 2. New Components

#### ProjectShowcase Component
- **Path**: `/components/ProjectShowcase.tsx`
- **Purpose**: Displays featured projects from Sanity CMS
- **Features**:
  - Responsive grid layout (1-3 columns)
  - Hover animations
  - Technology tags
  - Direct project links
  - Framer Motion animations

#### DatabaseSection Component
- **Path**: `/components/DatabaseSection.tsx`
- **Purpose**: Showcases database and backend expertise
- **Features**:
  - 6 database technology cards
  - Gradient hover effects
  - Icon-based design
  - Responsive layout

### 3. Updated Data Structure
- **Location**: `/data/index.ts`
- **New Export**: `showcaseProjects` array with sample data
- **Fields**:
  - title: Project name
  - description: Project details
  - image: Project thumbnail
  - technologies: Array of tech stack
  - projectUrl: Link to live project
  - featured: Boolean for featured status
  - order: Display sequence

## Setup Instructions

### Step 1: Install Dependencies
```bash
npm install
```

All dependencies are already added:
- `next-sanity`: Sanity integration for Next.js
- `sanity`: CMS framework
- `@sanity/image-url`: Image URL builder
- `@supabase/supabase-js`: Database client
- `axios`: HTTP client

### Step 2: Configure Sanity CMS

1. Create account at [sanity.io](https://sanity.io)
2. Create a new project
3. Copy your Project ID
4. Create `.env.local` file:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### Step 3: Deploy Sanity Studio

```bash
npm install -g @sanity/cli
sanity deploy
```

This will host your Sanity Studio at `your-project.sanity.studio`

### Step 4: Add Content to Sanity

1. Go to your Sanity Studio
2. Click "Projects" in the left sidebar
3. Create new project documents with:
   - Title
   - Description
   - Upload image
   - Add technologies (comma-separated)
   - Add project URL
   - Toggle featured status
   - Set display order

### Step 5: Fetch Data in Components

To use Sanity data in your components:

```typescript
import { sanityFetch } from '@/sanity/client'

export async function getProjects() {
  const query = `*[_type == "project" && featured == true] | order(order asc) {
    _id,
    title,
    description,
    image,
    technologies,
    projectUrl,
    featured,
    order
  }`
  
  return await sanityFetch({ query })
}
```

## Environment Variables

Create `.env.local`:
```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production

# Optional: Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## File Structure

```
/vercel/share/v0-project/
├── app/
│   ├── page.tsx (Updated with new sections)
│   ├── layout.tsx
│   └── provider.tsx
├── components/
│   ├── ProjectShowcase.tsx (New)
│   ├── DatabaseSection.tsx (New)
│   ├── Hero.tsx
│   ├── RecentProjects.tsx
│   └── ... (other components)
├── sanity/
│   ├── client.ts (New)
│   └── schemaTypes/
│       ├── index.ts (New)
│       └── project.ts (New)
├── data/
│   └── index.ts (Updated with showcaseProjects)
├── public/
│   ├── profile.jpg (New - your profile image)
│   └── ... (other assets)
├── sanity.config.ts (New)
├── SANITY_SETUP.md (New)
└── .env.example (New)
```

## Styling Details

### Color Scheme
- **Primary**: Blue/Cyan gradient (`from-blue-400 to-cyan-400`)
- **Background**: Slate-900 to Slate-950
- **Borders**: Slate-700 with Blue-500 hover
- **Text**: White and Gray-300/400

### Responsive Design
- Mobile-first approach
- Breakpoints: `md:` (768px), `lg:` (1024px)
- Grid: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)

### Animation
- Framer Motion for smooth transitions
- Staggered children animations
- Hover scale effects (110%)
- Opacity transitions on scroll

## Next Steps

1. Deploy Sanity Studio
2. Add your projects to Sanity CMS
3. Create project images and upload to Sanity
4. Update showcase projects in data/index.ts with real images
5. Customize color scheme in components if needed
6. Deploy to Vercel

## Troubleshooting

### Sanity not loading content
- Check NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local
- Verify Sanity dataset is published
- Check browser console for API errors

### Images not displaying
- Ensure images are uploaded to Sanity
- Check image URL format in component
- Verify Next.js Image optimization settings

### Styling issues
- Clear Next.js cache: `rm -rf .next`
- Rebuild: `npm run build`
- Check Tailwind config matches design tokens

## Support Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
