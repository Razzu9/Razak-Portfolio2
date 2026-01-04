-- SQL to create the contact_messages table in Supabase
-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts (anyone can submit contact forms)
CREATE POLICY "Allow public inserts" ON contact_messages
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow you to read messages (authenticated users only)
CREATE POLICY "Allow authenticated reads" ON contact_messages
  FOR SELECT
  USING (auth.role() = 'authenticated');

-- Optional: Create an index for better performance
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);