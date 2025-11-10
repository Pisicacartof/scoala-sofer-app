import React, { useState } from 'react';
import { type Student } from '../types';
import { CompetencyViewer } from './CompetencyViewer';

interface StudentDashboardProps {
  student: Student;
  onSendMessage: (studentId: string, text: string, type: 'question' | 'practice_request') => void;
}

const MessageForm: React.FC<{
    title: string;
    placeholder: string;
    buttonText: string;
    value: string;
    onChange: (value: string) => void;
    onSubmit: (e: React.FormEvent) => void;
}> = ({ title, placeholder, buttonText, value, onChange, onSubmit }) => (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={4}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        />
        <button
            type="submit"
            className="mt-3 w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
            disabled={!value.trim()}
        >
            {buttonText}
        </button>
    </form>
);


export const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, onSendMessage }) => {
    const [practiceRequest, setPracticeRequest] = useState('');
    const [question, setQuestion] = useState('');

    const handleSendPracticeRequest = (e: React.FormEvent) => {
        e.preventDefault();
        if (practiceRequest.trim()) {
            onSendMessage(student.id, practiceRequest, 'practice_request');
            setPracticeRequest('');
        }
    };
    const handleSendQuestion = (e: React.FormEvent) => {
        e.preventDefault();
        if (question.trim()) {
            onSendMessage(student.id, question, 'question');
            setQuestion('');
        }
    };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Card */}
      <div className="bg-white p-6 rounded-lg shadow-lg mb-6 flex flex-col sm:flex-row items-center">
          <img className="h-20 w-20 rounded-full object-cover" src={student.avatarUrl} alt={student.name} />
          <div className="ml-0 mt-4 sm:ml-6 sm:mt-0 text-center sm:text-left">
            <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
            <p className="text-gray-500 mt-1">Media ta Generală</p>
          </div>
          <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full bg-indigo-100 ml-auto mt-4 sm:mt-0">
              <span className="text-3xl font-bold text-indigo-700">{student.averageGrade.toFixed(1)}</span>
              <span className="text-xs font-medium text-indigo-600">/ 10</span>
          </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <CompetencyViewer title="Competențe Teoretice" competencies={student.theoryCompetencies} />
            <CompetencyViewer title="Competențe Practice" competencies={student.practicalCompetencies} />
        </div>

        <div className="space-y-6">
            <MessageForm 
                title="Ce vrei să exersezi data viitoare?"
                placeholder="ex: Aș vrea să lucrez mai mult la intrarea pe autostradă..."
                buttonText="Trimite Cererea"
                value={practiceRequest}
                onChange={setPracticeRequest}
                onSubmit={handleSendPracticeRequest}
            />
            <MessageForm 
                title="Adresează o întrebare instructorului"
                placeholder="ex: Care este regula în sensul giratoriu cu două benzi?"
                buttonText="Trimite Întrebarea"
                value={question}
                onChange={setQuestion}
                onSubmit={handleSendQuestion}
            />
          
          {/* Messages */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Istoric Mesaje</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {student.messages.length > 0 ? student.messages.map(msg => (
                    <div key={msg.id} className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                        <p className="text-sm text-gray-800">{msg.text}</p>
                        <div className="flex justify-between items-center mt-2">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${msg.type === 'question' ? 'bg-yellow-200 text-yellow-800' : 'bg-blue-200 text-blue-800'}`}>
                                {msg.type === 'question' ? 'Întrebare' : 'Cerere Practică'}
                            </span>
                            <span className="text-xs text-gray-500">{new Date(msg.date).toLocaleDateString()}</span>
                        </div>
                    </div>
                )) : <p className="text-sm text-gray-500">Niciun mesaj încă.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
