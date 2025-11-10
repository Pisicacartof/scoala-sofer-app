import React from 'react';
import { type Student } from '../types';

interface InstructorDashboardProps {
  students: Student[];
  onSelectStudent: (studentId: string) => void;
}

const StudentCard: React.FC<{ student: Student; onSelect: () => void }> = ({ student, onSelect }) => (
    <div 
        onClick={onSelect}
        className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 cursor-pointer"
    >
        <div className="p-5">
            <div className="flex items-center space-x-4">
                <img className="h-16 w-16 rounded-full object-cover" src={student.avatarUrl} alt={student.name} />
                <div className="flex-1">
                    <p className="text-xl font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">Înscris: {new Date(student.joinDate).toLocaleDateString()}</p>
                     {student.messages.length > 0 && (
                        <div className="mt-1 flex items-center text-xs text-blue-600 font-medium">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                             <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                             <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                           </svg>
                           Mesaj nou
                        </div>
                    )}
                </div>
                 <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-200">
                    <span className="text-xl font-bold text-gray-700">{student.averageGrade.toFixed(1)}</span>
                </div>
            </div>
            <div className="mt-4">
                <p className="text-sm font-medium text-gray-600 mb-1">Media Generală</p>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${(student.averageGrade / 10) * 100}%` }}></div>
                </div>
            </div>
        </div>
    </div>
);

export const InstructorDashboard: React.FC<InstructorDashboardProps> = ({ students, onSelectStudent }) => {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Elevi Activi ({students.length})</h1>
      {students.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.map(student => (
            <StudentCard key={student.id} student={student} onSelect={() => onSelectStudent(student.id)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 006-6v-1a4 4 0 00-4-4H9a4 4 0 00-4 4v1a6 6 0 006 6z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Niciun Elev Activ</h3>
          <p className="mt-1 text-sm text-gray-500">Când se vor înscrie elevi noi, aceștia vor apărea aici.</p>
        </div>
      )}
    </div>
  );
};
