# Student Management

Student management website built with Next.js, React, TypeScript and CSS.

The project uses Supabase for student data, Cloudinary for avatars and Yup for form validation.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
4. Apply `supabase/migrations/20261215000000_create_students.sql` in the Supabase SQL Editor.
5. Confirm the `students` table and RLS policies exist.

Do not add Supabase Service Role keys or `.env.local` to Git.

## Cloudinary setup

1. Create a Cloudinary account.
2. Add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to `.env.local`.
3. Use only the publishable/client-safe Supabase key in `NEXT_PUBLIC_*` variables.

Cloudinary API secrets are server-only and must not be added to `NEXT_PUBLIC_*` variables.
