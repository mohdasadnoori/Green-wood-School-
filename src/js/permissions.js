import { APP_CONFIG } from './config.js';

export const ROLES = Object.freeze({
  DIRECTOR: 'director',
  PRINCIPAL: 'principal',
  TEACHER: 'teacher',
  STUDENT: 'student'
});

export const ROLE_NAV = Object.freeze({
  director: [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'activity', label: 'Analytics', icon: '📊' },
    { id: 'notifications', label: 'Alerts', icon: '🔔' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ],
  principal: [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'activity', label: 'Approvals', icon: '✅' },
    { id: 'notifications', label: 'Alerts', icon: '🔔' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ],
  teacher: [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'activity', label: 'Classes', icon: '📚' },
    { id: 'notifications', label: 'Alerts', icon: '🔔' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ],
  student: [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'activity', label: 'Homework', icon: '📝' },
    { id: 'notifications', label: 'Alerts', icon: '🔔' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ]
});

export function getDashboardPath(role) {
  return APP_CONFIG.roleRoutes[role] || '/index.html';
}

export function canAccessDashboard(profile, expectedRole) {
  if (!profile || !profile.role) return false;
  if (profile.role !== expectedRole) return false;
  if (profile.account_status && profile.account_status !== 'active') return false;
  return true;
}
