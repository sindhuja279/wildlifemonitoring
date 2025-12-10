/**
 * Quick test script for IMAP backend
 * Run with: node test-imap.js
 */

const testBackend = async () => {
  const BASE_URL = 'http://localhost:3001';

  console.log('🧪 Testing IMAP Backend...\n');

  // Test 1: Health Check
  console.log('1. Testing health endpoint...');
  try {
    const healthRes = await fetch(`${BASE_URL}/api/health`);
    const healthData = await healthRes.json();
    console.log('✅ Health check:', healthData.message);
  } catch (error) {
    console.error('❌ Health check failed:', error.message);
    console.log('\n⚠️  Make sure backend is running: npm run dev:backend\n');
    process.exit(1);
  }

  // Test 2: IMAP Connection Test (with example credentials)
  console.log('\n2. Testing IMAP connection endpoint...');
  console.log('   (Using example credentials - replace with your own)');
  
  const testSettings = {
    host: 'imap.gmail.com',
    port: 993,
    username: 'your-email@gmail.com', // Replace with your email
    password: 'your-app-password',     // Replace with your app password
    ssl: true
  };

  try {
    const testRes = await fetch(`${BASE_URL}/api/imap/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testSettings),
    });

    const testData = await testRes.json();
    
    if (testData.success) {
      console.log('✅ IMAP connection test:', testData.message);
    } else {
      console.log('⚠️  IMAP connection test failed:', testData.error);
      console.log('   This is expected if credentials are not configured.');
    }
  } catch (error) {
    console.error('❌ Connection test error:', error.message);
  }

  console.log('\n✨ Test complete!');
  console.log('\n📝 Next steps:');
  console.log('   1. Update credentials in this script or use the frontend');
  console.log('   2. Send a test email with subject "ALERT: <eventType>"');
  console.log('   3. Check the dashboard for new events');
};

testBackend();

