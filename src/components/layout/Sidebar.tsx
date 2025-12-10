import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, TreePine, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/about', icon: Users, label: 'About Us' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-sidebar-border">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-primary/20">
            <TreePine className="h-6 w-6 text-sidebar-primary" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-medium text-sidebar-foreground">
              WildGuard
            </h1>
            <p className="text-xs text-sidebar-foreground/50">Wildlife Monitor</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  'nav-link',
                  isActive && 'nav-link-active'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Settings */}
        <div className="px-4 py-4 border-t border-sidebar-border">
          <NavLink
            to="/settings"
            className={cn(
              'nav-link',
              location.pathname === '/settings' && 'nav-link-active'
            )}
          >
            <Settings className="h-5 w-5" />
            <span>IMAP Settings</span>
          </NavLink>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/40">
            BMS College of Engineering
          </p>
          <p className="text-xs text-sidebar-foreground/40">
            Dept. of CS&E
          </p>
        </div>
      </div>
    </aside>
  );
}
