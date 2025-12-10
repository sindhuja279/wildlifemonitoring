import { WildlifeEvent, EventType } from '@/types';

/**
 * Parses email subject to extract event type
 * Expected format: "ALERT: <eventType>" or "ALERT <eventType>"
 */
export function parseEventTypeFromSubject(subject: string): EventType | null {
  const normalizedSubject = subject.toLowerCase().trim();
  
  // Check for "ALERT:" prefix
  if (!normalizedSubject.includes('alert')) {
    return null;
  }

  // Extract event type from subject
  const eventTypes: EventType[] = ['gunshot', 'chainsaw', 'vehicle', 'human', 'animal'];
  
  for (const eventType of eventTypes) {
    if (normalizedSubject.includes(eventType)) {
      return eventType;
    }
  }

  return null;
}

/**
 * Parses email body to extract structured data
 * Expected formats:
 * - JSON format: { "eventType": "...", "gpsLat": 11.67, "gpsLong": 76.63, ... }
 * - Text format with key-value pairs
 */
export function parseEmailBody(body: string): Partial<WildlifeEvent> {
  const data: Partial<WildlifeEvent> = {};

  // Try to parse as JSON first
  try {
    const jsonData = JSON.parse(body);
    if (jsonData.eventType) data.eventType = jsonData.eventType;
    if (jsonData.gpsLat !== undefined) data.gpsLat = parseFloat(jsonData.gpsLat);
    if (jsonData.gpsLong !== undefined) data.gpsLong = parseFloat(jsonData.gpsLong);
    if (jsonData.confidence !== undefined) data.confidence = parseFloat(jsonData.confidence);
    if (jsonData.nodeId) data.nodeId = jsonData.nodeId;
    if (jsonData.timestamp) data.timestamp = jsonData.timestamp;
    if (jsonData.imageUrl) {
      // Clean and validate image URL
      let imageUrl = String(jsonData.imageUrl).trim();
      // Remove quotes if present
      imageUrl = imageUrl.replace(/^["']|["']$/g, '');
      // Validate it's a proper URL
      if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
        data.imageUrl = imageUrl;
      }
    }
    return data;
  } catch {
    // Not JSON, try text parsing
  }

  // Parse text format with common patterns
  const lines = body.split('\n').map(line => line.trim()).filter(line => line);

  for (const line of lines) {
    // GPS coordinates: "GPS: 11.6720, 76.6350" or "Lat: 11.67 Long: 76.63"
    const gpsMatch = line.match(/(?:gps|coordinates?|location)[:\s]+([\d.]+)[,\s]+([\d.]+)/i);
    if (gpsMatch) {
      data.gpsLat = parseFloat(gpsMatch[1]);
      data.gpsLong = parseFloat(gpsMatch[2]);
      continue;
    }

    // Latitude: "Lat: 11.67" or "Latitude: 11.67"
    const latMatch = line.match(/(?:lat|latitude)[:\s]+([\d.]+)/i);
    if (latMatch && !data.gpsLat) {
      data.gpsLat = parseFloat(latMatch[1]);
      continue;
    }

    // Longitude: "Long: 76.63" or "Longitude: 76.63"
    const longMatch = line.match(/(?:long|lng|longitude)[:\s]+([\d.]+)/i);
    if (longMatch && !data.gpsLong) {
      data.gpsLong = parseFloat(longMatch[1]);
      continue;
    }

    // Confidence: "Confidence: 0.95" or "Conf: 95%"
    const confMatch = line.match(/(?:confidence|conf)[:\s]+([\d.]+)/i);
    if (confMatch) {
      let conf = parseFloat(confMatch[1]);
      // If > 1, assume it's a percentage (e.g., 95 -> 0.95)
      if (conf > 1) conf = conf / 100;
      data.confidence = Math.min(1, Math.max(0, conf));
      continue;
    }

    // Node ID: "Node: SFU_01" or "NodeID: SFU_01"
    const nodeMatch = line.match(/(?:node|nodeid|node_id)[:\s]+([A-Z0-9_]+)/i);
    if (nodeMatch) {
      data.nodeId = nodeMatch[1].toUpperCase();
      continue;
    }

    // Timestamp: "Time: 2025-02-12T10:22:10Z" or "Timestamp: ..."
    const timeMatch = line.match(/(?:time|timestamp|date)[:\s]+([\dT:\-Z]+)/i);
    if (timeMatch) {
      data.timestamp = timeMatch[1];
      continue;
    }

    // Image URL: "Image: https://..." or "ImageURL: ..." or "imageUrl": "..."
    const imageMatch = line.match(/(?:image|imageurl|image_url)[:\s]+(https?:\/\/[^\s"'<>]+)/i);
    if (imageMatch) {
      // Clean up the URL (remove trailing punctuation, quotes, etc.)
      let url = imageMatch[1].trim();
      // Remove trailing punctuation that might have been captured
      url = url.replace(/[.,;!?]+$/, '');
      // Remove quotes if present
      url = url.replace(/^["']|["']$/g, '');
      data.imageUrl = url;
      continue;
    }
  }

  return data;
}

/**
 * Converts an email to a WildlifeEvent
 */
export function emailToWildlifeEvent(
  emailId: string,
  subject: string,
  body: string,
  date: string
): WildlifeEvent | null {
  // Extract event type from subject
  const eventType = parseEventTypeFromSubject(subject);
  if (!eventType) {
    return null; // Not an alert email
  }

  // Parse body for additional data
  const bodyData = parseEmailBody(body);

  // Validate required fields
  if (!bodyData.gpsLat || !bodyData.gpsLong) {
    console.warn(`Email ${emailId} missing GPS coordinates`);
    // Use default coordinates (Bandipur Tiger Reserve) if missing
    bodyData.gpsLat = bodyData.gpsLat || 11.6690;
    bodyData.gpsLong = bodyData.gpsLong || 76.6330;
  }

  // Create event
  const event: WildlifeEvent = {
    id: `email_${emailId}_${Date.now()}`,
    eventType,
    confidence: bodyData.confidence ?? 0.85,
    gpsLat: bodyData.gpsLat!,
    gpsLong: bodyData.gpsLong!,
    timestamp: bodyData.timestamp || date || new Date().toISOString(),
    nodeId: bodyData.nodeId || 'UNKNOWN',
    imageUrl: bodyData.imageUrl,
    rawEmailId: emailId,
  };

  // Debug logging
  if (bodyData.imageUrl) {
    console.log('Parsed imageUrl from email:', bodyData.imageUrl);
  } else {
    console.log('No imageUrl found in email body');
  }

  return event;
}

/**
 * Example email formats supported:
 * 
 * Format 1 (JSON):
 * Subject: "ALERT: gunshot"
 * Body: {"eventType":"gunshot","gpsLat":11.6720,"gpsLong":76.6350,"confidence":0.97,"nodeId":"SFU_01","timestamp":"2025-02-12T10:22:10Z"}
 * 
 * Format 2 (Text):
 * Subject: "ALERT: animal"
 * Body: 
 * GPS: 11.6650, 76.6400
 * Confidence: 0.92
 * Node: SFU_02
 * Time: 2025-02-12T09:45:30Z
 * 
 * Format 3 (Mixed):
 * Subject: "ALERT chainsaw"
 * Body:
 * Lat: 11.6780
 * Long: 76.6280
 * Conf: 88%
 * NodeID: SFU_03
 */

