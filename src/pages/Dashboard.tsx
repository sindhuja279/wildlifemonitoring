import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { AlertCard } from '@/components/dashboard/AlertCard';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { AlertMap } from '@/components/dashboard/AlertMap';
import { mockEvents as initialEvents, mockNodes } from '@/data/mockData';
import { Bell, AlertTriangle, Cpu, Activity, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WildlifeEvent } from '@/types';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useEmailPolling } from '@/hooks/useEmailPolling';
import { getImapSettings } from '@/services/imapService';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function Dashboard() {
  const [events, setEvents] = useState<WildlifeEvent[]>(initialEvents);
  const [emailPollingEnabled, setEmailPollingEnabled] = useState(false);

  // Check if IMAP settings are configured
  useEffect(() => {
    const settings = getImapSettings();
    setEmailPollingEnabled(!!(settings?.host && settings?.username && settings?.password));
  }, []);

  // Set up email polling
  const { isPolling, manualPoll } = useEmailPolling({
    enabled: emailPollingEnabled,
    pollInterval: 30000, // Poll every 30 seconds
    onNewEvent: (newEvent) => {
      // Add new event to the list (prepend to show newest first)
      setEvents((prev) => [newEvent, ...prev]);
    },
  });

  const todayEvents = events.filter((e) => {
    const eventDate = new Date(e.timestamp);
    const today = new Date();
    return eventDate.toDateString() === today.toDateString();
  });

  const criticalEvents = events.filter(
    (e) => e.eventType === 'gunshot' || e.eventType === 'chainsaw'
  );

  const onlineNodes = mockNodes.filter((n) => n.status === 'online');

  const handleDeleteAlert = (id: string) => {
    setEvents(events.filter((e) => e.id !== id));
    toast.success('Alert deleted', {
      description: 'The alert has been removed from the feed.',
    });
  };

  const handleClearAllAlerts = () => {
    setEvents([]);
    toast.success('All alerts cleared', {
      description: 'The alert feed has been emptied.',
    });
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-serif font-medium text-foreground">
              Dashboard
            </h1>
            <p className="mt-1 text-muted-foreground">
              Real-time wildlife monitoring overview
            </p>
          </div>
          <div className="flex items-center gap-3">
            {emailPollingEnabled && (
              <Button
                variant="outline"
                size="sm"
                onClick={manualPoll}
                disabled={isPolling}
                className="gap-2"
              >
                {isPolling ? (
                  <>
                    <Activity className="h-4 w-4 animate-spin" />
                    Polling...
                  </>
                ) : (
                  <>
                    <Activity className="h-4 w-4" />
                    Refresh
                  </>
                )}
              </Button>
            )}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium">
                {emailPollingEnabled ? 'Live Monitoring (IMAP)' : 'Live Monitoring'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Alerts"
            value={events.length}
            subtitle="All recorded events"
            icon={Bell}
            variant="primary"
            index={0}
          />
          <StatsCard
            title="Critical Alerts"
            value={criticalEvents.length}
            subtitle="Gunshots & Chainsaws"
            icon={AlertTriangle}
            variant="warning"
            index={1}
          />
          <StatsCard
            title="Active Nodes"
            value={`${onlineNodes.length}/${mockNodes.length}`}
            subtitle="Currently online"
            icon={Cpu}
            variant="success"
            index={2}
          />
          <StatsCard
            title="Detection Rate"
            value="94%"
            subtitle="Last 24 hours"
            icon={Activity}
            index={3}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-2 glass-card p-4"
          >
            <h2 className="text-lg font-serif font-medium mb-4">Alert Locations - Bandipur Tiger Reserve</h2>
            <div className="h-[450px] rounded-xl overflow-hidden">
              <AlertMap events={events} />
            </div>
          </motion.div>

          {/* Live Alerts Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass-card p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-serif font-medium">Live Alerts</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {events.length} total
                </span>
                {events.length > 0 && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Clear all alerts?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will remove all {events.length} alerts from the feed. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearAllAlerts} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                          Clear All
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </div>
            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-2">
              <AnimatePresence mode="popLayout">
                {events.length > 0 ? (
                  events.map((event, index) => (
                    <AlertCard 
                      key={event.id} 
                      event={event} 
                      index={index}
                      onDelete={handleDeleteAlert}
                    />
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-muted-foreground"
                  >
                    <Bell className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p>No alerts to display</p>
                    <p className="text-sm">New alerts will appear here</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}
