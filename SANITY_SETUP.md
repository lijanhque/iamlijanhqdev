# Sanity CMS Setup Guide

## Overview
This project is integrated with Sanity CMS for managing portfolio content including projects, testimonials, and other dynamic content.

## Prerequisites
- Node.js 16+
- npm or yarn
- Sanity account (free tier available at sanity.io)

## Setup Instructions

### 1. Create Sanity Project
```bash
# If you haven't already created a Sanity project:
npx sanity@latest init
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
```

Find your Project ID:
1. Go to sanity.io/manage
2. Select your project
3. Copy the Project ID from the project settings

### 3. Install Sanity CLI
```bash
npm install -g @sanity/cli
```

### 4. Deploy Sanity Studio (Optional)
If you want to host Sanity Studio online:

```bash
sanity deploy
```

## Content Schemas

### Project Schema
Projects include:
- **Title**: Project name
- **Description**: Project description
- **Image**: Project thumbnail
- **Technologies**: Array of tech stacks used
- **Project URL**: Link to live project
- **Featured**: Boolean to feature on homepage
- **Order**: Display order on portfolio

## Running Sanity Studio Locally

```bash
# Start Sanity Studio on http://localhost:3333
sanity start
```

## Fetching Data in Next.js

```typescript
import { sanityFetch } from '@/sanity/client'

const query = `*[_type == "project" && featured == true] | order(order asc)`
const projects = await sanityFetch({ query })
```

## Deploying to Vercel

1. Add environment variables to Vercel project settings:
   - NEXT_PUBLIC_SANITY_PROJECT_ID
   - NEXT_PUBLIC_SANITY_DATASET

2. Deploy as usual:
```bash
vercel deploy
```

## Useful Resources
- [Sanity Documentation](https://www.sanity.io/docs)
- [Next.js Sanity Integration](https://www.sanity.io/guides/nextjs)
- [Sanity CLI Reference](https://www.sanity.io/docs/cli)
