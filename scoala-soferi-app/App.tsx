import React, { useState, useCallback, useEffect } from 'react';
import { Login } from './components/Login';
import { InstructorDashboard } from './components/InstructorDashboard';
import { StudentDetail } from './components/StudentDetail';
import { StudentDashboard } from './components/StudentDashboard';
import { Header } from './components/Header';
import { mockStudents } from './data/mockData';
import { type Student, type StudentMessage, type AuditLog } from './types';

type User = { role: 'instructor'; name: string } | { role: 'student'; studentId: string };

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('drivingSchoolUser');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('drivingSchoolUser');
    }
  }, []);

  const handleLogin = useCallback((role: 'instructor' | 'student') => {
    let user: User;
    if (role === 'instructor') {
      user = { role: 'instructor', name: 'Alex Doe' };
    } else {
      // For demonstration, we log in as the first student
      user = { role: 'student', studentId: mockStudents[0].id };
    }
    setCurrentUser(user);
    localStorage.setItem('drivingSchoolUser', JSON.stringify(user));
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setSelectedStudent(null);
    localStorage.removeItem('drivingSchoolUser');
  }, []);

  const handleSelectStudent = useCallback((studentId: string) => {
    const student = students.find(s => s.id === studentId);
    setSelectedStudent(student || null);
  }, [students]);

  const handleBackToList = useCallback(() => {
    setSelectedStudent(null);
  }, []);

  const handleUpdateStudent = useCallback((updatedStudent: Student) => {
    const originalStudent = students.find(s => s.id === updatedStudent.id);
    if (!originalStudent || !currentUser || currentUser.role !== 'instructor') return;

    const changes: string[] = [];
    
    // Check for changed grades in theory
    updatedStudent.theoryCompetencies.forEach(updatedComp => {
        const originalComp = originalStudent.theoryCompetencies.find(c => c.id === updatedComp.id);
        if (originalComp && originalComp.level !== updatedComp.level) {
            changes.push(`A actualizat nota pentru "${updatedComp.name}" de la ${originalComp.level} la ${updatedComp.level}.`);
        }
    });

    // Check for changed grades or new maneuvers in practical
    updatedStudent.practicalCompetencies.forEach(updatedComp => {
        const originalComp = originalStudent.practicalCompetencies.find(c => c.id === updatedComp.id);
        if (originalComp && originalComp.level !== updatedComp.level) {
            changes.push(`A actualizat nota pentru "${updatedComp.name}" de la ${originalComp.level} la ${updatedComp.level}.`);
        } else if (!originalComp) {
             changes.push(`A adăugat manevra "${updatedComp.name}" cu nota ${updatedComp.level}.`);
        }
    });

    const action = changes.length > 0 ? changes.join(' ') : 'A revizuit profilul de competențe (fără modificări).';

    const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        date: new Date().toISOString(),
        user: (currentUser as {name: string}).name,
        action: action,
    };

    const studentWithLog = {
        ...updatedStudent,
        auditLog: [newLog, ...updatedStudent.auditLog]
    };

    setStudents(prevStudents =>
      prevStudents.map(s => (s.id === studentWithLog.id ? studentWithLog : s))
    );
    setSelectedStudent(studentWithLog);
  }, [students, currentUser]);
  
  const handleSendMessage = useCallback((studentId: string, text: string, type: 'question' | 'practice_request') => {
    setStudents(prevStudents => {
        return prevStudents.map(student => {
            if (student.id === studentId) {
                const newMessage: StudentMessage = {
                    id: `msg-${Date.now()}`,
                    text,
                    type,
                    date: new Date().toISOString()
                };
                 const newLog: AuditLog = {
                    id: `log-${Date.now()}`,
                    date: new Date().toISOString(),
                    user: student.name,
                    action: `A trimis o nouă ${type === 'question' ? 'întrebare' : 'cerere de practică'}.`
                }
                return {
                    ...student,
                    messages: [newMessage, ...student.messages],
                    auditLog: [newLog, ...student.auditLog]
                };
            }
            return student;
        });
    });
  }, []);


  const handleArchiveStudent = useCallback((studentId: string) => {
    setStudents(prevStudents => prevStudents.filter(s => s.id !== studentId));
    setSelectedStudent(null);
  }, []);

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }
  
  const loggedInStudent = students.find(s => s.id === (currentUser as any).studentId);
  const userName = currentUser.role === 'instructor' ? currentUser.name : loggedInStudent?.name || 'Elev';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userName={userName} onLogout={handleLogout} />
      <main className="p-4 sm:p-6 lg:p-8">
        {currentUser.role === 'instructor' ? (
          selectedStudent ? (
            <StudentDetail
              student={selectedStudent}
              onUpdate={handleUpdateStudent}
              onBack={handleBackToList}
              onArchive={handleArchiveStudent}
            />
          ) : (
            <InstructorDashboard
              students={students}
              onSelectStudent={handleSelectStudent}
            />
          )
        ) : (
          loggedInStudent ? (
            <StudentDashboard student={loggedInStudent} onSendMessage={handleSendMessage} />
          ) : (
            <div className="text-center text-red-500">Eroare: Datele elevului nu au putut fi încărcate.</div>
          )
        )}
      </main>
    </div>
  );
};

export default App;
