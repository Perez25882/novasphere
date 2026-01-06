# Email Notifications Setup for NovaSphere

This guide walks you through setting up email notifications for your waitlist using **Resend** and **Supabase Edge Functions**.

## What You'll Get

1. **Welcome Email** → Sent automatically when someone joins the waitlist
2. **Admin Notification** → You get notified of every new signup
3. **Launch Announcement** → Blast email to all waitlist users when you launch

---

## Step 1: Create a Resend Account

1. Go to [https://resend.com](https://resend.com) and sign up
2. Verify your email address
3. You get **3,000 free emails/month** on the free tier

## Step 2: Get Your Resend API Key

1. In Resend dashboard, go to **API Keys**
2. Click **Create API Key**
3. Name it "NovaSphere" and give it "Sending access"
4. Copy the API key (starts with `re_`)

## Step 3: Set Up Your Sending Domain (Recommended for Production)

For development/testing, you can use Resend's test domain. For production:

1. Go to **Domains** in Resend dashboard
2. Click **Add Domain**
3. Add your domain (e.g., `novasphere.com`)
4. Add the DNS records Resend provides
5. Wait for verification (usually a few minutes)

> **Note:** Without a verified domain, emails will be sent from `onboarding@resend.dev` which may look unprofessional and could go to spam.

---

## Step 4: Install Supabase CLI

You need the Supabase CLI to deploy Edge Functions.

### Windows (PowerShell)
```powershell
# Using Scoop
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase

# Or using npm
npm install -g supabase
```

### macOS
```bash
brew install supabase/tap/supabase
```

### Linux
```bash
brew install supabase/tap/supabase
# Or download from GitHub releases
```

## Step 5: Link Your Supabase Project

```bash
cd c:\Users\DELL\Downloads\novasphere

# Login to Supabase
supabase login

# Link to your project (get project ref from Supabase dashboard URL)
supabase link --project-ref YOUR_PROJECT_REF
```

Your project ref is in your Supabase dashboard URL: `https://supabase.com/dashboard/project/YOUR_PROJECT_REF`

## Step 6: Set Edge Function Secrets

```bash
# Set Resend API key
supabase secrets set RESEND_API_KEY=re_your_api_key_here

# Set your admin email (where you receive notifications)
supabase secrets set ADMIN_EMAIL=your-email@example.com

# Set the from email (must match your verified domain)
supabase secrets set FROM_EMAIL="NovaSphere <hello@novasphere.com>"
```

## Step 7: Deploy Edge Functions

```bash
# Deploy the waitlist email function
supabase functions deploy send-waitlist-email

# Deploy the launch announcement function
supabase functions deploy send-launch-announcement
```

## Step 8: Create Database Webhook

This triggers the email function automatically when someone joins the waitlist.

1. Go to your Supabase dashboard
2. Navigate to **Database** → **Webhooks**
3. Click **Create a new webhook**
4. Configure:
   - **Name:** `send-waitlist-email`
   - **Table:** `waitlist`
   - **Events:** Check `INSERT`
   - **Type:** `Supabase Edge Functions`
   - **Edge Function:** Select `send-waitlist-email`
5. Click **Create webhook**

---

## Testing

### Test Welcome Email
1. Go to your NovaSphere site
2. Fill out the waitlist form with a real email
3. Submit the form
4. Check your inbox for the welcome email
5. Check your admin email for the notification

### Test Launch Announcement
When you're ready to announce your launch:

```bash
# Using curl
curl -X POST 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/send-launch-announcement' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -H 'Content-Type: application/json' \
  -d '{"launchUrl": "https://novasphere.com"}'
```

Or from the Supabase dashboard:
1. Go to **Edge Functions**
2. Select `send-launch-announcement`
3. Click **Invoke** and provide the JSON body

---

## Email Templates

The email templates are embedded in the Edge Functions:

- `supabase/functions/send-waitlist-email/index.ts` - Welcome + Admin notification
- `supabase/functions/send-launch-announcement/index.ts` - Launch announcement

To customize the emails, edit these files and redeploy:

```bash
supabase functions deploy send-waitlist-email
supabase functions deploy send-launch-announcement
```

---

## Troubleshooting

### Emails not sending?
1. Check Edge Function logs: Supabase Dashboard → Edge Functions → Logs
2. Verify your Resend API key is correct
3. Check if your domain is verified in Resend

### Emails going to spam?
1. Verify your sending domain in Resend
2. Add SPF, DKIM, and DMARC records as instructed by Resend
3. Avoid spam trigger words in subject lines

### Webhook not triggering?
1. Check webhook is enabled in Database → Webhooks
2. Verify the webhook is pointing to the correct function
3. Check the `waitlist` table has RLS policies allowing inserts

---

## Cost Considerations

| Service | Free Tier | Paid |
|---------|-----------|------|
| **Resend** | 3,000 emails/month | $20/mo for 50,000 |
| **Supabase Edge Functions** | 500,000 invocations/month | Included in Pro |

For a waitlist, the free tiers should be more than sufficient.

---

## Security Notes

- Edge Function secrets are encrypted and never exposed to the client
- The `send-launch-announcement` function uses the service role key to read all waitlist entries
- Only you can invoke the launch announcement (requires authorization header)
