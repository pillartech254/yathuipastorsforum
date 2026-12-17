# Yathui Pastors' Forum website

Next.js 14 + Supabase, deployed on Vercel.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Supabase URL and anon key.
3. `npm run dev`

## Set up Supabase
1. Create a project, then run `supabase/schema.sql` in the SQL editor.
2. Authentication > Users > Add user (your email and a strong password).
3. Run the `insert into admins ...` line at the bottom of the schema with your email.
4. Sign in at `/admin/login`.

## Deploy
Push to GitHub, import the repo in Vercel, add the two environment variables, deploy.

## Phases
1. Public pages, admin login, schema (this phase)
2. Edit page text and upload images
3. News, events, gallery, leaders
4. Membership applications and contact messages
