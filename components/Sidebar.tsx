
import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import { useAuth } from '../hooks/useAuth';

interface NavItem {
  path: string;
  name: string;
  icon: string;
}

interface SidebarProps {
  navItems: NavItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ navItems }) => {
  const { logout } = useAuth();
  
  const navLinkClasses = 'flex items-center px-4 py-3 text-gray-300 rounded-lg hover:bg-white/10 hover:text-white transition-colors duration-200';
  const activeLinkClasses = 'bg-primary text-white';

  return (
    <aside className="w-64 bg-neutral-dark text-white flex flex-col h-screen">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <h1 className="text-2xl font-bold">SmartLMS</h1>
      </div>
      <nav className="flex-1 p-4">
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="mb-2">
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : ''}`}
                end={item.path === '/admin'} // for exact match on dashboard home
              >
                <Icon name={item.icon} className="w-5 h-5 mr-3" />
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-gray-300 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-colors duration-200"
        >
          <Icon name="logout" className="w-5 h-5 mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
