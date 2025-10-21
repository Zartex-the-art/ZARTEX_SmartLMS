
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Icon from '../../components/Icon';
import { getStudents, getJds } from '../../services/api';
import { JobDescription, Student } from '../../types';
import { Link } from 'react-router-dom';

const StatCard: React.FC<{ title: string; value: number; icon: string; color: string }> = ({ title, value, icon, color }) => (
    <Card className="flex items-center p-5">
        <div className={`p-4 rounded-full mr-4`} style={{ backgroundColor: color }}>
            <Icon name={icon} className="h-8 w-8 text-white" />
        </div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
        </div>
    </Card>
);

const AdminDashboard: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [jds, setJds] = useState<JobDescription[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [studentsData, jdsData] = await Promise.all([getStudents(), getJds()]);
                setStudents(studentsData);
                setJds(jdsData);
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <DashboardLayout title="Dashboard"><div className="text-center text-white">Loading...</div></DashboardLayout>;
    }

    return (
        <DashboardLayout title="Admin Dashboard">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard title="Total Students" value={students.length} icon="user" color="#6366F1" />
                <StatCard title="Job Descriptions" value={jds.length} icon="document" color="#EC4899" />
                <StatCard title="Overall Readiness" value={68} icon="check" color="#10B981" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <h2 className="text-xl font-bold mb-4 text-white">Recent Job Descriptions</h2>
                    <ul className="space-y-3">
                        {jds.slice(0, 5).map(jd => (
                            <li key={jd.id} className="p-3 bg-white/5 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-white">{jd.title}</p>
                                    <p className="text-sm text-gray-400">{jd.company}</p>
                                </div>
                                <span className="text-xs font-medium bg-primary/20 text-primary px-2 py-1 rounded-full">{jd.studentIds.length} students</span>
                            </li>
                        ))}
                    </ul>
                </Card>
                <Card>
                    <h2 className="text-xl font-bold mb-4 text-white">Enrolled Students</h2>
                    <ul className="space-y-3">
                        {students.slice(0, 5).map(student => (
                            <li key={student.id} className="p-3 bg-white/5 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-white">{student.name}</p>
                                    <p className="text-sm text-gray-400">{student.email}</p>
                                </div>
                                <Link to="#" className="text-sm text-primary hover:underline">View Path</Link>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
