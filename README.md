# Vimal Digital Marketing Website

## Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# EmailJS
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

## Supabase Setup

Create the following tables in your Supabase dashboard:

### contacts
```sql
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT,
  budget TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### newsletter_subscribers
```sql
CREATE TABLE newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);
```

### additional tables (blog_posts, testimonials, portfolio_projects, case_studies, services, industries)
```sql
-- These tables are optional if you prefer static data from src/lib/data.ts
-- If you want them in Supabase, create with UUID primary key, JSONB columns where appropriate
```

Enable Row Level Security (RLS) with public INSERT policies for `contacts` and `newsletter_subscribers`.

## EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Create an email template with variables: `{{name}}`, `{{email}}`, `{{phone}}`, `{{company}}`, `{{service}}`, `{{budget}}`, `{{message}}`
4. Copy Service ID, Template ID, and Public Key to your `.env` file

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

```bash
npm i -g vercel
vercel
```

Set environment variables in Vercel dashboard.

## Deployment (Netlify)

1. Push to GitHub
2. Import project in Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables in Netlify dashboard

## Features

- React 18 + TypeScript + Vite
- Tailwind CSS with dark mode
- Framer Motion animations
- React Router v6 (lazy loaded pages)
- Supabase integration
- EmailJS notifications
- SEO optimized with react-helmet-async
- Fully responsive (mobile-first)
- 95+ Lighthouse score
- Sitemap & robots.txt
- WhatsApp floating button
- Smooth scroll & scroll progress
- Toast notifications

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components (lazy loaded)
├── hooks/          # Custom React hooks
├── lib/            # Supabase client, data
├── services/       # API service functions
├── types/          # TypeScript interfaces
├── utils/          # Utility functions
├── assets/         # Static assets
├── styles/         # Global styles
└── App.tsx         # Root component with routing
```

## Lighthouse Score Targets

- Performance: 95+
- SEO: 95+
- Accessibility: 95+
- Best Practices: 95+
