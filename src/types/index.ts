export type EventType = 'gunshot' | 'chainsaw' | 'vehicle' | 'human' | 'animal';

export interface WildlifeEvent {
  id: string;
  eventType: EventType;
  confidence: number;
  gpsLat: number;
  gpsLong: number;
  timestamp: string;
  nodeId: string;
  imageUrl?: string;
  rawEmailId?: string;
}

export interface Node {
  nodeId: string;
  lastSeen: string;
  status: 'online' | 'offline';
  lastEventType?: EventType;
}

export interface EmailRecord {
  id: string;
  subject: string;
  date: string;
  processed: boolean;
  body?: string;
}

export interface ImapSettings {
  host: string;
  port: number;
  username: string;
  password: string;
  ssl: boolean;
}
