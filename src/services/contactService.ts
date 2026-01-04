import { supabase } from '@/db/supabase';

// EmailJS configuration (optional - will fall back to Supabase if not configured)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

// Your email address where you want to receive contact form submissions
const YOUR_EMAIL = import.meta.env.VITE_YOUR_EMAIL || 'your-email@example.com';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at?: string;
}

export const contactService = {
  async submitMessage(messageData: ContactMessage) {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    console.log('🔍 Checking configurations...');
    console.log('Supabase URL:', supabaseUrl ? 'Set' : 'Not set');
    console.log('Supabase Key:', supabaseKey ? 'Set' : 'Not set');
    console.log('Your Email:', YOUR_EMAIL ? 'Set' : 'Not set');

    // Store in Supabase first (primary storage)
    if (supabaseUrl && supabaseKey) {
      try {
        const { data, error } = await supabase
          .from('contact_messages')
          .insert([messageData])
          .select();

        if (error) {
          console.error('Error storing in Supabase:', error);
          throw error;
        }

        console.log('✅ Message stored in Supabase');
      } catch (error) {
        console.error('Failed to store in Supabase:', error);
        // Continue with email sending even if storage fails
      }
    }

    // Try to send email notification to you
    try {
      await this.sendEmailNotification(messageData);
      console.log('✅ Email notification sent successfully!');
    } catch (emailError) {
      console.error('❌ Failed to send email notification:', emailError);
      // Don't throw error here - message was stored in Supabase
    }

    return [{
      id: Date.now(),
      ...messageData,
      created_at: new Date().toISOString()
    }];
  },

  async sendEmailNotification(messageData: ContactMessage) {
    // Method 1: Try EmailJS if configured
    if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY &&
        !EMAILJS_SERVICE_ID.includes('your_') && !EMAILJS_TEMPLATE_ID.includes('your_')) {
      const emailjs = (await import('@emailjs/browser')).default;
      const emailParams = {
        to_email: YOUR_EMAIL,
        from_name: messageData.name,
        from_email: messageData.email,
        subject: `Portfolio Contact: ${messageData.subject}`,
        message: messageData.message,
        reply_to: messageData.email,
      };

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams, EMAILJS_PUBLIC_KEY);
      return;
    }

    // Method 2: Fallback - Use a simple email service (you'll need to set this up)
    // For now, we'll log the email that should be sent
    console.log('📧 EMAIL NOTIFICATION TO SEND:');
    console.log('=====================================');
    console.log(`To: ${YOUR_EMAIL}`);
    console.log(`From: ${messageData.name} <${messageData.email}>`);
    console.log(`Subject: Portfolio Contact: ${messageData.subject}`);
    console.log(`Message: ${messageData.message}`);
    console.log('=====================================');
    console.log('💡 To receive emails, set up EmailJS or another email service in your .env file');

    // If you want to use a different email service, uncomment and configure one of these:

    // Option A: Resend (recommended)
    // const response = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${import.meta.env.VITE_RESEND_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     from: 'Portfolio Contact <onboarding@resend.dev>',
    //     to: [YOUR_EMAIL],
    //     subject: `Portfolio Contact: ${messageData.subject}`,
    //     html: `
    //       <h2>New Contact Form Submission</h2>
    //       <p><strong>Name:</strong> ${messageData.name}</p>
    //       <p><strong>Email:</strong> ${messageData.email}</p>
    //       <p><strong>Subject:</strong> ${messageData.subject}</p>
    //       <p><strong>Message:</strong></p>
    //       <p>${messageData.message.replace(/\n/g, '<br>')}</p>
    //     `,
    //     reply_to: messageData.email,
    //   }),
    // });

    // Option B: SendGrid
    // const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${import.meta.env.VITE_SENDGRID_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     personalizations: [{
    //       to: [{ email: YOUR_EMAIL }],
    //       subject: `Portfolio Contact: ${messageData.subject}`,
    //     }],
    //     from: { email: 'noreply@yourdomain.com', name: 'Portfolio Contact' },
    //     reply_to: { email: messageData.email, name: messageData.name },
    //     content: [{
    //       type: 'text/html',
    //       value: `
    //         <h2>New Contact Form Submission</h2>
    //         <p><strong>Name:</strong> ${messageData.name}</p>
    //         <p><strong>Email:</strong> ${messageData.email}</p>
    //         <p><strong>Subject:</strong> ${messageData.subject}</p>
    //         <p><strong>Message:</strong></p>
    //         <p>${messageData.message.replace(/\n/g, '<br>')}</p>
    //       `,
    //     }],
    //   }),
    // });

    throw new Error('No email service configured. Please set up EmailJS or another email service.');
  }
};