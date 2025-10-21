
import { LearningPath, LearningCategory } from '../types';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const generateLearningPathFromJD = async (jdContent: string, studentId: string): Promise<LearningPath> => {
    console.log(`Generating learning path for student ${studentId} based on JD...`);
    
    // Simulate API call to Gemini
    await delay(2500); 

    // Mocked response from Gemini
    const generatedPath: LearningCategory[] = [
        {
            name: 'Data Structures & Algorithms',
            modules: [
                { topic: 'Advanced Arrays', completed: false },
                { topic: 'Graph Traversals (BFS, DFS)', completed: false },
                { topic: 'Dynamic Programming', completed: false },
                { topic: 'Heaps and Priority Queues', completed: false },
            ]
        },
        {
            name: 'System Design',
            modules: [
                { topic: 'Scalability Concepts', completed: false },
                { topic: 'Database Design', completed: false },
                { topic: 'Caching Strategies', completed: false },
            ]
        },
        {
            name: 'Cloud Technologies',
            modules: [
                { topic: 'Introduction to AWS S3', completed: false },
                { topic: 'Serverless with Lambda', completed: false },
                { topic: 'CI/CD Pipelines', completed: false },
            ]
        },
        {
            name: 'Professional Skills',
            modules: [
                { topic: 'Resume Building', completed: false },
                { topic: 'Behavioral Interview Prep', completed: false },
            ]
        }
    ];

    return {
        studentId,
        jdId: 'jd_generated',
        path: generatedPath,
    };
};
