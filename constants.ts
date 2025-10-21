
import { JobDescription, LearningPath, Student, User, Role } from './types';

export const ADMIN_USER: User = {
    id: 'admin01',
    name: 'Admin User',
    email: 'admin@smartlms.com',
    role: Role.ADMIN,
};

export const STUDENT_USER: User = {
    id: 'student01',
    name: 'John Doe',
    email: 'john.doe@smartlms.com',
    role: Role.STUDENT,
};

export const DUMMY_STUDENTS: Student[] = [
    { id: 'student01', name: 'John Doe', email: 'john.doe@smartlms.com', assignedJdId: 'jd01' },
    { id: 'student02', name: 'Jane Smith', email: 'jane.smith@smartlms.com', assignedJdId: 'jd01' },
    { id: 'student03', name: 'Peter Jones', email: 'peter.jones@smartlms.com', assignedJdId: 'jd02' },
];

export const DUMMY_JDS: JobDescription[] = [
    { id: 'jd01', title: 'Frontend Developer', company: 'Tech Solutions Inc.', content: 'React, TypeScript, Tailwind CSS...', studentIds: ['student01', 'student02'] },
    { id: 'jd02', title: 'Backend Developer', company: 'Data Systems Co.', content: 'Node.js, Python, AWS...', studentIds: ['student03'] },
];

export const DUMMY_LEARNING_PATH: LearningPath = {
    studentId: 'student01',
    jdId: 'jd01',
    path: [
        {
            name: 'DSA',
            modules: [
                { topic: 'Arrays & Hashing', completed: true },
                { topic: 'Two Pointers', completed: true },
                { topic: 'Linked List', completed: false },
                { topic: 'Recursion', completed: false },
            ]
        },
        {
            name: 'Aptitude',
            modules: [
                { topic: 'Quantitative Analysis', completed: true },
                { topic: 'Logical Reasoning', completed: false },
            ]
        },
        {
            name: 'Cloud',
            modules: [
                { topic: 'AWS Basics', completed: true },
                { topic: 'Docker & Containers', completed: false },
            ]
        },
        {
            name: 'Development',
            modules: [
                { topic: 'React Fundamentals', completed: true },
                { topic: 'State Management', completed: true },
                { topic: 'API Integration', completed: false },
            ]
        }
    ]
};
