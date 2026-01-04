import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase credentials in .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function setupDatabase() {
  console.log('🔄 Setting up Supabase database...');
  console.log('URL:', supabaseUrl);
  console.log('Key configured:', supabaseAnonKey ? 'Yes' : 'No');

  try {
    // Test connection by trying to select from a table that might not exist
    console.log('🔍 Testing connection...');

    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .limit(1);

    if (error) {
      if (error.code === 'PGRST116') {
        console.log('📋 Table doesn\'t exist. Please create it manually in your Supabase dashboard.');
        console.log('\n📝 SQL to run in Supabase SQL Editor:');
        console.log('=====================================');
        console.log(`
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
        `);
        console.log('=====================================');
      } else {
        console.error('❌ Database error:', error);
      }
    } else {
      console.log('✅ Database connection successful! Table exists.');
      console.log('📊 Current messages count:', data?.length || 0);
    }

    // Test insert capability
    console.log('🔍 Testing insert capability...');
    const testMessage = {
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Connection Test',
      message: 'This is a test message to verify the setup works.'
    };

    const { data: insertData, error: insertError } = await supabase
      .from('contact_messages')
      .insert([testMessage])
      .select();

    if (insertError) {
      console.error('❌ Insert test failed:', insertError);
      console.log('💡 Make sure the table exists and RLS policies are set up correctly.');
    } else {
      console.log('✅ Insert test successful!');
      console.log('📝 Test message inserted with ID:', insertData[0]?.id);

      // Clean up test message
      await supabase
        .from('contact_messages')
        .delete()
        .eq('email', 'test@example.com');
      console.log('🧹 Test message cleaned up.');
    }

  } catch (error) {
    console.error('❌ Setup failed:', error);
  }
}

setupDatabase();