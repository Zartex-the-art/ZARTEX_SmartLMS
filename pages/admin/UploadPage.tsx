
import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Icon from '../../components/Icon';
import { generateLearningPathFromJD } from '../../services/geminiService';

const UploadPage: React.FC = () => {
    const [jdFile, setJdFile] = useState<File | null>(null);
    const [studentsText, setStudentsText] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setJdFile(e.target.files[0]);
        }
    };

    const handleGenerate = async () => {
        if (!jdFile) {
            alert('Please upload a Job Description file.');
            return;
        }
        setIsGenerating(true);
        setResult(null);
        try {
            // This is a simplified simulation. In a real app, you would parse the JD and
            // iterate through students to generate paths for each.
            const dummyJdContent = await jdFile.text();
            const firstStudentId = studentsText.split('\n')[0]?.split(',')[0] || 'student01';
            
            const learningPath = await generateLearningPathFromJD(dummyJdContent, firstStudentId);
            setResult(`Successfully generated a learning path for ${firstStudentId} with ${learningPath.path.length} categories.`);
        } catch (error) {
            console.error(error);
            setResult('Failed to generate learning path.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <DashboardLayout title="Upload & Generate">
            <Card className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-white mb-6">Generate New Learning Paths</h2>
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">1. Upload Job Description (PDF/DOC/Text)</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <Icon name="document" className="mx-auto h-12 w-12 text-gray-500" />
                                <div className="flex text-sm text-gray-400">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-neutral-dark rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none">
                                        <span>Upload a file</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                {jdFile ? <p className="text-xs text-gray-400">{jdFile.name}</p> : <p className="text-xs text-gray-500">Any text-based file up to 10MB</p>}
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="students" className="block text-sm font-medium text-gray-300">2. Input Student List</label>
                        <textarea
                            id="students"
                            name="students"
                            rows={5}
                            className="mt-1 block w-full bg-neutral-dark/50 border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary text-white p-2"
                            placeholder="Enter students, one per line (e.g., John Doe, john@example.com)"
                            value={studentsText}
                            onChange={(e) => setStudentsText(e.target.value)}
                        ></textarea>
                    </div>

                    <div>
                        <button
                            onClick={handleGenerate}
                            disabled={isGenerating || !jdFile}
                            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark disabled:bg-gray-500 transition-colors"
                        >
                            {isGenerating ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Generating...
                                </>
                            ) : 'Generate Learning Path'}
                        </button>
                    </div>
                    {result && (
                        <div className="mt-4 p-4 bg-green-500/10 text-green-300 border border-green-500/20 rounded-lg">
                            <p>{result}</p>
                        </div>
                    )}
                </div>
            </Card>
        </DashboardLayout>
    );
};

export default UploadPage;
