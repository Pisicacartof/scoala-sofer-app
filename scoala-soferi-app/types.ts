export interface Competency {
  id: string;
  name: string;
  level: number; // 1-10
}

export interface StudentMessage {
  id: string;
  text: string;
  date: string;
  type: 'question' | 'practice_request';
}

export interface AuditLog {
  id: string;
  date: string;
  user: string; // Instructor name
  action: string;
}

export interface Student {
  id: string;
  name: string;
  avatarUrl: string;
  joinDate: string;
  averageGrade: number; // 1-10
  theoryCompetencies: Competency[];
  practicalCompetencies: Competency[];
  messages: StudentMessage[];
  auditLog: AuditLog[];
}
