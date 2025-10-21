
import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Role } from '../types';
import { useAuth } from '../hooks/useAuth';

const adminNavItems = [
  { path: '/admin', name: 'Dashboard', icon: 'home' },
  { path: '/admin/upload', name: 'Upload JD', icon: 'upload' },
  { path: '/admin/analytics', name: 'Analytics', icon: 'analytics' },
  // { path: '/admin/settings', name: 'Settings', icon: 'settings' },
];

const studentNavItems = [
  { path: '/student', name: 'Dashboard', icon: 'home' },
  // Add other student nav items here if needed
];


interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title }) => {
    const { user } = useAuth();
    const navItems = user?.role === Role.ADMIN ? adminNavItems : studentNavItems;

  return (
    <div className="flex h-screen bg-neutral-darker">
      <Sidebar navItems={navItems} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} />
        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
