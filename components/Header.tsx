'use client';

import React from 'react';
import { useAuth } from '../context/AuthContext';
import Icon from './Icon';

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user } = useAuth();

  return (
    <header className="bg-white/5 backdrop-blur-sm p-6 flex justify-between items-center">
      <h1 className="text-3xl font-bold text-white">{title}</h1>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-semibold text-white">{user?.name}</p>
          <p className="text-sm text-gray-400">{user?.email}</p>
        </div>
        <div className="p-3 bg-primary rounded-full">
            <Icon name="user" className="w-6 h-6 text-white"/>
        </div>
      </div>
    </header>
  );
};

export default Header;
