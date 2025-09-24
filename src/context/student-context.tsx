
"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Student } from "@/lib/placeholder-data";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp, doc, deleteDoc, updateDoc, writeBatch } from "firebase/firestore";

type NewStudentData = Omit<Student, 'id' | 'avatar' | 'status' | 'grades' | 'dateOfBirth'> & { dateOfBirth: Date };
type UpdateStudentData = Partial<Omit<Student, 'id' | 'dateOfBirth'> & { dateOfBirth?: Date }>;


interface StudentContextType {
  students: Student[];
  addStudent: (student: NewStudentData) => Promise<void>;
  addStudentToState: (student: Student) => void;
  bulkAddStudents: (students: NewStudentData[]) => Promise<void>;
  updateStudent: (id: string, student: UpdateStudentData) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;
  loading: boolean;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    setLoading(true);
    try {
        const studentsCollection = collection(db, "students");
        const studentSnapshot = await getDocs(studentsCollection);
        const studentList = studentSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        } as Student));
        setStudents(studentList);
    } catch (error) {
        console.error("Error fetching students from Firestore:", error);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudentToState = (student: Student) => {
    setStudents(prevStudents => [...prevStudents, student]);
  };

  const addStudent = async (studentData: NewStudentData) => {
    try {
      const newStudentData = {
        ...studentData,
        dateOfBirth: studentData.dateOfBirth.toISOString().split('T')[0],
        avatar: `https://picsum.photos/seed/student${Date.now()}/100/100`,
        status: 'Active',
        grades: {},
        createdAt: serverTimestamp(),
      };
      const docRef = await addDoc(collection(db, "students"), newStudentData);
      const newStudent = { id: docRef.id, ...newStudentData } as Student;
      addStudentToState(newStudent);
    } catch (error) {
      console.error("Error adding student:", error);
      throw error;
    }
  };

  const bulkAddStudents = async (studentData: NewStudentData[]) => {
    const batch = writeBatch(db);
    const studentsCollection = collection(db, "students");

    studentData.forEach(student => {
      const newStudentData = {
        ...student,
        dateOfBirth: student.dateOfBirth.toISOString().split('T')[0],
        avatar: `https://picsum.photos/seed/student${Date.now()}${Math.random()}/100/100`,
        status: 'Active',
        grades: {},
        createdAt: serverTimestamp(),
      };
      const docRef = doc(studentsCollection);
      batch.set(docRef, newStudentData);
    });

    try {
        await batch.commit();
        // After successful commit, refetch all students to get the updated list
        await fetchStudents();
    } catch (error) {
        console.error("Error adding students in bulk: ", error);
        throw error;
    }
  };

  const updateStudent = async (id: string, studentData: UpdateStudentData) => {
    try {
        const studentDoc = doc(db, "students", id);
        const updatedData = { ...studentData };
        if (studentData.dateOfBirth) {
            updatedData.dateOfBirth = studentData.dateOfBirth.toISOString().split('T')[0];
        }
        await updateDoc(studentDoc, updatedData);
        // Optimistically update local state
        setStudents(prevStudents => 
            prevStudents.map(student => 
                student.id === id ? { ...student, ...updatedData } as Student : student
            )
        );
    } catch (error) {
        console.error("Error updating student:", error);
        throw error;
    }
  };

  const deleteStudent = async (id: string) => {
    try {
        const studentDoc = doc(db, "students", id);
        await deleteDoc(studentDoc);
        setStudents(prevStudents => prevStudents.filter(student => student.id !== id));
    } catch (error) {
        console.error("Error deleting student:", error);
        throw error;
    }
  };


  return (
    <StudentContext.Provider value={{ students, addStudent, addStudentToState, bulkAddStudents, updateStudent, deleteStudent, loading }}>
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
