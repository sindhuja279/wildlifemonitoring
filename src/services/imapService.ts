import { ImapSettings, EmailRecord } from '@/types';

const STORAGE_KEY = 'wildguard_imap_settings';
const PROCESSED_EMAILS_KEY = 'wildguard_processed_emails';

/**
 * Get IMAP settings from localStorage
 */
export function getImapSettings(): ImapSettings | null {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;
  
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

/**
 * Get list of processed email IDs
 */
export function getProcessedEmailIds(): Set<string> {
  const saved = localStorage.getItem(PROCESSED_EMAILS_KEY);
  if (!saved) return new Set();
  
  try {
    const ids = JSON.parse(saved);
    return new Set(ids);
  } catch {
    return new Set();
  }
}

/**
 * Mark email as processed
 */
export function markEmailAsProcessed(emailId: string): void {
  const processed = getProcessedEmailIds();
  processed.add(emailId);
  localStorage.setItem(PROCESSED_EMAILS_KEY, JSON.stringify(Array.from(processed)));
}

/**
 * Fetch emails from IMAP server via backend API
 * In production, this would call your backend API endpoint
 */
export async function fetchEmailsFromImap(): Promise<EmailRecord[]> {
  const settings = getImapSettings();
  
  if (!settings || !settings.host || !settings.username || !settings.password) {
    return [];
  }

  try {
    // Call backend API
    const response = await fetch('/api/imap/fetch', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(settings),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const emails = await response.json();
    return emails;
  } catch (error) {
    console.error('Error fetching emails from IMAP:', error);
    return [];
  }
}


/**
 * Test IMAP connection
 */
export async function testImapConnection(settings: ImapSettings): Promise<boolean> {
  try {
    // Call backend API to test connection
    const response = await fetch('/api/imap/test', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(settings),
    });

    if (!response.ok) {
      return false;
    }

    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error('Error testing IMAP connection:', error);
    return false;
  }
}

/**
 * Clear processed emails list (useful for testing)
 */
export function clearProcessedEmails(): void {
  localStorage.removeItem(PROCESSED_EMAILS_KEY);
}

