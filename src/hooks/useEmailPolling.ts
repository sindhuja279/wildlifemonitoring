import { useEffect, useRef, useState, useCallback } from 'react';
import { WildlifeEvent } from '@/types';
import { fetchEmailsFromImap, getProcessedEmailIds, markEmailAsProcessed } from '@/services/imapService';
import { emailToWildlifeEvent } from '@/lib/emailParser';
import { toast } from 'sonner';

interface UseEmailPollingOptions {
  enabled?: boolean;
  pollInterval?: number; // in milliseconds
  onNewEvent?: (event: WildlifeEvent) => void;
}

/**
 * Hook to poll IMAP emails and convert them to WildlifeEvents
 */
export function useEmailPolling(options: UseEmailPollingOptions = {}) {
  const {
    enabled = true,
    pollInterval = 30000, // 30 seconds default
    onNewEvent,
  } = options;

  const [isPolling, setIsPolling] = useState(false);
  const [lastPollTime, setLastPollTime] = useState<Date | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const processedEmailsRef = useRef<Set<string>>(new Set());

  // Load processed emails on mount
  useEffect(() => {
    processedEmailsRef.current = getProcessedEmailIds();
  }, []);

  const pollEmails = useCallback(async () => {
    if (!enabled) return;

    setIsPolling(true);
    try {
      const emails = await fetchEmailsFromImap();
      const processedIds = processedEmailsRef.current;
      let newEventsCount = 0;

      for (const email of emails) {
        // Skip if already processed
        if (processedIds.has(email.id) || email.processed) {
          continue;
        }

        // Convert email to WildlifeEvent
        const event = emailToWildlifeEvent(
          email.id,
          email.subject,
          email.body || '',
          email.date
        );

        if (event) {
          // Mark as processed
          markEmailAsProcessed(email.id);
          processedEmailsRef.current.add(email.id);

          // Notify callback
          if (onNewEvent) {
            onNewEvent(event);
          }

          newEventsCount++;
        } else {
          // Not an alert email, but mark as processed to avoid reprocessing
          markEmailAsProcessed(email.id);
          processedEmailsRef.current.add(email.id);
        }
      }

      if (newEventsCount > 0) {
        toast.success(`${newEventsCount} new alert${newEventsCount > 1 ? 's' : ''} received`, {
          description: 'New wildlife events have been added to the dashboard.',
        });
      }

      setLastPollTime(new Date());
    } catch (error) {
      console.error('Error polling emails:', error);
      toast.error('Failed to fetch emails', {
        description: 'Could not connect to email server. Check your IMAP settings.',
      });
    } finally {
      setIsPolling(false);
    }
  }, [enabled, onNewEvent]);

  // Set up polling interval
  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Poll immediately on mount
    pollEmails();

    // Set up interval
    intervalRef.current = setInterval(pollEmails, pollInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [enabled, pollInterval, pollEmails]);

  // Manual poll function
  const manualPoll = () => {
    pollEmails();
  };

  return {
    isPolling,
    lastPollTime,
    manualPoll,
  };
}

