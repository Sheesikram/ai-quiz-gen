
export interface Question {
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

export type Quiz = Question[];

export interface User {
  email: string;
  role: 'teacher' | 'student';
}
