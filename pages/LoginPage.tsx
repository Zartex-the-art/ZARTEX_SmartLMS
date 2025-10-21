
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';
import Icon from '../components/Icon';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const initialRole = location.state?.role === 'admin' ? Role.ADMIN : Role.STUDENT;

  const handleLogin = (role: Role) => {
    login(role);
    navigate(role === Role.ADMIN ? '/admin' : '/student');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-darker to-slate-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white/5 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl text-white animate-fade-in">
        <div className="text-center">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">SmartLMS Login</h1>
            <p className="text-gray-400">Select your role to continue</p>
        </div>
        <div className="space-y-4">
            <button
              onClick={() => handleLogin(Role.ADMIN)}
              className="w-full flex items-center justify-center text-lg font-semibold py-3 px-4 bg-primary rounded-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-primary/50 transform hover:-translate-y-1"
            >
              <Icon name="user" className="w-6 h-6 mr-3" />
              <span>Login as Admin</span>
            </button>
            <button
              onClick={() => handleLogin(Role.STUDENT)}
              className="w-full flex items-center justify-center text-lg font-semibold py-3 px-4 bg-secondary rounded-lg hover:bg-pink-600 transition-all duration-300 shadow-lg hover:shadow-secondary/50 transform hover:-translate-y-1"
            >
              <Icon name="user" className="w-6 h-6 mr-3" />
              <span>Login as Student</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
