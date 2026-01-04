# Contact Form Email Setup Guide

## Current Status
✅ Supabase is configured and ready
❌ Database table needs to be created
❌ Email notifications are not yet configured

## 🚨 IMPORTANT: Create Database Table First

### Step 1: Create the contact_messages table in Supabase

1. Go to your Supabase dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Sign in with your account: `naninaga196@gmail.com`
3. Select your project: `https://wmnkutulkliwfvqinrbh.supabase.co`
4. Go to **SQL Editor** (left sidebar)
5. Copy and paste this SQL, then click **Run**:

```sql
CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts" ON contact_messages
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow authenticated reads" ON contact_messages
  FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);
```

### Step 2: Test the connection

After creating the table, run this command in your terminal:
```bash
cd "d:\portfolio\portfolio-Naga\portfolio-nani"
node setup-supabase.js
```

You should see:
```
✅ Database connection successful! Table exists.
✅ Insert test successful!
```

## 📧 To Get Email Notifications:

### Option 1: EmailJS (Recommended - Easiest)
1. Go to [EmailJS](https://www.emailjs.com/) and create a free account
2. Create a new email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{to_email}}` - Your email address
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Message content
   - `{{reply_to}}` - Reply-to email

4. Update your `.env` file:
```
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
VITE_YOUR_EMAIL=kambalanaga18@gmail.com
```

### Option 2: Resend (Modern Alternative)
1. Sign up at [Resend](https://resend.com/)
2. Get your API key
3. Update `.env`:
```
VITE_RESEND_API_KEY=your_resend_api_key
VITE_YOUR_EMAIL=kambalanaga18@gmail.com
```
4. Uncomment the Resend code in `contactService.ts`

### Option 3: SendGrid
1. Sign up at [SendGrid](https://sendgrid.com/)
2. Get your API key
3. Update `.env`:
```
VITE_SENDGRID_API_KEY=your_sendgrid_api_key
VITE_YOUR_EMAIL=kambalanaga18@gmail.com
```
4. Uncomment the SendGrid code in `contactService.ts`

## Testing
1. Fill out your contact form
2. Check browser console for success messages
3. Check Supabase dashboard → Table Editor → contact_messages to see stored messages
4. Check your email for notifications

## Important Notes
- The contact form will work immediately after creating the database table
- Email notifications are optional but recommended for professional portfolios
- All messages are securely stored in your Supabase database