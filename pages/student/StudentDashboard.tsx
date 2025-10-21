
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Icon from '../../components/Icon';
import { useAuth } from '../../hooks/useAuth';
import { getLearningPath } from '../../services/api';
import { LearningPath, LearningCategory, LearningModule } from '../../types';

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
    <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div className="bg-gradient-to-r from-primary to-secondary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
    </div>
);

const LearningModuleItem: React.FC<{ module: LearningModule }> = ({ module }) => {
    const [isChecked, setIsChecked] = useState(module.completed);
    return (
        <div className="flex items-center p-3 bg-white/5 rounded-lg transition-colors hover:bg-white/10">
            <input 
                type="checkbox" 
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="w-5 h-5 text-primary bg-gray-700 border-gray-600 rounded focus:ring-primary focus:ring-2"
            />
            <span className={`ml-3 text-white ${isChecked ? 'line-through text-gray-500' : ''}`}>
                {module.topic}
            </span>
        </div>
    );
};

const LearningCategoryCard: React.FC<{ category: LearningCategory }> = ({ category }) => {
    const completedModules = category.modules.filter(m => m.completed).length;
    const totalModules = category.modules.length;
    const progress = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;

    return (
        <Card>
            <h3 className="text-xl font-bold text-white mb-4">{category.name}</h3>
            <div className="flex items-center mb-4">
                <ProgressBar progress={progress} />
                <span className="text-sm text-gray-400 ml-4">{completedModules}/{totalModules}</span>
            </div>
            <div className="space-y-2">
                {category.modules.map(module => (
                    <LearningModuleItem key={module.topic} module={module} />
                ))}
            </div>
        </Card>
    );
};

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const [learningPath, setLearningPath] = useState<LearningPath | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            getLearningPath(user.id)
                .then(path => {
                    setLearningPath(path);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch learning path", err);
                    setLoading(false);
                });
        }
    }, [user]);

    if (loading) {
        return <DashboardLayout title="Dashboard"><div className="text-center text-white">Loading your learning path...</div></DashboardLayout>;
    }

    if (!learningPath) {
        return <DashboardLayout title="Dashboard"><div className="text-center text-white">Could not load learning path.</div></DashboardLayout>;
    }

    const totalModules = learningPath.path.reduce((acc, cat) => acc + cat.modules.length, 0);
    const completedModules = learningPath.path.reduce((acc, cat) => acc + cat.modules.filter(m => m.completed).length, 0);
    const overallProgress = totalModules > 0 ? (completedModules / totalModules) * 100 : 0;

    return (
        <DashboardLayout title="Student Dashboard">
            <div className="mb-8">
                <Card className="bg-gradient-to-r from-primary to-secondary p-8">
                    <h2 className="text-3xl font-bold text-white">Welcome back, {user?.name}!</h2>
                    <p className="text-indigo-200 mt-1">Your target role: Frontend Developer at Tech Solutions Inc.</p>
                    <div className="mt-4">
                        <p className="text-white font-semibold mb-2">Overall Progress</p>
                        <ProgressBar progress={overallProgress} />
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {learningPath.path.map(category => (
                    <LearningCategoryCard key={category.name} category={category} />
                ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Card>
                    <h3 className="text-xl font-bold text-white mb-4">Mock Tests & Practice</h3>
                    <button className="w-full py-2 px-4 bg-primary/80 hover:bg-primary rounded-lg transition">Start Mock Interview</button>
                 </Card>
                 <Card>
                    <h3 className="text-xl font-bold text-white mb-4">AI Resume Feedback</h3>
                    <button className="w-full py-2 px-4 bg-secondary/80 hover:bg-secondary rounded-lg transition">Upload Resume for Feedback</button>
                 </Card>
            </div>
        </DashboardLayout>
    );
};

export default StudentDashboard;
