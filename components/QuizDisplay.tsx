import React from 'react';
import { Quiz, Question } from '../types';
import { CheckCircleIcon } from './icons';

interface QuizDisplayProps {
    quiz: Quiz;
}

const QuizDisplay: React.FC<QuizDisplayProps> = ({ quiz }) => {
    return (
        <div className="w-full max-w-4xl space-y-6">
            <h2 className="text-3xl font-bold text-center text-gray-800">Generated Quiz (Answer Key)</h2>
            {quiz.map((q, index) => (
                <QuestionCard key={index} question={q} index={index} />
            ))}
        </div>
    );
};

interface QuestionCardProps {
    question: Question;
    index: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, index }) => {
    const { question: qText, options, correctAnswer } = question;

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition-shadow hover:shadow-lg duration-300">
            <h3 className="text-lg font-semibold text-gray-800">
                <span className="text-cyan-600 mr-2">Q{index + 1}:</span>
                {qText}
            </h3>
            <div className="mt-4 space-y-3">
                {Object.entries(options).map(([key, value]) => {
                    const isCorrect = key === correctAnswer;
                    return (
                        <div
                            key={key}
                            className={`flex items-center p-3 rounded-md border text-sm transition-all duration-200 ${
                                isCorrect 
                                ? 'bg-green-100 border-green-300 text-green-800'
                                : 'bg-gray-50 border-gray-200 text-gray-700'
                            }`}
                        >
                            <span className={`font-bold mr-3 ${isCorrect ? 'text-green-600' : 'text-cyan-600'}`}>{key}.</span>
                            <span>{value}</span>
                            {isCorrect && <CheckCircleIcon className="ml-auto w-5 h-5 text-green-500" />}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default QuizDisplay;