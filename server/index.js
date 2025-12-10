import express from 'express';
import cors from 'cors';
import { connectToImap, testImapConnection, fetchEmails } from './imapHandler.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'IMAP Backend Server is running' });
});

// Test IMAP connection endpoint
app.post('/api/imap/test', async (req, res) => {
  try {
    const settings = req.body;
    
    if (!settings.host || !settings.username || !settings.password) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: host, username, or password'
      });
    }

    const success = await testImapConnection(settings);
    
    if (success) {
      res.json({ success: true, message: 'IMAP connection successful' });
    } else {
      res.status(500).json({
        success: false,
        error: 'Failed to connect to IMAP server. Please check your credentials.'
      });
    }
  } catch (error) {
    console.error('Error testing IMAP connection:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to test IMAP connection'
    });
  }
});

// Fetch emails from IMAP endpoint
app.post('/api/imap/fetch', async (req, res) => {
  try {
    const settings = req.body;
    
    if (!settings.host || !settings.username || !settings.password) {
      return res.status(400).json({
        error: 'Missing required fields: host, username, or password'
      });
    }

    const emails = await fetchEmails(settings);
    res.json(emails);
  } catch (error) {
    console.error('Error fetching emails:', error);
    res.status(500).json({
      error: error.message || 'Failed to fetch emails from IMAP server'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 IMAP Backend Server running on http://localhost:${PORT}`);
  console.log(`📧 Ready to handle IMAP requests`);
});

