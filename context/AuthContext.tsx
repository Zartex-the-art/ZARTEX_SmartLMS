'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User, Role } from '../types';
import { ADMIN_USER, STUDENT_USER } from '../constants';

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: Role) => {
    // In a real app, this would involve API calls
    if (role === Role.ADMIN) {
      setUser(ADMIN_USER);
    } else {
      setUser(STUDENT_USER);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
