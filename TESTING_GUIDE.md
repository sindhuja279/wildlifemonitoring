# Testing Guide for IMAP Backend

This guide will help you test the IMAP email functionality step by step.

## Step 1: Start the Servers

### Option A: Start Both Together (Easiest)
```bash
npm run dev:all
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend server on `http://localhost:8080`

### Option B: Start Separately

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

You should see:
```
🚀 IMAP Backend Server running on http://localhost:3001
📧 Ready to handle IMAP requests
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Step 2: Verify Backend is Running

Open your browser and visit:
```
http://localhost:3001/api/health
```

You should see:
```json
{
  "status": "ok",
  "message": "IMAP Backend Server is running"
}
```

## Step 3: Test IMAP Connection

### Using the Frontend (Recommended)

1. Open `http://localhost:8080` in your browser
2. Navigate to **Settings** page (click "IMAP Settings" in sidebar)
3. Enter your IMAP credentials:

   **For Gmail:**
   - Host: `imap.gmail.com`
   - Port: `993`
   - Username: `your-email@gmail.com`
   - Password: Your **App Password** (not regular password)
   - SSL: ✅ Enabled

   **For Outlook:**
   - Host: `outlook.office365.com`
   - Port: `993`
   - Username: `your-email@outlook.com`
   - Password: Your password
   - SSL: ✅ Enabled

4. Click **"Test Connection"** button
5. You should see a success message if connection works

### Getting Gmail App Password

If using Gmail, you need an App Password:

1. Go to [Google Account](https://myaccount.google.com/)
2. Click **Security** → **2-Step Verification** (must be enabled)
3. Scroll down to **App passwords**
4. Generate a new app password for "Mail"
5. Use this 16-character password (not your regular password)

## Step 4: Send Test Emails

### Method 1: Send from Another Email Account

Send an email to your configured IMAP inbox with this format:

**Subject:** `ALERT: gunshot`

**Body (JSON format):**
```json
{
  "eventType": "gunshot",
  "gpsLat": 11.6720,
  "gpsLong": 76.6350,
  "confidence": 0.97,
  "nodeId": "SFU_01",
  "timestamp": "2025-02-12T10:22:10Z",
  "imageUrl": "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=400"
}
```

**Body (Text format):**
```
GPS: 11.6720, 76.6350
Confidence: 0.97
Node: SFU_01
Time: 2025-02-12T10:22:10Z
```

### Method 2: Use Gmail's "Send mail as" Feature

1. Compose a new email in Gmail
2. Send it to yourself (the IMAP account)
3. Use subject: `ALERT: animal`
4. Use one of the body formats above

### Method 3: Create Test Email with curl (Advanced)

```bash
# This requires your email provider's SMTP settings
# Example for testing (adjust for your provider)
```

## Step 5: Verify Email Processing

1. Go to the **Dashboard** page
2. Wait up to 30 seconds (polling interval)
3. Or click the **"Refresh"** button to poll immediately
4. New events from emails should appear on the dashboard
5. You should see a toast notification: "X new alert(s) received"

## Step 6: Check Backend Logs

Watch the backend terminal for:
- Connection logs
- Email fetching logs
- Any error messages

## Troubleshooting

### Backend Not Starting

**Error: Port 3001 already in use**
```bash
# Change port in server/index.js or use:
PORT=3002 npm run dev:backend
```

### Connection Test Fails

**Check:**
- ✅ Credentials are correct
- ✅ Port matches your email provider (993 for SSL)
- ✅ SSL is enabled for secure connections
- ✅ For Gmail: Using App Password, not regular password
- ✅ Internet connection is working
- ✅ Firewall allows connections

**Common Errors:**
- `Invalid credentials` → Check username/password
- `Connection timeout` → Check host/port
- `ECONNREFUSED` → Backend server not running

### Emails Not Appearing

**Check:**
- ✅ Email subject contains "ALERT: <eventType>"
- ✅ Email is unread (backend fetches UNSEEN emails)
- ✅ Email is in INBOX folder
- ✅ Wait 30 seconds or click Refresh
- ✅ Check browser console for errors
- ✅ Check backend terminal for errors

### Test with Mock Data (Development)

If you want to test without real IMAP:

1. Comment out the API call in `src/services/imapService.ts`
2. Uncomment the `fetchMockEmails()` function
3. This will generate test emails automatically

## Quick Test Checklist

- [ ] Backend server running on port 3001
- [ ] Frontend server running on port 8080
- [ ] Health check endpoint works (`/api/health`)
- [ ] IMAP connection test succeeds
- [ ] Settings saved successfully
- [ ] Test email sent with "ALERT:" subject
- [ ] Email appears on dashboard within 30 seconds
- [ ] Toast notification shows new alert

## Example Test Email

Send this exact email to test:

**To:** your-imap-email@example.com  
**Subject:** `ALERT: gunshot`  
**Body:**
```
GPS: 11.6720, 76.6350
Confidence: 0.97
Node: SFU_01
Time: 2025-02-12T10:22:10Z
```

After sending, go to Dashboard and click "Refresh" - you should see a new gunshot alert appear!

