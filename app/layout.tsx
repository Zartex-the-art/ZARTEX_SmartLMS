import React from 'react';
import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export const metadata = {
  title: 'SmartLMS by ZARTEX',
  description: 'AI-powered Learning Management System for Job-Ready Students',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-light dark:bg-neutral-darker text-gray-900 dark:text-gray-100">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
