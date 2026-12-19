-- Atlas Fit Studio - database setup
-- Paste this whole file in Supabase > SQL Editor > New query > Run.
-- Safe to run more than once.

/*
# Create contact_messages table for Atlas Fit Studio

1. New Tables
- `contact_messages`: stores messages sent from the public contact form of the
  Atlas Fit Studio showcase website.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's e-mail address
  - `subject` (text, not null) — message subject
  - `message` (text, not null) — message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` + `authenticated` (the site has no sign-in; visitors
  submit the form while logged out) and SELECT to `service_role` only, so staff
  can read messages through server-side tooling. The public can never read
  messages back.
- Policies: anyone (anon + authenticated) may INSERT a message; nobody except
  service_role may SELECT, UPDATE or DELETE.

3. Notes
- The form validates input in the browser; the database only stores the result.
- The table contains no personal data beyond what the visitor types in the form.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;
GRANT SELECT ON contact_messages TO service_role;

DROP POLICY IF EXISTS "Anyone can send a contact message" ON contact_messages;
CREATE POLICY "Anyone can send a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 2 AND 100
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND length(subject) BETWEEN 3 AND 150
  AND length(message) BETWEEN 10 AND 2000
);

DROP POLICY IF EXISTS "Only service role can read contact messages" ON contact_messages;
CREATE POLICY "Only service role can read contact messages"
ON contact_messages FOR SELECT
TO service_role
USING (true);

/*
# Create membership_requests table for Atlas Fit Studio sign-ups

1. New Tables
- `membership_requests`: stores requests from visitors who click
  "Rejoignez-nous" and fill in the membership sign-up form.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's e-mail address
  - `phone` (text, not null) — visitor's phone number
  - `plan` (text, not null) — chosen membership formula
    (essai gratuit, mensuelle, trimestrielle, annuelle)
  - `goal` (text, nullable) — optional fitness goal message
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `membership_requests`.
- Grant INSERT to `anon` + `authenticated` (the site has no sign-in) and SELECT
  to `service_role` only, so staff can read requests through server-side
  tooling. The public can never read requests back.
- Policies: anyone (anon + authenticated) may INSERT a request if the fields
  pass server-side checks (name/email/phone format, plan in the allowed list);
  nobody except service_role may SELECT, UPDATE or DELETE.

3. Notes
- The browser validates input first; these policy checks are a second line of
  defense so malformed or abusive inserts are rejected by the database itself.
*/

CREATE TABLE IF NOT EXISTS membership_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  plan text NOT NULL,
  goal text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE membership_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, email, phone, plan, goal) ON membership_requests TO anon, authenticated;
GRANT SELECT ON membership_requests TO service_role;

DROP POLICY IF EXISTS "Anyone can request a membership" ON membership_requests;
CREATE POLICY "Anyone can request a membership"
ON membership_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(full_name) BETWEEN 2 AND 100
  AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND phone ~ '^\+?[0-9\s\-]{8,20}$'
  AND plan IN ('Essai gratuit', 'Mensuelle', 'Trimestrielle', 'Annuelle')
  AND (goal IS NULL OR length(goal) <= 1000)
);

DROP POLICY IF EXISTS "Only service role can read membership requests" ON membership_requests;
CREATE POLICY "Only service role can read membership requests"
ON membership_requests FOR SELECT
TO service_role
USING (true);

