import { contactService } from './src/services/contactService.ts';

async function testContactForm() {
  console.log('🧪 Testing contact form functionality...');

  const testMessage = {
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Portfolio Test Message',
    message: 'This is a test message to verify the contact form works end-to-end.'
  };

  try {
    const result = await contactService.submitMessage(testMessage);
    console.log('✅ Contact form test successful!');
    console.log('📝 Response:', result);
  } catch (error) {
    console.error('❌ Contact form test failed:', error);
  }
}

testContactForm();