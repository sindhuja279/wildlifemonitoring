import { EventType } from '@/types';
import { cn } from '@/lib/utils';
import { Crosshair, TreeDeciduous, Truck, User, PawPrint } from 'lucide-react';

interface AlertBadgeProps {
  type: EventType;
  className?: string;
}

const config: Record<EventType, { icon: typeof Crosshair; label: string; className: string }> = {
  gunshot: {
    icon: Crosshair,
    label: 'Gunshot',
    className: 'alert-badge-gunshot',
  },
  chainsaw: {
    icon: TreeDeciduous,
    label: 'Chainsaw',
    className: 'alert-badge-chainsaw',
  },
  vehicle: {
    icon: Truck,
    label: 'Vehicle',
    className: 'alert-badge-vehicle',
  },
  human: {
    icon: User,
    label: 'Human',
    className: 'alert-badge-human',
  },
  animal: {
    icon: PawPrint,
    label: 'Animal',
    className: 'alert-badge-animal',
  },
};

export function AlertBadge({ type, className }: AlertBadgeProps) {
  const { icon: Icon, label, className: badgeClass } = config[type];

  return (
    <span className={cn('alert-badge', badgeClass, className)}>
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}
