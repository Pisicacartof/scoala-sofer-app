import React, { useState, useEffect } from 'react';
import { type Student, type Competency } from '../types';
import { Modal } from './Modal';
import { GeminiStudyPlanner } from './GeminiStudyPlanner';

interface StudentDetailProps {
  student: Student;
  onUpdate: (updatedStudent: Student) => void;
  onBack: () => void;
  onArchive: (studentId: string) => void;
}

const GradeSelector: React.FC<{ currentGrade: number; onChange: (grade: number) => void }> = ({ currentGrade, onChange }) => {
    return (
        <div className="flex flex-wrap gap-2 mt-2">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(grade => (
                <button
                    key={grade}
                    type="button"
                    onClick={() => onChange(grade)}
                    className={`w-8 h-8 rounded-full text-xs font-bold transition-transform transform hover:scale-110 flex items-center justify-center ${
                        currentGrade === grade 
                        ? 'bg-indigo-600 text-white ring-2 ring-offset-1 ring-indigo-500' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    {grade}
                </button>
            ))}
        </div>
    );
};


const CompetencyEditor: React.FC<{
    title: string;
    competencies: Competency[];
    onCompetencyChange: (id: string, level: number) => void;
}> = ({ title, competencies, onCompetencyChange }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="space-y-6">
            {competencies.map(comp => (
                <div key={comp.id}>
                    <div className="flex justify-between items-baseline">
                        <span className="text-sm font-medium text-gray-700">{comp.name}</span>
                        <span className="text-sm font-bold text-gray-800">Nota: <span className='text-xl text-indigo-600'>{comp.level}</span></span>
                    </div>
                    <GradeSelector currentGrade={comp.level} onChange={(grade) => onCompetencyChange(comp.id, grade)} />
                </div>
            ))}
        </div>
    </div>
);

export const StudentDetail: React.FC<StudentDetailProps> = ({ student, onUpdate, onBack, onArchive }) => {
  const [localStudent, setLocalStudent] = useState<Student>(student);
  const [isDirty, setIsDirty] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);
  const [showPlannerModal, setShowPlannerModal] = useState(false);
  const [newManeuverName, setNewManeuverName] = useState('');
  const [newManeuverGrade, setNewManeuverGrade] = useState<number>(5);


  useEffect(() => {
    setLocalStudent(student);
    setIsDirty(false);
  }, [student]);

  const handleCompetencyChange = (id: string, level: number) => {
    const updatedTheory = localStudent.theoryCompetencies.map(c => c.id === id ? { ...c, level } : c);
    const updatedPractical = localStudent.practicalCompetencies.map(c => c.id === id ? { ...c, level } : c);
    
    const allCompetencies = [...updatedTheory, ...updatedPractical];
    const totalGrade = allCompetencies.reduce((acc, curr) => acc + curr.level, 0);
    const averageGrade = parseFloat((totalGrade / allCompetencies.length).toFixed(1));

    setLocalStudent({
      ...localStudent,
      theoryCompetencies: updatedTheory,
      practicalCompetencies: updatedPractical,
      averageGrade
    });
    setIsDirty(true);
  };
  
  const handleAddManeuver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newManeuverName.trim()) return;

    const newManeuver: Competency = {
        id: `p-${Date.now()}`,
        name: newManeuverName.trim(),
        level: newManeuverGrade,
    };

    const updatedPractical = [...localStudent.practicalCompetencies, newManeuver];
    const allCompetencies = [...localStudent.theoryCompetencies, ...updatedPractical];
    const totalGrade = allCompetencies.reduce((acc, curr) => acc + curr.level, 0);
    const averageGrade = parseFloat((totalGrade / allCompetencies.length).toFixed(1));

    setLocalStudent({
        ...localStudent,
        practicalCompetencies: updatedPractical,
        averageGrade,
    });
    setIsDirty(true);
    setNewManeuverName('');
    setNewManeuverGrade(5);
};

  const handleSaveChanges = () => {
    onUpdate(localStudent);
    setIsDirty(false);
  };

  const handleConfirmArchive = () => {
      onArchive(student.id);
      setShowArchiveModal(false);
  };

  return (
    <>
    <div className="max-w-7xl mx-auto">
      <button onClick={onBack} className="flex items-center mb-6 text-sm font-medium text-indigo-600 hover:text-indigo-800">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Înapoi la Lista de Elevi
      </button>

      {/* Header Card */}
      <div className="bg-white p-6 rounded-lg shadow-lg mb-6 flex flex-col sm:flex-row items-center justify-between">
        <div className="flex items-center mb-4 sm:mb-0">
          <img className="h-20 w-20 rounded-full object-cover" src={student.avatarUrl} alt={student.name} />
          <div className="ml-4">
            <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
            <p className="text-gray-500">Media Generală: {localStudent.averageGrade.toFixed(1)} / 10</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
             <button
                onClick={() => setShowPlannerModal(true)}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Plan de Studiu AI
            </button>
            <button
                onClick={() => setShowArchiveModal(true)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
                Arhivează Elev
            </button>
             <button
                onClick={handleSaveChanges}
                disabled={!isDirty}
                className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
                Salvează Modificările
            </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <CompetencyEditor title="Competențe Teoretice" competencies={localStudent.theoryCompetencies} onCompetencyChange={handleCompetencyChange} />
            <CompetencyEditor title="Competențe Practice" competencies={localStudent.practicalCompetencies} onCompetencyChange={handleCompetencyChange} />
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Adaugă Manevră Nouă</h3>
                <form onSubmit={handleAddManeuver} className="space-y-4">
                    <div>
                        <label htmlFor="maneuver-name" className="block text-sm font-medium text-gray-700">Numele Manevrei</label>
                        <input
                            type="text"
                            id="maneuver-name"
                            value={newManeuverName}
                            onChange={(e) => setNewManeuverName(e.target.value)}
                            placeholder="ex: Parcare cu spatele"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Acordă o Notă</label>
                        <GradeSelector currentGrade={newManeuverGrade} onChange={setNewManeuverGrade} />
                    </div>
                    <button
                        type="submit"
                        disabled={!newManeuverName.trim()}
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        Adaugă Manevra
                    </button>
                </form>
            </div>
        </div>

        <div className="space-y-6">
          {/* Student Messages */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Mesaje & Solicitări Elev</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {student.messages.length > 0 ? student.messages.map(msg => (
                    <div key={msg.id} className="p-3 rounded-lg bg-gray-100 border border-gray-200">
                        <p className="text-sm text-gray-800">{msg.text}</p>
                        <div className="flex justify-between items-center mt-2">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${msg.type === 'question' ? 'bg-yellow-200 text-yellow-800' : 'bg-blue-200 text-blue-800'}`}>
                                {msg.type === 'question' ? 'Întrebare' : 'Cerere de Practică'}
                            </span>
                            <span className="text-xs text-gray-500">{new Date(msg.date).toLocaleDateString()}</span>
                        </div>
                    </div>
                )) : <p className="text-sm text-gray-500">Niciun mesaj de la acest elev.</p>}
            </div>
          </div>
          
          {/* Audit Log */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Jurnal de Audit</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              {student.auditLog.map(log => (
                <div key={log.id} className="text-sm border-b border-gray-100 py-2 last:border-b-0">
                  <p className="text-gray-700">{log.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{new Date(log.date).toLocaleString()} de {log.user}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
    <Modal
        isOpen={showArchiveModal}
        onClose={() => setShowArchiveModal(false)}
        onConfirm={handleConfirmArchive}
        title="Arhivează Elev"
        confirmText="Arhivează"
        isDestructive={true}
    >
        <p className="text-sm text-gray-500">
            Sunteți sigur că doriți să arhivați elevul {student.name}? Această acțiune îl va elimina din lista de elevi activi. Acțiunea poate fi anulată ulterior de către un administrator.
        </p>
    </Modal>
    <Modal
        isOpen={showPlannerModal}
        onClose={() => setShowPlannerModal(false)}
        title={`Plan de Studiu AI pentru ${student.name}`}
        cancelText="Închide"
    >
        <GeminiStudyPlanner student={student} />
    </Modal>
    </>
  );
};