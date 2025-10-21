
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Icon from '../components/Icon';

const FeatureCard: React.FC<{ title: string; description: string; icon: string }> = ({ title, description, icon }) => (
  <Card className="text-center transform hover:-translate-y-2 transition-transform duration-300">
    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary mb-4">
      <Icon name={icon} className="h-8 w-8 text-white" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </Card>
);


const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-darker via-slate-900 to-indigo-900 text-white animate-fade-in">
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">SmartLMS</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-2">
          AI-powered Learning Management System for Job-Ready Students
        </p>
        <p className="text-md text-gray-500 mb-10">
          Built by <span className="font-semibold">Team ZARTEX</span>
        </p>

        <div className="flex justify-center space-x-4 mb-20">
          <Link
            to="/login"
            state={{ role: 'admin' }}
            className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dark transition-all duration-300 text-lg shadow-lg hover:shadow-primary/50 transform hover:scale-105"
          >
            Login as Admin
          </Link>
          <Link
            to="/login"
            state={{ role: 'student' }}
            className="bg-secondary text-white font-bold py-3 px-8 rounded-full hover:bg-pink-600 transition-all duration-300 text-lg shadow-lg hover:shadow-secondary/50 transform hover:scale-105"
          >
            Login as Student
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <FeatureCard
            title="Upload JD"
            description="Admins can easily upload job descriptions in various formats to kickstart the process."
            icon="upload"
          />
          <FeatureCard
            title="Generate Learning Path"
            description="Our AI analyzes the JD and generates a personalized learning roadmap for each student."
            icon="settings"
          />
          <FeatureCard
            title="Track Progress"
            description="Monitor student readiness with intuitive dashboards and detailed analytics."
            icon="analytics"
          />
        </div>
      </div>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Built by Team ZARTEX — SmartLMS, Shrishti 2025 Hackathon.</p>
        <p>Team Members: [Team Member Names]</p>
      </footer>
    </div>
  );
};

export default LandingPage;
