# Alghani Fleet Services

Production-style React, Vite, Tailwind CSS, and Supabase scaffold for a fleet service platform.

## Run locally

```bash
npm install
npm run dev
```

## Configure Supabase

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and add `VITE_SUPABASE_URL` plus `VITE_SUPABASE_ANON_KEY`.
3. Run `supabase/schema.sql` in the Supabase SQL editor.
4. Run `supabase/seed.sql` after the schema is created.
5. Confirm the private storage bucket named `invoice-pdfs` exists. The schema script creates it when permissions allow.
6. Add Auth users, then map them in `user_access` with `super_admin`, `admin`, or `customer`.

The app currently uses seed data for a polished local UI. Replace the mock data calls with Supabase queries in `src/lib/supabase.js` and route guards once auth is enabled.
