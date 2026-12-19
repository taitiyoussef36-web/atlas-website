# Atlas Fit Studio

Showcase website (React + Vite + Tailwind) with a contact form and a membership
sign-up form that save to Supabase.

## 1. Set up Supabase (once)

1. Create a project on https://supabase.com
2. Open **SQL Editor > New query**, paste the content of `supabase/setup.sql`, click **Run**.
   This creates the tables `contact_messages` and `membership_requests`.
3. Open **Project Settings > API** and copy:
   - **Project URL**
   - **anon public key**

You read the messages and sign-ups in **Table Editor** (the public can only add, never read).

## 2. Run locally

```bash
npm install
npm run dev
```

The Supabase URL and publishable key are already in `.env` (local) and
`.env.production` (used for the published build). Both values are public by design.
Never put the `sb_secret_` / `service_role` key anywhere in this project.

## 3. Publish on GitHub Pages

1. Push the project to GitHub (branch `main`).
2. Repo **Settings > Pages > Source: GitHub Actions**.
3. Push again (or run the workflow manually in the **Actions** tab).

The site is rebuilt on every push to `main`.
