import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  createdAt: string;
}

interface SubjectContextType {
  subjects: Subject[];
  addSubject: (subject: Omit<Subject, 'id' | 'createdAt'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  getSubjectById: (id: string) => Subject | undefined;
}

const SubjectContext = createContext<SubjectContextType | undefined>(undefined);

const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'math', name: 'Matemática', color: '#0066FF', icon: '📐', createdAt: new Date().toISOString() },
  { id: 'portuguese', name: 'Português', color: '#10B981', icon: '📚', createdAt: new Date().toISOString() },
  { id: 'english', name: 'Inglês', color: '#F59E0B', icon: '🌍', createdAt: new Date().toISOString() },
  { id: 'science', name: 'Ciências', color: '#8B5CF6', icon: '🔬', createdAt: new Date().toISOString() },
  { id: 'history', name: 'História', color: '#EF4444', icon: '📜', createdAt: new Date().toISOString() },
];

export const SubjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subjects, setSubjects] = useState<Subject[]>(DEFAULT_SUBJECTS);

  // Load subjects from localStorage on mount
  useEffect(() => {
    const savedSubjects = localStorage.getItem('studyflow_subjects');
    if (savedSubjects) {
      try {
        setSubjects(JSON.parse(savedSubjects));
      } catch (error) {
        console.error('Failed to load subjects from localStorage:', error);
        setSubjects(DEFAULT_SUBJECTS);
      }
    }
  }, []);

  // Save subjects to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('studyflow_subjects', JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = (subject: Omit<Subject, 'id' | 'createdAt'>) => {
    const newSubject: Subject = {
      ...subject,
      id: `subject_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setSubjects([...subjects, newSubject]);
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(subjects.map(subject =>
      subject.id === id ? { ...subject, ...updates } : subject
    ));
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  const getSubjectById = (id: string) => {
    return subjects.find(subject => subject.id === id);
  };

  return (
    <SubjectContext.Provider
      value={{
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        getSubjectById,
      }}
    >
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubject = () => {
  const context = useContext(SubjectContext);
  if (!context) {
    throw new Error('useSubject must be used within SubjectProvider');
  }
  return context;
};
