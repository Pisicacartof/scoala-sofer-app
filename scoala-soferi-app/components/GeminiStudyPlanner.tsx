import React, { useState, useCallback } from 'react';
import { type Student } from '../types';
import { GoogleGenAI } from '@google/genai';

interface GeminiStudyPlannerProps {
    student: Student;
}

export const GeminiStudyPlanner: React.FC<GeminiStudyPlannerProps> = ({ student }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [studyPlan, setStudyPlan] = useState<string>('');
    const [error, setError] = useState<string>('');
    
    const generatePlan = useCallback(async () => {
        setIsLoading(true);
        setError('');
        setStudyPlan('');

        const theoryCompetenciesText = student.theoryCompetencies.map(c => `- ${c.name}: ${c.level}/10`).join('\n');
        const practicalCompetenciesText = student.practicalCompetencies.map(c => `- ${c.name}: ${c.level}/10`).join('\n');

        const prompt = `
            Ești un asistent expert pentru instructori auto.
            Sarcina ta este să creezi un plan personalizat de studiu și practică pentru un elev, pe baza notelor sale actuale. Notele sunt pe o scară de la 1 la 10, unde 1 înseamnă foarte slab și 10 excelent.

            Numele Elevului: ${student.name}

            Performanța Curentă:
            Competențe Teoretice:
            ${theoryCompetenciesText}

            Competențe Practice:
            ${practicalCompetenciesText}

            Pe baza acestor note, te rog să generezi un plan de studiu prietenos și încurajator, în limba română.
            Planul trebuie să:
            1. Înceapă cu o propoziție de deschidere pozitivă și încurajatoare.
            2. Identifice clar primele 2-3 arii care necesită cea mai mare îmbunătățire (cele mai mici note).
            3. Ofere sfaturi specifice și acționabile pentru fiecare arie de îmbunătățire. Pentru teorie, sugerează subiecte de studiu. Pentru practică, sugerează exerciții specifice.
            4. Sugereze una sau două arii unde elevul se descurcă bine și ar trebui să continue să practice pentru a-și menține abilitățile.
            5. Se încheie cu o declarație motivațională.

            Formatează rezultatul clar, folosind titluri și liste. Nu folosi formatare markdown precum '##' sau '*'. Folosește text simplu și rânduri noi.
        `;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt
            });
            setStudyPlan(response.text);

        } catch (e) {
            console.error(e);
            setError('A apărut o eroare la generarea planului. Vă rugăm să încercați din nou.');
        } finally {
            setIsLoading(false);
        }

    }, [student]);

    return (
        <div className="p-4">
            {!studyPlan && !isLoading && (
                 <div className="text-center">
                    <p className="text-sm text-gray-600 mb-4">
                        Apăsați butonul de mai jos pentru a genera un plan de studiu personalizat pentru {student.name}, folosind inteligența artificială. Planul va analiza punctele slabe și va oferi sugestii de îmbunătățire.
                    </p>
                    <button
                        onClick={generatePlan}
                        className="w-full flex justify-center items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Generează Planul
                    </button>
                 </div>
            )}

            {isLoading && (
                <div className="flex flex-col items-center justify-center p-8">
                     <svg className="animate-spin h-8 w-8 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-sm text-gray-600">Gemini gândește... Vă rugăm așteptați.</p>
                </div>
            )}

            {error && <p className="text-red-600 bg-red-100 p-3 rounded-md text-sm">{error}</p>}
            
            {studyPlan && (
                <div>
                     <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg max-h-80 overflow-y-auto">
                        <p className="text-sm text-gray-800 whitespace-pre-wrap">{studyPlan}</p>
                    </div>
                    <button
                        onClick={generatePlan}
                        className="mt-4 w-full flex justify-center items-center px-4 py-2 text-sm font-medium text-purple-700 bg-purple-100 border border-transparent rounded-md hover:bg-purple-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                    >
                        Regenerează Planul
                    </button>
                </div>
            )}
        </div>
    );
};
