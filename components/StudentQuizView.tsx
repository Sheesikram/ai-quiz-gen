import React, { useState } from 'react';
import { Quiz } from '../types';

interface StudentQuizViewProps {
  quiz: Quiz;
  onQuizSubmit: (answers: Record<number, string>) => void;
}

const StudentQuizView: React.FC<StudentQuizViewProps> = ({ quiz, onQuizSubmit }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleOptionChange = (questionIndex: number, optionKey: string) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: optionKey }));
  };

  const handleSubmit = () => {
    const unansweredQuestions = quiz.length - Object.keys(answers).length;
    if (unansweredQuestions > 0) {
      if (!confirm(`You have ${unansweredQuestions} unanswered question(s). Are you sure you want to submit?`)) {
        return;
      }
    }
    onQuizSubmit(answers);
  };
  
  return (
    <div className="w-full max-w-4xl space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">Quiz Time!</h2>
        <p className="text-center text-gray-600">Select the best answer for each question.</p>
        <div className="space-y-6">
        {quiz.map((q, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
                 <h3 className="text-lg font-semibold text-gray-800">
                    <span className="text-cyan-600 mr-2">Q{index + 1}:</span>
                    {q.question}
                </h3>
                <div className="mt-4 space-y-3">
                    {Object.entries(q.options).map(([key, value]) => {
                        const isSelected = answers[index] === key;
                        return (
                             <label
                                key={key}
                                className={`flex items-center p-3 rounded-md border text-sm transition-all duration-200 cursor-pointer ${
                                    isSelected
                                    ? 'bg-cyan-100 border-cyan-400 text-cyan-800 shadow-inner'
                                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300'
                                }`}
                            >
                                <input
                                    type="radio"
                                    name={`question-${index}`}
                                    value={key}
                                    checked={isSelected}
                                    onChange={() => handleOptionChange(index, key)}
                                    className="hidden"
                                />
                                <span className={`font-bold mr-3 w-6 h-6 flex items-center justify-center flex-shrink-0 rounded-full border-2 ${isSelected ? 'text-white border-cyan-500 bg-cyan-500' : 'text-cyan-600 border-gray-300'}`}>{key}</span>
                                <span>{value}</span>
                            </label>
                        )
                    })}
                </div>
            </div>
        ))}
        </div>
        <div className="text-center mt-8">
            <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length === 0}
                className="inline-flex items-center justify-center px-8 py-3 font-semibold text-white bg-cyan-600 rounded-lg shadow-md hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                Submit Quiz
            </button>
        </div>
    </div>
  );
};

export default StudentQuizView;