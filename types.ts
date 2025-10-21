
export enum Role {
    ADMIN = 'admin',
    STUDENT = 'student'
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
}

export interface JobDescription {
    id: string;
    title: string;
    company: string;
    content: string;
    studentIds: string[];
}

export interface Student {
    id: string;
    name: string;
    email: string;
    assignedJdId: string | null;
}

export interface LearningModule {
    topic: string;
    completed: boolean;
}

export interface LearningCategory {
    name: string;
    modules: LearningModule[];
}

export interface LearningPath {
    studentId: string;
    jdId: string;
    path: LearningCategory[];
}
