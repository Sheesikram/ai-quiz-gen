
import { GoogleGenAI, Type } from "@google/genai";
import { Quiz } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const quizSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            question: {
                type: Type.STRING,
                description: 'The generated multiple-choice question.'
            },
            options: {
                type: Type.OBJECT,
                properties: {
                    A: { type: Type.STRING, description: "Option A" },
                    B: { type: Type.STRING, description: "Option B" },
                    C: { type: Type.STRING, description: "Option C" },
                    D: { type: Type.STRING, description: "Option D" },
                },
                required: ['A', 'B', 'C', 'D']
            },
            correctAnswer: {
                type: Type.STRING,
                description: 'The key of the correct option (e.g., "A", "B", "C", or "D").'
            }
        },
        required: ['question', 'options', 'correctAnswer']
    }
};


export const generateQuizFromText = async (text: string): Promise<Quiz> => {
    const prompt = `You are an expert AI Quiz Generator. Based on the following content from a document, create a set of 10 high-quality multiple-choice questions (MCQs).

For each question, you must provide:
1. The question text.
2. Four answer options labeled "A", "B", "C", and "D".
3. The correct answer key ("A", "B", "C", or "D").

The questions should be clear, concise, and directly relevant to the provided text. Aim for a mix of difficulties that cover various aspects of the content.

The output must be a valid JSON array, strictly adhering to the provided schema.

Document Content:
---
${text}
---
`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
            },
        });

        const jsonString = response.text.trim();
        const quizData: Quiz = JSON.parse(jsonString);
        return quizData;

    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("Failed to generate quiz. The AI model might be unavailable or the content was too complex. Please try again.");
    }
};
