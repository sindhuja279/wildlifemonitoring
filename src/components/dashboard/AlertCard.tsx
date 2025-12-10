import { WildlifeEvent } from '@/types';
import { AlertBadge } from './AlertBadge';
import { MapPin, Clock, Cpu, TrendingUp, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface AlertCardProps {
  event: WildlifeEvent;
  index?: number;
  onDelete?: (id: string) => void;
}

export function AlertCard({ event, index = 0, onDelete }: AlertCardProps) {
  const formattedTime = format(new Date(event.timestamp), 'MMM d, h:mm a');
  const confidencePercent = Math.round(event.confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="glass-card p-4 hover:shadow-lg transition-all duration-300 group"
    >
      <div className="flex gap-4">
        {/* Thumbnail */}
        {event.imageUrl && (
          <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted relative">
            <img
              src={event.imageUrl}
              alt={event.eventType}
              className="h-full w-full object-cover"
              onError={(e) => {
                // Log error for debugging
                console.warn('Failed to load image:', event.imageUrl);
                // Hide image on error
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                // Show placeholder
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = '<div class="h-full w-full flex items-center justify-center text-muted-foreground text-xs">No Image</div>';
                }
              }}
              onLoad={() => {
                console.log('Image loaded successfully:', event.imageUrl);
              }}
              loading="lazy"
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <AlertBadge type={event.eventType} />
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" />
                <span className="font-medium">{confidencePercent}%</span>
              </div>
              {onDelete && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => onDelete(event.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span>{formattedTime}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Cpu className="h-3.5 w-3.5" />
              <span>{event.nodeId}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span className="truncate">
                {event.gpsLat.toFixed(4)}, {event.gpsLong.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
