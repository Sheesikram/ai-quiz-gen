import React, { useState, useEffect, useCallback } from 'react';
import { Quiz, User } from './types';
import { generateQuizFromText } from './services/geminiService';
import FileUpload from './components/FileUpload';
import QuizDisplay from './components/QuizDisplay';
import Loader from './components/Loader';
import { AlertIcon, LogoutIcon, AcademicCapIcon, PresentationChartBarIcon } from './components/icons';
import Login from './components/Login';
import StudentQuizView from './components/StudentQuizView';
import QuizResults from './components/QuizResults';

declare const pdfjsLib: any;

type AppState = 'teacher_dashboard' | 'student_dashboard' | 'student_quiz' | 'student_results';

const App: React.FC = () => {
    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [quiz, setQuiz] = useState<Quiz | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [appState, setAppState] = useState<AppState>('teacher_dashboard');
    const [studentAnswers, setStudentAnswers] = useState<Record<number, string>>({});
    const [score, setScore] = useState<number>(0);


    useEffect(() => {
        if (typeof pdfjsLib !== 'undefined') {
            pdfjsLib.GlobalWorkerOptions.workerSrc = `https://mozilla.github.io/pdf.js/build/pdf.worker.mjs`;
        }
    }, []);

    const extractTextFromPdf = useCallback(async (file: File): Promise<string> => {
        setLoadingMessage('Reading your PDF...');
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        const numPages = pdf.numPages;
        let fullText = '';

        for (let i = 1; i <= numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map((item: any) => item.str).join(' ');
            fullText += pageText + '\n\n';
        }

        return fullText;
    }, []);

    const handleGenerateQuiz = async () => {
        if (!pdfFile) {
            setError('Please select a PDF file first.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setQuiz(null); // Clear previous quiz before generating a new one

        try {
            const extractedText = await extractTextFromPdf(pdfFile);
            
            if (extractedText.trim().length < 100) {
                 throw new Error("The PDF seems to have very little text content. Please upload a more substantial document.");
            }

            setLoadingMessage('Generating your quiz with AI...');
            const generatedQuiz = await generateQuizFromText(extractedText);
            setQuiz(generatedQuiz);
        } catch (e: any) {
            setError(e.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    };
    
    const handleLogin = (user: User) => {
        setCurrentUser(user);
        setAppState(user.role === 'teacher' ? 'teacher_dashboard' : 'student_dashboard');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        // Do NOT clear the quiz, so the student can access it.
        // Only clear user-specific session data.
        setStudentAnswers({});
        setScore(0);
        setError(null);
    };

    const handleQuizSubmit = (answers: Record<number, string>) => {
        if (!quiz) return;
        let correctAnswers = 0;
        quiz.forEach((q, index) => {
            if (q.correctAnswer === answers[index]) {
                correctAnswers++;
            }
        });
        setStudentAnswers(answers);
        setScore(correctAnswers);
        setAppState('student_results');
    };

    const handleRetakeQuiz = () => {
        setStudentAnswers({});
        setScore(0);
        setAppState('student_quiz');
    };

    const resetTeacherDashboard = () => {
        setQuiz(null);
        setPdfFile(null);
        setError(null);
    }
    
    const renderContent = () => {
        if (!currentUser) {
            return <Login onLogin={handleLogin} />;
        }

        switch (appState) {
            case 'teacher_dashboard':
                return (
                    <main className="flex flex-col items-center gap-6 w-full">
                        {!quiz && (
                          <>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Upload a PDF document and our AI will craft a custom multiple-choice quiz for your students.
                            </p>
                            <FileUpload onFileSelect={setPdfFile} disabled={isLoading} />
                            <button
                                onClick={handleGenerateQuiz}
                                disabled={!pdfFile || isLoading}
                                className="inline-flex items-center justify-center px-8 py-3 font-semibold text-white bg-cyan-600 rounded-lg shadow-md hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Working on it...' : 'Generate Quiz'}
                            </button>
                          </>
                        )}

                        {isLoading && <Loader message={loadingMessage} />}
                        
                        {quiz && (
                            <div className="w-full mt-8 flex flex-col items-center gap-6">
                                <QuizDisplay quiz={quiz} />
                                <button
                                    onClick={resetTeacherDashboard}
                                    className="px-6 py-2 font-semibold text-cyan-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                                >
                                    Generate Another Quiz
                                </button>
                            </div>
                        )}
                    </main>
                );
            case 'student_dashboard':
                return (
                     <main className="text-center">
                        {quiz ? (
                            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                                <h2 className="text-2xl font-bold text-gray-800">A quiz is ready!</h2>
                                <p className="mt-2 text-gray-600">The teacher has prepared a quiz for you.</p>
                                <button
                                    onClick={() => setAppState('student_quiz')}
                                    className="mt-8 inline-flex items-center justify-center px-8 py-3 font-semibold text-white bg-cyan-600 rounded-lg shadow-md hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all"
                                >
                                    Start Quiz
                                </button>
                            </div>
                        ) : (
                             <div className="text-center p-8 bg-white rounded-xl border border-gray-200 shadow-sm">
                                <AcademicCapIcon className="w-16 h-16 mx-auto text-cyan-500"/>
                                <h2 className="mt-4 text-2xl font-bold text-gray-800">Waiting for Quiz</h2>
                                <p className="mt-2 text-gray-600">Please wait for the teacher to generate a quiz. <br/>The quiz will appear here once it's ready.</p>
                            </div>
                        )}
                     </main>
                );
            case 'student_quiz':
                 return quiz ? <StudentQuizView quiz={quiz} onQuizSubmit={handleQuizSubmit} /> : null;
            case 'student_results':
                return quiz ? <QuizResults quiz={quiz} userAnswers={studentAnswers} score={score} onRetake={handleRetakeQuiz} onLogout={handleLogout} /> : null;
            default:
                return null;
        }
    };
    
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-4xl mx-auto text-center">
                <header className="mb-8">
                     <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                        AI Quiz Generator
                    </h1>
                     {currentUser && (
                        <div className="mt-4 flex justify-center items-center gap-4">
                            <div className="flex items-center gap-2 text-gray-600 bg-white border border-gray-200 px-3 py-1 rounded-full text-sm">
                                {currentUser.role === 'teacher' ? 
                                    <PresentationChartBarIcon className="w-5 h-5 text-cyan-500"/> : 
                                    <AcademicCapIcon className="w-5 h-5 text-cyan-500"/>
                                }
                                <span>{currentUser.email}</span> (<span className="font-semibold capitalize">{currentUser.role}</span>)
                            </div>
                            <button onClick={handleLogout} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors text-sm">
                                <LogoutIcon className="w-5 h-5"/>
                                Logout
                            </button>
                        </div>
                     )}
                </header>
                
                {error && (
                    <div className="mb-4 w-full max-w-lg mx-auto bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg flex items-center gap-3">
                        <AlertIcon className="h-6 w-6 text-red-500"/>
                        <span><strong>Error:</strong> {error}</span>
                    </div>
                )}
                
                {renderContent()}

            </div>
             <footer className="text-center text-gray-400 text-sm mt-12">
                <p>Powered by React, Tailwind CSS, and Gemini API</p>
            </footer>
        </div>
    );
};

export default App;