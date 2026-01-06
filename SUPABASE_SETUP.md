# Supabase Setup Guide for NovaSphere Waitlist

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign up/log in
2. Click **"New Project"**
3. Choose your organization and give your project a name (e.g., "novasphere")
4. Set a secure database password (save this somewhere safe)
5. Choose a region close to your users
6. Click **"Create new project"** and wait for it to provision

## Step 2: Create the Waitlist Table

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New query"**
3. Paste the following SQL and click **"Run"**:

```sql
-- Create the waitlist table
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('founder', 'investor')),
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow anonymous inserts (for the public form)
CREATE POLICY "Allow anonymous inserts" ON waitlist
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create a policy to prevent anonymous reads (protect user data)
CREATE POLICY "Deny anonymous reads" ON waitlist
  FOR SELECT
  TO anon
  USING (false);

-- Create an index on email for faster duplicate checks
CREATE INDEX idx_waitlist_email ON waitlist(email);

-- Create an index on created_at for sorting
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);
```

## Step 3: Get Your API Keys

1. In your Supabase dashboard, go to **Settings** (gear icon) → **API**
2. Copy the following values:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

## Step 4: Configure Your Environment

1. Open your `.env.local` file in the project root
2. Replace the placeholder values:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 5: Restart Your Dev Server

After updating the environment variables, restart your development server:

```bash
npm run dev
```

## Step 6: Test the Integration

1. Go to your site and fill out the waitlist form
2. Submit the form
3. Check your Supabase dashboard → **Table Editor** → **waitlist** to see the entry

## Viewing Waitlist Entries (Admin)

To view all waitlist entries, go to:
- Supabase Dashboard → **Table Editor** → **waitlist**

You can also export data as CSV from there.

## Security Notes

- The `anon` key is safe to expose in frontend code - it only allows what RLS policies permit
- Users can only INSERT, not read other users' data
- For admin access, use the Supabase dashboard or create authenticated admin routes

## Optional: Email Notifications

To get notified when someone joins:
1. Go to **Database** → **Webhooks** in Supabase
2. Create a webhook that triggers on INSERT to the `waitlist` table
3. Point it to a service like Zapier, Make, or your own API endpoint
