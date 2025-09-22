
"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Student, initialStudents } from "@/lib/placeholder-data";

interface StudentContextType {
  students: Student[];
  addStudent: (student: Omit<Student, 'id' | 'avatar' | 'status' | 'grades'> & { dateOfBirth: Date }) => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>(initialStudents);

  const addStudent = (studentData: Omit<Student, 'id' | 'avatar' | 'status' | 'grades'> & { dateOfBirth: Date }) => {
    const newStudent: Student = {
      ...studentData,
      id: `S${String(students.length + 1).padStart(3, '0')}`,
      dateOfBirth: studentData.dateOfBirth.toISOString().split('T')[0],
      avatar: `https://picsum.photos/seed/student${students.length + 1}/100/100`,
      status: 'Active',
      grades: {},
    };
    setStudents(prev => [...prev, newStudent]);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => {
  const context = useContext(StudentContext);
  if (context === undefined) {
    throw new Error("useStudents must be used within a StudentProvider");
  }
  return context;
};
