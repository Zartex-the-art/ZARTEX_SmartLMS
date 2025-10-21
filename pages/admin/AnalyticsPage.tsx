import React from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const completionData = [
    { name: 'DSA', progress: 80 },
    { name: 'Aptitude', progress: 60 },
    { name: 'Cloud', progress: 45 },
    { name: 'Development', progress: 90 },
    { name: 'System Design', progress: 30 },
];

const skillsData = [
    { name: 'React', value: 400 },
    { name: 'Node.js', value: 300 },
    { name: 'AWS', value: 200 },
    { name: 'Python', value: 280 },
    { name: 'SQL', value: 189 },
];
const COLORS = ['#6366F1', '#EC4899', '#10B981', '#F59E0B', '#3B82F6'];


const AnalyticsPage: React.FC = () => {
    return (
        <DashboardLayout title="Analytics & Reports">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <h2 className="text-xl font-bold mb-4 text-white">Overall Completion Rate</h2>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={completionData}>
                                <XAxis dataKey="name" stroke="#9CA3AF" />
                                <YAxis stroke="#9CA3AF" />
                                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} />
                                <Legend />
                                <Bar dataKey="progress" fill="#6366F1" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                <Card>
                    <h2 className="text-xl font-bold mb-4 text-white">Top Skills Covered</h2>
                     <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                           <PieChart>
                                <Pie
                                    data={skillsData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={110}
                                    fill="#8884d8"
                                    dataKey="value"
                                    // FIX: The `percent` prop can be undefined. Added a fallback to 0 to prevent an arithmetic error.
                                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                                >
                                    {skillsData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                 <Card className="lg:col-span-2">
                    <h2 className="text-xl font-bold mb-4 text-white">Average Test Scores</h2>
                     <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={completionData.map(d => ({ ...d, score: d.progress + Math.random() * 10 }))}>
                                <XAxis dataKey="name" stroke="#9CA3AF" />
                                <YAxis stroke="#9CA3AF" />
                                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} />
                                <Legend />
                                <Bar dataKey="score" fill="#EC4899" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default AnalyticsPage;
