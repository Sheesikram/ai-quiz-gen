import React from 'react';
import { Quiz, Question } from '../types';
import { CheckCircleIcon } from './icons';

interface QuizResultsProps {
  quiz: Quiz;
  userAnswers: Record<number, string>;
  score: number;
  onRetake: () => void;
  onLogout: () => void;
}

const XCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className || 'w-5 h-5'}>
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
    </svg>
);


const QuizResults: React.FC<QuizResultsProps> = ({ quiz, userAnswers, score, onRetake, onLogout }) => {
    const totalQuestions = quiz.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = score >= 7;

    return (
        <div className="w-full max-w-4xl space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-8 text-center shadow-md">
                <h2 className="text-3xl font-bold text-cyan-600 mb-2">Quiz Complete!</h2>
                <p className="text-gray-600 mb-6">Here's how you did:</p>
                <div className="flex justify-center items-center gap-6">
                     <div className="text-5xl font-bold text-gray-800">{score} / {totalQuestions}</div>
                     <div className={`text-4xl font-bold ${passed ? 'text-green-500' : 'text-red-500'}`}>
                        {percentage}%
                     </div>
                </div>
                <p className={`mt-4 text-2xl font-semibold ${passed ? 'text-green-500' : 'text-red-500'}`}>
                    {passed ? 'Congratulations, you passed!' : 'You can do better, try again!'}
                </p>
            </div>

            <h3 className="text-2xl font-bold text-center text-gray-800 pt-6">Review Your Answers</h3>

            <div className="space-y-6">
                 {quiz.map((q, index) => {
                    const userAnswer = userAnswers[index];
                    const isCorrect = q.correctAnswer === userAnswer;
                    return (
                        <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                            <h4 className="text-lg font-semibold text-gray-800 flex items-start">
                                <span className={`mr-3 flex-shrink-0 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>Q{index + 1}:</span>
                                <span>{q.question}</span>
                            </h4>
                            <div className="mt-4 space-y-3">
                                {Object.entries(q.options).map(([key, value]) => {
                                    const isCorrectAnswer = key === q.correctAnswer;
                                    const isUserAnswer = key === userAnswer;

                                    let bgClass = 'bg-gray-50 border-gray-200 text-gray-700';
                                    if(isCorrectAnswer) bgClass = 'bg-green-100 border-green-300 text-green-800';
                                    if(isUserAnswer && !isCorrectAnswer) bgClass = 'bg-red-100 border-red-300 text-red-800';
                                    
                                    return (
                                        <div key={key} className={`flex items-center p-3 rounded-md border text-sm transition-all duration-200 ${bgClass}`}>
                                            <span className={`font-bold mr-3`}>{key}.</span>
                                            <span className="flex-grow">{value}</span>
                                            {isCorrectAnswer && <CheckCircleIcon className="ml-auto w-5 h-5 text-green-500" />}
                                            {isUserAnswer && !isCorrectAnswer && <XCircleIcon className="ml-auto w-5 h-5 text-red-500" />}
                                        </div>
                                    )
                                })}
                                {!userAnswer && (
                                    <p className="text-yellow-600 text-sm mt-2">You did not answer this question.</p>
                                )}
                            </div>
                        </div>
                    )
                 })}
            </div>
            
            <div className="flex justify-center gap-4 mt-8">
                 <button
                    onClick={onRetake}
                    className="px-6 py-2 font-semibold text-cyan-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                >
                    Take Quiz Again
                </button>
                 <button
                    onClick={onLogout}
                    className="px-6 py-2 font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-300"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default QuizResults;