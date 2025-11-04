import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Heart, 
  Search, 
  Building2, 
  Shield, 
  Bot,
  LogOut,
  Menu,
  Activity,
  UserPlus,
  AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { authService } from '@/services/authService';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const currentUser = authService.getCurrentUser();

  const navigationItems = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['donor', 'recipient', 'hospital', 'ngo', 'admin'],
    },
    {
      label: 'Donor Profile',
      href: '/donor-profile',
      icon: Heart,
      roles: ['donor', 'admin'],
    },
    {
      label: 'Find Recipients',
      href: '/recipients',
      icon: Search,
      roles: ['donor', 'hospital', 'ngo', 'admin'],
    },
    {
      label: 'Emergency Requests',
      href: '/emergency',
      icon: AlertTriangle,
      roles: ['donor', 'hospital', 'ngo', 'admin'],
    },
    {
      label: 'Hospital Panel',
      href: '/hospital',
      icon: Building2,
      roles: ['hospital', 'admin'],
    },
    {
      label: 'Manage Users',
      href: '/users',
      icon: Users,
      roles: ['admin'],
    },
    {
      label: 'Admin Panel',
      href: '/admin',
      icon: Shield,
      roles: ['admin'],
    },
    {
      label: 'AI Insights',
      href: '/ai-insights',
      icon: Bot,
      roles: ['hospital', 'ngo', 'admin'],
    },
  ];

  const filteredItems = navigationItems.filter(item => 
    currentUser && item.roles.includes(currentUser.role)
  );

  const handleLogout = () => {
    authService.logout();
    window.location.href = '/login';
  };

  return (
    <div className={cn(
      "bg-card border-r border-border transition-all duration-300 flex flex-col h-full",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className={cn("flex items-center gap-2", isCollapsed && "justify-center")}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Activity className="w-4 h-4 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="font-semibold text-sm">BloodBank AI</h1>
              <p className="text-xs text-muted-foreground">Management System</p>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-2"
        >
          <Menu className="w-4 h-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {filteredItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground",
                isCollapsed && "justify-center px-2"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="p-2 border-t border-border">
        {!isCollapsed && currentUser && (
          <div className="px-3 py-2 mb-2">
            <p className="text-sm font-medium truncate">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{currentUser.role}</p>
          </div>
        )}
        
        <Button
          variant="ghost"
          onClick={handleLogout}
          className={cn(
            "w-full justify-start gap-3 text-sm font-medium",
            "hover:bg-destructive hover:text-destructive-foreground",
            isCollapsed && "justify-center px-2"
          )}
        >
          <LogOut className="w-4 h-4" />
          {!isCollapsed && <span>Logout</span>}
        </Button>
      </div>
    </div>
  );
}