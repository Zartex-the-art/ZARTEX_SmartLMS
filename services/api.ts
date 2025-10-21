
import { DUMMY_STUDENTS, DUMMY_JDS, DUMMY_LEARNING_PATH } from '../constants';
import { JobDescription, LearningPath, Student } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getStudents = async (): Promise<Student[]> => {
    await delay(500);
    return DUMMY_STUDENTS;
};

export const getJds = async (): Promise<JobDescription[]> => {
    await delay(500);
    return DUMMY_JDS;
};

export const getLearningPath = async (studentId: string): Promise<LearningPath> => {
    await delay(800);
    // In a real app, this would fetch the path for the specific student
    return DUMMY_LEARNING_PATH;
};

export const uploadJdAndStudents = async (jdFile: File, students: string): Promise<{ jd: JobDescription; newStudents: Student[] }> => {
    console.log("Uploading JD:", jdFile.name);
    console.log("Uploading students:", students);
    await delay(1500);
    const newJd: JobDescription = {
        id: `jd${Date.now()}`,
        title: 'New SDE Role',
        company: 'Innovate Corp',
        content: 'A new job description content...',
        studentIds: []
    };
    const newStudents: Student[] = students.split('\n').filter(s => s.trim() !== '').map((s, i) => {
        const [name, email] = s.split(',');
        return {
            id: `newStudent${Date.now()}${i}`,
            name: name.trim(),
            email: email.trim(),
            assignedJdId: newJd.id
        }
    });
    newJd.studentIds = newStudents.map(s => s.id);
    return { jd: newJd, newStudents };
};
