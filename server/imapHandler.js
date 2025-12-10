import Imap from 'imap';
import { simpleParser } from 'mailparser';

/**
 * Test IMAP connection
 */
export function testImapConnection(settings) {
  return new Promise((resolve) => {
    const imap = new Imap({
      user: settings.username,
      password: settings.password,
      host: settings.host,
      port: settings.port || 993,
      tls: settings.ssl !== false,
      tlsOptions: { rejectUnauthorized: false },
    });

    let resolved = false;

    const timeout = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        imap.end();
        resolve(false);
      }
    }, 10000); // 10 second timeout

    imap.once('ready', () => {
      if (!resolved) {
        resolved = true;
        clearTimeout(timeout);
        imap.end();
        resolve(true);
      }
    });

    imap.once('error', (err) => {
      if (!resolved) {
        resolved = true;
        clearTimeout(timeout);
        console.error('IMAP connection error:', err);
        resolve(false);
      }
    });

    imap.connect();
  });
}

/**
 * Fetch emails from IMAP server
 */
export function fetchEmails(settings) {
  return new Promise((resolve, reject) => {
    const imap = new Imap({
      user: settings.username,
      password: settings.password,
      host: settings.host,
      port: settings.port || 993,
      tls: settings.ssl !== false,
      tlsOptions: { rejectUnauthorized: false },
    });

    const emails = [];
    let openBox = null;

    imap.once('ready', () => {
      imap.openBox('INBOX', false, (err, box) => {
        if (err) {
          imap.end();
          return reject(err);
        }

        openBox = box;

        // Search for unread emails or all emails (you can customize this)
        imap.search(['UNSEEN'], (err, results) => {
          if (err) {
            imap.end();
            return reject(err);
          }

          if (!results || results.length === 0) {
            imap.end();
            return resolve([]);
          }

          // Fetch emails
          const fetch = imap.fetch(results, {
            bodies: '',
            struct: true,
          });

          let emailCount = 0;
          const totalEmails = results.length;

          fetch.on('message', (msg, seqno) => {
            let emailData = {
              id: null,
              subject: '',
              date: '',
              body: '',
              from: '',
            };

            msg.on('body', (stream, info) => {
              simpleParser(stream, (err, parsed) => {
                if (err) {
                  console.error('Error parsing email:', err);
                  emailCount++;
                  if (emailCount >= totalEmails) {
                    imap.end();
                    resolve(emails);
                  }
                  return;
                }

                emailData.id = parsed.messageId || `email_${seqno}_${Date.now()}`;
                emailData.subject = parsed.subject || '';
                emailData.date = parsed.date ? parsed.date.toISOString() : new Date().toISOString();
                // Prefer text over HTML, but use HTML if text is not available
                // Also extract image URLs from HTML if present
                emailData.body = parsed.text || '';
                if (!emailData.body && parsed.html) {
                  // Convert HTML to text for parsing, but also try to extract image URLs
                  emailData.body = parsed.html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
                  // Try to extract image URLs from HTML
                  const imgMatches = parsed.html.match(/<img[^>]+src=["']([^"']+)["']/gi);
                  if (imgMatches && imgMatches.length > 0) {
                    const imgSrc = imgMatches[0].match(/src=["']([^"']+)["']/i);
                    if (imgSrc && imgSrc[1]) {
                      // Add image URL to body if not already present
                      if (!emailData.body.includes('imageUrl') && !emailData.body.includes('Image:')) {
                        emailData.body += `\nImage: ${imgSrc[1]}`;
                      }
                    }
                  }
                }
                emailData.from = parsed.from ? (parsed.from.text || parsed.from.value[0]?.address || '') : '';

                // Only process emails with "ALERT" in subject
                if (emailData.subject && emailData.subject.toUpperCase().includes('ALERT')) {
                  emails.push({
                    id: emailData.id,
                    subject: emailData.subject,
                    date: emailData.date,
                    processed: false,
                    body: emailData.body,
                  });
                }

                emailCount++;
                if (emailCount >= totalEmails) {
                  imap.end();
                  resolve(emails);
                }
              });
            });

            msg.once('attributes', (attrs) => {
              const uid = attrs.uid;
              // You can use uid for marking emails as read if needed
            });
          });

          fetch.once('error', (err) => {
            console.error('Fetch error:', err);
            imap.end();
            reject(err);
          });

          fetch.once('end', () => {
            // If all emails were processed, resolve
            if (emailCount >= totalEmails) {
              imap.end();
              resolve(emails);
            }
          });
        });
      });
    });

    imap.once('error', (err) => {
      console.error('IMAP error:', err);
      reject(err);
    });

    imap.once('end', () => {
      // Connection ended
    });

    imap.connect();
  });
}

/**
 * Connect to IMAP (helper function)
 */
export function connectToImap(settings) {
  return new Promise((resolve, reject) => {
    const imap = new Imap({
      user: settings.username,
      password: settings.password,
      host: settings.host,
      port: settings.port || 993,
      tls: settings.ssl !== false,
      tlsOptions: { rejectUnauthorized: false },
    });

    imap.once('ready', () => {
      resolve(imap);
    });

    imap.once('error', (err) => {
      reject(err);
    });

    imap.connect();
  });
}

