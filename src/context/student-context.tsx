
"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Student } from "@/lib/placeholder-data";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

interface StudentContextType {
  students: Student[];
  addStudent: (student: Omit<Student, 'id' | 'avatar' | 'status' | 'grades'> & { dateOfBirth: Date }) => Promise<void>;
  loading: boolean;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    setLoading(true);
    const studentsCollection = collection(db, "students");
    const studentSnapshot = await getDocs(studentsCollection);
    const studentList = studentSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Student));
    setStudents(studentList);
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async (studentData: Omit<Student, 'id' | 'avatar' | 'status' | 'grades'> & { dateOfBirth: Date }) => {
    const newStudentData = {
      ...studentData,
      dateOfBirth: studentData.dateOfBirth.toISOString().split('T')[0],
      avatar: `https://picsum.photos/seed/student${students.length + 1}/100/100`,
      status: 'Active',
      grades: {},
      createdAt: serverTimestamp(),
    };
    const docRef = await addDoc(collection(db, "students"), newStudentData);
    // Refresh student list to show the new student
    fetchStudents();
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, loading }}>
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
