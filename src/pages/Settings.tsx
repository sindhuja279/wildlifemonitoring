import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { motion } from 'framer-motion';
import { Mail, Server, Lock, RefreshCw, Check, AlertCircle, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { ImapSettings } from '@/types';
import { testImapConnection } from '@/services/imapService';

const STORAGE_KEY = 'wildguard_imap_settings';

export default function Settings() {
  const [settings, setSettings] = useState<ImapSettings>({
    host: '',
    port: 993,
    username: '',
    password: '',
    ssl: true,
  });
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings(parsed);
      } catch (e) {
        console.error('Failed to parse saved settings');
      }
    }
  }, []);

  const handleChange = (field: keyof ImapSettings, value: string | number | boolean) => {
    setSettings({ ...settings, [field]: value });
    setHasChanges(true);
  };

  const validateSettings = (): boolean => {
    if (!settings.host.trim()) {
      toast.error('IMAP Host is required');
      return false;
    }
    if (!settings.username.trim()) {
      toast.error('Username is required');
      return false;
    }
    if (!settings.password.trim()) {
      toast.error('Password is required');
      return false;
    }
    if (settings.port < 1 || settings.port > 65535) {
      toast.error('Port must be between 1 and 65535');
      return false;
    }
    return true;
  };

  const handleTestConnection = async () => {
    if (!validateSettings()) return;

    setIsTesting(true);
    try {
      const success = await testImapConnection(settings);
      setIsTesting(false);
      
      if (success) {
        toast.success('Connection successful!', {
          description: 'IMAP connection test passed. Save settings to enable email polling.',
        });
      } else {
        toast.error('Connection failed', {
          description: 'Could not connect to IMAP server. Please check your settings.',
        });
      }
    } catch (error) {
      setIsTesting(false);
      toast.error('Connection error', {
        description: error instanceof Error ? error.message : 'Failed to test connection.',
      });
    }
  };

  const handleSave = async () => {
    if (!validateSettings()) return;

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    
    setIsSaving(false);
    setHasChanges(false);
    toast.success('Settings saved!', {
      description: 'IMAP configuration has been stored locally.',
    });
  };

  const handleClearSettings = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSettings({
      host: '',
      port: 993,
      username: '',
      password: '',
      ssl: true,
    });
    setHasChanges(false);
    toast.success('Settings cleared', {
      description: 'All IMAP settings have been removed.',
    });
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-serif font-medium text-foreground">
            IMAP Settings
          </h1>
          <p className="mt-1 text-muted-foreground">
            Configure your email server for alert ingestion
          </p>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 flex items-start gap-4"
        >
          <div className="h-10 w-10 rounded-xl bg-info/10 flex items-center justify-center flex-shrink-0">
            <Mail className="h-5 w-5 text-info" />
          </div>
          <div>
            <h3 className="font-medium mb-1">How it works</h3>
            <p className="text-sm text-muted-foreground">
              The system polls your IMAP inbox every 20-30 seconds for new alert emails. 
              Each email with subject "ALERT: &lt;eventType&gt;" will be parsed and displayed on the dashboard.
            </p>
          </div>
        </motion.div>

        {/* Settings Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 space-y-6"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <Server className="h-5 w-5 text-muted-foreground" />
            <h2 className="font-medium">Server Configuration</h2>
          </div>

          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="host">IMAP Host *</Label>
                <Input
                  id="host"
                  placeholder="imap.gmail.com"
                  value={settings.host}
                  onChange={(e) => handleChange('host', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="port">Port *</Label>
                <Input
                  id="port"
                  type="number"
                  placeholder="993"
                  min={1}
                  max={65535}
                  value={settings.port}
                  onChange={(e) => handleChange('port', parseInt(e.target.value) || 993)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Username / Email *</Label>
              <Input
                id="username"
                type="email"
                placeholder="alerts@example.com"
                value={settings.username}
                onChange={(e) => handleChange('username', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password / App Password *</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••••••"
                value={settings.password}
                onChange={(e) => handleChange('password', e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                For Gmail, use an App Password instead of your regular password.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="ssl">Use SSL/TLS</Label>
              </div>
              <Switch
                id="ssl"
                checked={settings.ssl}
                onCheckedChange={(checked) => handleChange('ssl', checked)}
              />
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-between"
        >
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleTestConnection}
              disabled={isTesting}
              className="gap-2"
            >
              {isTesting ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              Test Connection
            </Button>
            <Button
              variant="ghost"
              onClick={handleClearSettings}
              className="text-destructive hover:text-destructive"
            >
              Clear All
            </Button>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={isSaving || !hasChanges} 
            className="gap-2"
          >
            {isSaving ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Settings
          </Button>
        </motion.div>

        {/* Backend Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-success/10 border border-success/20"
        >
          <AlertCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground">IMAP Backend Ready</p>
            <p className="text-muted-foreground mt-1">
              The backend server is configured and ready to connect to IMAP servers. 
              Make sure to start the backend server with <code className="text-xs bg-muted px-1 rounded">npm run dev:backend</code> or <code className="text-xs bg-muted px-1 rounded">npm run dev:all</code>.
              The system will automatically poll your IMAP inbox every 30 seconds for new alert emails with subject "ALERT: &lt;eventType&gt;".
            </p>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
}
