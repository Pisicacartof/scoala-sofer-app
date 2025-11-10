import { type Student, type Competency } from '../types';

const calculateAverageGrade = (theory: Competency[], practical: Competency[]): number => {
    const allCompetencies = [...theory, ...practical];
    if (allCompetencies.length === 0) return 0;
    const total = allCompetencies.reduce((acc, curr) => acc + curr.level, 0);
    return parseFloat((total / allCompetencies.length).toFixed(1));
};

const anaTheory: Competency[] = [
    { id: 't1', name: 'Indicatoare Rutiere', level: 9 },
    { id: 't2', name: 'Reguli de Circulație', level: 8 },
    { id: 't3', name: 'Prim Ajutor', level: 6 },
];
const anaPractical: Competency[] = [
    { id: 'p1', name: 'Parcare Laterală', level: 7 },
    { id: 'p2', name: 'Condus pe Autostradă', level: 7 },
    { id: 'p3', name: 'Întoarcere din 3 Mișcări', level: 9 },
    { id: 'p4', name: 'Pornire în Rampă', level: 8 },
];

const bogdanTheory: Competency[] = [
    { id: 't1', name: 'Indicatoare Rutiere', level: 5 },
    { id: 't2', name: 'Reguli de Circulație', level: 6 },
    { id: 't3', name: 'Prim Ajutor', level: 2 },
];
const bogdanPractical: Competency[] = [
    { id: 'p1', name: 'Parcare Laterală', level: 3 },
    { id: 'p2', name: 'Condus pe Autostradă', level: 3 },
    { id: 'p3', name: 'Întoarcere din 3 Mișcări', level: 5 },
    { id: 'p4', name: 'Pornire în Rampă', level: 5 },
];

const cristinaTheory: Competency[] = [
    { id: 't1', name: 'Indicatoare Rutiere', level: 10 },
    { id: 't2', name: 'Reguli de Circulație', level: 10 },
    { id: 't3', name: 'Prim Ajutor', level: 9 },
];
const cristinaPractical: Competency[] = [
    { id: 'p1', name: 'Parcare Laterală', level: 9 },
    { id: 'p2', name: 'Condus pe Autostradă', level: 10 },
    { id: 'p3', name: 'Întoarcere din 3 Mișcări', level: 10 },
    { id: 'p4', name: 'Pornire în Rampă', level: 10 },
];


export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Ana Popescu',
    avatarUrl: 'https://picsum.photos/seed/ana/200/200',
    joinDate: '2023-08-15',
    averageGrade: calculateAverageGrade(anaTheory, anaPractical),
    theoryCompetencies: anaTheory,
    practicalCompetencies: anaPractical,
    messages: [
        { id: 'm1', text: 'Putem exersa parcarea în spații mai înguste data viitoare?', date: new Date().toISOString(), type: 'practice_request' },
        { id: 'm2', text: "Nu sunt sigură în legătură cu prioritatea în intersecțiile nesemnalizate.", date: new Date(Date.now() - 86400000).toISOString(), type: 'question' },
    ],
    auditLog: [
        {id: 'l1', date: new Date(Date.now() - 86400000*2).toISOString(), user: 'Alex Doe', action: 'A actualizat nota pentru "Parcare Laterală" de la 6 la 7.'}
    ]
  },
  {
    id: '2',
    name: 'Bogdan Ionescu',
    avatarUrl: 'https://picsum.photos/seed/bogdan/200/200',
    joinDate: '2023-09-01',
    averageGrade: calculateAverageGrade(bogdanTheory, bogdanPractical),
    theoryCompetencies: bogdanTheory,
    practicalCompetencies: bogdanPractical,
    messages: [
        { id: 'm3', text: 'Sunt disponibil pentru o ședință suplimentară vineri.', date: new Date().toISOString(), type: 'question' },
    ],
    auditLog: [
       {id: 'l2', date: new Date(Date.now() - 86400000*5).toISOString(), user: 'Alex Doe', action: 'Evaluare inițială completată.'}
    ]
  },
  {
    id: '3',
    name: 'Cristina Vasilescu',
    avatarUrl: 'https://picsum.photos/seed/cristina/200/200',
    joinDate: '2023-07-20',
    averageGrade: calculateAverageGrade(cristinaTheory, cristinaPractical),
    theoryCompetencies: cristinaTheory,
    practicalCompetencies: cristinaPractical,
    messages: [
      { id: 'm4', text: 'Mă simt pregătită pentru examen!', date: new Date().toISOString(), type: 'practice_request' },
    ],
    auditLog: [
      {id: 'l3', date: new Date(Date.now() - 86400000*3).toISOString(), user: 'Alex Doe', action: 'A actualizat nota pentru "Întoarcere din 3 Mișcări" la 10 (stăpânită).'}
    ]
  },
];
