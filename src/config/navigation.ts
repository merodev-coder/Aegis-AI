import type { UserRole, NavItem } from '@/types';

export const navigationItems: NavItem[] = [
  { 
    id: 'overview', 
    label: 'Threat Overview', 
    icon: 'overview', 
    path: '/overview', 
    roles: ['admin', 'soc', 'user'] 
  },
  { 
    id: 'scanner', 
    label: 'AI Log Scanner', 
    icon: 'scanner', 
    path: '/scanner', 
    roles: ['admin', 'soc', 'user'] 
  },
  { 
    id: 'threats', 
    label: 'Vulnerability Encyclopedia', 
    icon: 'threats', 
    path: '/threats', 
    roles: ['admin', 'soc', 'user'] 
  },
  { 
    id: 'ai_stats', 
    label: 'Model Performance', 
    icon: 'ai_stats', 
    path: '/analytics', 
    roles: ['admin', 'soc'] 
  },
  { 
    id: 'logs', 
    label: 'Logs History', 
    icon: 'logs', 
    path: '/logs', 
    roles: ['admin', 'soc', 'user'] 
  },
];

export function getNavItemsForRole(role: UserRole): NavItem[] {
  return navigationItems.filter((item) => item.roles.includes(role));
}