import React from 'react';
import { type Competency } from '../types';

interface CompetencyViewerProps {
    title: string;
    competencies: Competency[];
}

const getGradeColor = (grade: number) => {
    if (grade >= 9) return 'bg-green-600';
    if (grade >= 7) return 'bg-blue-600';
    if (grade >= 5) return 'bg-yellow-500';
    return 'bg-red-600';
};

export const CompetencyViewer: React.FC<CompetencyViewerProps> = ({ title, competencies }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="space-y-4">
            {competencies.map(comp => (
                <div key={comp.id}>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{comp.name}</span>
                        <span className="text-sm font-bold text-gray-800">Nota: <span className='text-indigo-600'>{comp.level}</span></span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className={`${getGradeColor(comp.level)} h-2.5 rounded-full`} style={{ width: `${(comp.level / 10) * 100}%` }}></div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);
