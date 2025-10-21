'use client';

import React, { useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import { Role } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

const adminNavItems = [
  { path: '/admin', name: 'Dashboard', icon: 'home' },
  { path: '/admin/upload', name: 'Upload JD', icon: 'upload' },
  { path: '/admin/analytics', name: 'Analytics', icon: 'analytics' },
];


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // This check runs on the client side
    if (!user || user.role !== Role.ADMIN) {
      router.replace('/login?role=admin');
    }
  }, [user, router]);
  
  if (!user || user.role !== Role.ADMIN) {
    // Render a loading state or null while redirecting
    return <div className="flex h-screen bg-neutral-darker items-center justify-center text-white">Authenticating...</div>;
  }

  return (
    <div className="flex h-screen bg-neutral-darker">
      <Sidebar navItems={adminNavItems} />
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* The title is now static per layout or passed differently */}
        <Header title="Admin Panel" /> 
        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
