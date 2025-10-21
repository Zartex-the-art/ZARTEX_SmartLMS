'use client';

import React, { useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import { Role } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

const studentNavItems = [
  { path: '/student', name: 'Dashboard', icon: 'home' },
];


export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== Role.STUDENT) {
      router.replace('/login?role=student');
    }
  }, [user, router]);

  if (!user || user.role !== Role.STUDENT) {
    return <div className="flex h-screen bg-neutral-darker items-center justify-center text-white">Authenticating...</div>;
  }

  return (
    <div className="flex h-screen bg-neutral-darker">
      <Sidebar navItems={studentNavItems} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header title="Student Portal" />
        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
