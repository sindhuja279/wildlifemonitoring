import { WildlifeEvent, Node, EmailRecord } from '@/types';

// Events around Bandipur Tiger Reserve area
export const mockEvents: WildlifeEvent[] = [
  {
    id: '1',
    eventType: 'gunshot',
    confidence: 0.97,
    gpsLat: 11.6720,
    gpsLong: 76.6350,
    timestamp: '2025-02-12T10:22:10Z',
    nodeId: 'SFU_01',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=400',
  },
  {
    id: '2',
    eventType: 'animal',
    confidence: 0.92,
    gpsLat: 11.6650,
    gpsLong: 76.6400,
    timestamp: '2025-02-12T09:45:30Z',
    nodeId: 'SFU_02',
    imageUrl: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=400',
  },
  {
    id: '3',
    eventType: 'chainsaw',
    confidence: 0.88,
    gpsLat: 11.6780,
    gpsLong: 76.6280,
    timestamp: '2025-02-12T08:15:00Z',
    nodeId: 'SFU_03',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400',
  },
  {
    id: '4',
    eventType: 'vehicle',
    confidence: 0.95,
    gpsLat: 11.6700,
    gpsLong: 76.6450,
    timestamp: '2025-02-12T07:30:45Z',
    nodeId: 'SFU_01',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
  {
    id: '5',
    eventType: 'human',
    confidence: 0.89,
    gpsLat: 11.6620,
    gpsLong: 76.6320,
    timestamp: '2025-02-11T22:10:00Z',
    nodeId: 'SFU_04',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
  },
  {
    id: '6',
    eventType: 'animal',
    confidence: 0.94,
    gpsLat: 11.6750,
    gpsLong: 76.6500,
    timestamp: '2025-02-11T18:30:00Z',
    nodeId: 'SFU_02',
    imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400',
  },
  {
    id: '7',
    eventType: 'gunshot',
    confidence: 0.91,
    gpsLat: 11.6580,
    gpsLong: 76.6250,
    timestamp: '2025-02-11T14:20:00Z',
    nodeId: 'SFU_03',
    imageUrl: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=400',
  },
  {
    id: '8',
    eventType: 'animal',
    confidence: 0.96,
    gpsLat: 11.6800,
    gpsLong: 76.6380,
    timestamp: '2025-02-11T11:45:00Z',
    nodeId: 'SFU_01',
    imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400',
  },
];

export const mockNodes: Node[] = [
  {
    nodeId: 'SFU_01',
    lastSeen: '2025-02-12T10:22:10Z',
    status: 'online',
    lastEventType: 'gunshot',
  },
  {
    nodeId: 'SFU_02',
    lastSeen: '2025-02-12T09:45:30Z',
    status: 'online',
    lastEventType: 'animal',
  },
  {
    nodeId: 'SFU_03',
    lastSeen: '2025-02-12T08:15:00Z',
    status: 'online',
    lastEventType: 'chainsaw',
  },
  {
    nodeId: 'SFU_04',
    lastSeen: '2025-02-11T22:10:00Z',
    status: 'offline',
    lastEventType: 'human',
  },
];

export const mockEmails: EmailRecord[] = [
  {
    id: 'email_1',
    subject: 'ALERT: gunshot',
    date: '2025-02-12T10:22:10Z',
    processed: true,
  },
  {
    id: 'email_2',
    subject: 'ALERT: animal',
    date: '2025-02-12T09:45:30Z',
    processed: true,
  },
  {
    id: 'email_3',
    subject: 'ALERT: chainsaw',
    date: '2025-02-12T08:15:00Z',
    processed: true,
  },
];
