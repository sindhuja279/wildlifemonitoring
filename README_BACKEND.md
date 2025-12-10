# IMAP Backend Server

This backend server handles IMAP email connections and provides API endpoints for the WildGuard dashboard.

## Features

- ✅ Real IMAP connection support
- ✅ Email fetching from IMAP servers
- ✅ Connection testing
- ✅ Automatic email parsing
- ✅ CORS enabled for frontend access

## Installation

Install the backend dependencies:

```bash
npm install
```

This will install:
- `express` - Web server framework
- `imap` - IMAP client library
- `mailparser` - Email parsing library
- `cors` - Cross-origin resource sharing
- `concurrently` - Run frontend and backend together

## Running the Backend

### Option 1: Run Backend Only

```bash
npm run dev:backend
```

The backend server will start on `http://localhost:3001`

### Option 2: Run Both Frontend and Backend

```bash
npm run dev:all
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend dev server on `http://localhost:8080`

### Option 3: Run Separately

**Terminal 1 (Backend):**
```bash
npm run dev:backend
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server status.

### Test IMAP Connection
```
POST /api/imap/test
Content-Type: application/json

{
  "host": "imap.gmail.com",
  "port": 993,
  "username": "your-email@gmail.com",
  "password": "your-app-password",
  "ssl": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "IMAP connection successful"
}
```

### Fetch Emails
```
POST /api/imap/fetch
Content-Type: application/json

{
  "host": "imap.gmail.com",
  "port": 993,
  "username": "your-email@gmail.com",
  "password": "your-app-password",
  "ssl": true
}
```

**Response:**
```json
[
  {
    "id": "email_123",
    "subject": "ALERT: gunshot",
    "date": "2025-02-12T10:22:10Z",
    "processed": false,
    "body": "GPS: 11.6720, 76.6350\nConfidence: 0.97..."
  }
]
```

## Configuration

### Port

The backend server runs on port **3001** by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=3002 npm run dev:backend
```

### IMAP Settings

The backend accepts IMAP settings from the frontend. Common configurations:

**Gmail:**
- Host: `imap.gmail.com`
- Port: `993`
- SSL: `true`
- Use App Password (not regular password)

**Outlook:**
- Host: `outlook.office365.com`
- Port: `993`
- SSL: `true`

**Custom IMAP:**
- Host: Your IMAP server address
- Port: Usually `993` for SSL, `143` for non-SSL
- SSL: `true` for secure connection

## Email Processing

The backend automatically:
1. Connects to the IMAP server
2. Opens the INBOX folder
3. Searches for unread emails
4. Parses email content
5. Filters emails with "ALERT" in the subject
6. Returns structured email data

## Troubleshooting

### Connection Errors

If you get connection errors:

1. **Check credentials**: Ensure username and password are correct
2. **Check port**: Verify the port matches your email provider
3. **Check SSL**: Enable SSL for secure connections
4. **Gmail users**: Use App Password, not regular password
   - Go to Google Account → Security → 2-Step Verification → App Passwords

### Port Already in Use

If port 3001 is already in use:

```bash
PORT=3002 npm run dev:backend
```

Then update `vite.config.ts` proxy target:
```typescript
proxy: {
  '/api': {
    target: 'http://localhost:3002',
    // ...
  }
}
```

### Module Not Found Errors

If you get module errors, ensure all dependencies are installed:

```bash
npm install
```

## Security Notes

⚠️ **Important**: This backend handles sensitive credentials. In production:

1. Use environment variables for default settings
2. Implement authentication/authorization
3. Use HTTPS for all connections
4. Store credentials securely (encrypted database, not plain text)
5. Implement rate limiting
6. Add request validation

## Development vs Production

**Development:**
- Backend runs on `localhost:3001`
- Frontend proxies API requests via Vite
- CORS enabled for local development

**Production:**
- Deploy backend separately (e.g., Heroku, Railway, AWS)
- Update frontend API URLs to production backend
- Configure CORS for production domain
- Use environment variables for configuration

