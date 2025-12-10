import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { WildlifeEvent, EventType } from '@/types';

interface AlertMapProps {
  events: WildlifeEvent[];
  className?: string;
}

const markerColors: Record<EventType, string> = {
  gunshot: '#ef4444',
  chainsaw: '#f97316',
  vehicle: '#3b82f6',
  human: '#22c55e',
  animal: '#16a34a',
};

function createCustomIcon(type: EventType) {
  const color = markerColors[type];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="32" height="32">
      <circle cx="12" cy="12" r="10" fill="${color}" opacity="0.2"/>
      <circle cx="12" cy="12" r="6" fill="${color}"/>
    </svg>
  `;
  
  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
}

// Bandipur Tiger Reserve coordinates
const BANDIPUR_CENTER: [number, number] = [11.6690, 76.6330];
const DEFAULT_ZOOM = 12;

export function AlertMap({ events, className }: AlertMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map centered on Bandipur Tiger Reserve
    const map = L.map(mapRef.current, {
      center: BANDIPUR_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
    });

    // Add tile layer with a nature-friendly style
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add markers for each event
    events.forEach((event) => {
      const marker = L.marker([event.gpsLat, event.gpsLong], {
        icon: createCustomIcon(event.eventType),
      });

      const popupContent = `
        <div class="p-2">
          <p class="font-semibold capitalize">${event.eventType}</p>
          <p class="text-sm text-gray-600">Node: ${event.nodeId}</p>
          <p class="text-sm text-gray-600">Confidence: ${Math.round(event.confidence * 100)}%</p>
          <p class="text-sm text-gray-600">${new Date(event.timestamp).toLocaleString()}</p>
        </div>
      `;

      marker.bindPopup(popupContent);
      marker.addTo(map);
    });
  }, [events]);

  return (
    <div 
      ref={mapRef} 
      className={className}
      style={{ height: '100%', minHeight: '400px' }}
    />
  );
}
