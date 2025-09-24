
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";
import { Student, Applicant, LeaveRequest, TCRequest, SeatManagementData, initialSeatManagementData } from "@/lib/placeholder-data";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp, doc, deleteDoc, updateDoc, writeBatch, onSnapshot, query, where, getDoc, setDoc } from "firebase/firestore";

type NewStudentData = Omit<Student, 'id' | 'avatar' | 'status' | 'grades' | 'dateOfBirth'> & { dateOfBirth: Date };
type UpdateStudentData = Partial<Omit<Student, 'id' | 'dateOfBirth'> & { dateOfBirth?: Date }>;


interface StudentContextType {
  students: Student[];
  applications: Applicant[];
  leaveRequests: LeaveRequest[];
  tcRequests: TCRequest[];
  seatManagement: SeatManagementData[];
  
  addStudent: (student: NewStudentData) => Promise<void>;
  addStudentToState: (student: Student) => void;
  bulkAddStudents: (students: NewStudentData[]) => Promise<void>;
  updateStudent: (id: string, student: UpdateStudentData) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;

  updateApplicationStatus: (id: string, status: Applicant['status']) => Promise<void>;
  deleteApplication: (id: string) => Promise<void>;

  handleLeaveAction: (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => Promise<void>;
  handleTCAction: (id: string, action: 'clear_fees' | 'clear_library' | 'clear_sports' | 'delete' | 'add' | 'edit' | 'generate_tc', payload?: any) => Promise<void>;
  updateSeatManagement: (grade: string, data: { totalCapacity: number, reservedSeats: number }) => Promise<void>;

  loading: {
    students: boolean;
    applications: boolean;
    leave: boolean;
    tc: boolean;
    seatManagement: boolean;
  };
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [applications, setApplications] = useState<Applicant[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [tcRequests, setTcRequests] = useState<TCRequest[]>([]);
  const [seatManagement, setSeatManagement] = useState<SeatManagementData[]>([]);
  
  const [loading, setLoading] = useState({
    students: true,
    applications: true,
    leave: true,
    tc: true,
    seatManagement: true,
  });

  const setLoadingState = (key: keyof StudentContextType['loading'], value: boolean) => {
    setLoading(prev => ({ ...prev, [key]: value }));
  }

  useEffect(() => {
    // Seed initial seat management data if collection is empty
    const seedSeatManagement = async () => {
        const seatManagementCollection = collection(db, 'seatManagement');
        const snapshot = await getDocs(seatManagementCollection);
        if (snapshot.empty) {
            console.log("Seeding initial seat management data...");
            const batch = writeBatch(db);
            initialSeatManagementData.forEach(data => {
                const docRef = doc(db, 'seatManagement', data.id);
                batch.set(docRef, data);
            });
            await batch.commit();
        }
    };
    seedSeatManagement();


    const unsubStudents = onSnapshot(collection(db, "students"), (snapshot) => {
        const studentList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
        setStudents(studentList);
        setLoadingState('students', false);
    }, (error) => { console.error("Student listener error:", error); setLoadingState('students', false); });
    
    const unsubApps = onSnapshot(collection(db, "applications"), (snapshot) => {
        const appList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Applicant));
        setApplications(appList);
        setLoadingState('applications', false);
    }, (error) => { console.error("Application listener error:", error); setLoadingState('applications', false); });

    const unsubLeave = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
        const leaveList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LeaveRequest));
        setLeaveRequests(leaveList);
        setLoadingState('leave', false);
    }, (error) => { console.error("Leave listener error:", error); setLoadingState('leave', false); });

    const unsubTC = onSnapshot(collection(db, "tcRequests"), (snapshot) => {
        const tcList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TCRequest));
        setTcRequests(tcList);
        setLoadingState('tc', false);
    }, (error) => { console.error("TC listener error:", error); setLoadingState('tc', false); });

    const unsubSeats = onSnapshot(collection(db, "seatManagement"), (snapshot) => {
        const seatList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SeatManagementData));
        setSeatManagement(seatList);
        setLoadingState('seatManagement', false);
    }, (error) => { console.error("Seat Management listener error:", error); setLoadingState('seatManagement', false); });


    return () => {
        unsubStudents();
        unsubApps();
        unsubLeave();
        unsubTC();
        unsubSeats();
    };
  }, []);

  const addStudentToState = (student: Student) => {
    setStudents(prevStudents => [...prevStudents, student]);
  };

  const addStudent = async (studentData: NewStudentData) => {
      const newStudentPayload = {
        ...studentData,
        dateOfBirth: studentData.dateOfBirth.toISOString().split('T')[0],
        avatar: `https://picsum.photos/seed/student${Date.now()}/100/100`,
        status: 'Active',
        grades: {},
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, "students"), newStudentPayload);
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

    await batch.commit();
  };

  const updateStudent = async (id: string, studentData: UpdateStudentData) => {
    const studentDoc = doc(db, "students", id);
    const updatedData: { [key: string]: any } = { ...studentData };
    if (studentData.dateOfBirth) {
        updatedData.dateOfBirth = studentData.dateOfBirth.toISOString().split('T')[0];
    }
    await updateDoc(studentDoc, updatedData);
  };

  const deleteStudent = async (id: string) => {
    await deleteDoc(doc(db, "students", id));
  };

  const updateApplicationStatus = async (applicantId: string, status: Applicant['status']) => {
    const applicantRef = doc(db, "applications", applicantId);
    
    if (status === 'Approved') {
        const applicantSnap = await getDoc(applicantRef);
        if (applicantSnap.exists()) {
            const applicant = applicantSnap.data() as Omit<Applicant, 'id'>;

            const { submitted, ...studentData } = applicant;
            const newStudentPayload = {
                ...studentData,
                dateOfBirth: applicant.dateOfBirth,
                status: 'Active',
                grades: {},
                avatar: `https://picsum.photos/seed/student${Date.now()}/100/100`,
                createdAt: serverTimestamp(),
            };
            await addDoc(collection(db, "students"), newStudentPayload);
            // After enrolling, delete the application
            await deleteDoc(applicantRef);
        }
    } else {
       await updateDoc(applicantRef, { status });
    }
  };

  const deleteApplication = async (applicantId: string) => {
    await deleteDoc(doc(db, "applications", applicantId));
  };
  
  const handleLeaveAction = async (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => {
    if (action === 'add') {
        const newRequest = { ...payload, createdAt: serverTimestamp() };
        await addDoc(collection(db, "leaveRequests"), newRequest);
    } else {
        const requestRef = doc(db, "leaveRequests", id);
        if (action === 'approve' || action === 'reject') {
            const status = action === 'approve' ? 'Approved' : 'Rejected';
            await updateDoc(requestRef, { status });
        } else if (action === 'delete') {
            await deleteDoc(requestRef);
        } else if (action === 'edit') {
            await updateDoc(requestRef, payload);
        }
    }
  };

  const handleTCAction = async (id: string, action: 'clear_fees' | 'clear_library' | 'clear_sports' | 'delete' | 'add' | 'edit', payload?: any) => {
    if (action === 'add') {
        const newRequest = {
            ...payload,
            clearanceStatus: { fees: 'Pending', library: 'Pending', sports: 'Pending' },
            createdAt: serverTimestamp()
        };
        const docRef = doc(collection(db, "tcRequests"));
        await setDoc(docRef, newRequest);
        return;
    } 
    
    const requestRef = doc(db, "tcRequests", id);
    if (action.startsWith('clear_')) {
        const department = action.split('_')[1] as keyof TCRequest['clearanceStatus'];
        await updateDoc(requestRef, { [`clearanceStatus.${department}`]: 'Cleared' });
    } else if (action === 'delete') {
        await deleteDoc(requestRef);
    } else if (action === 'edit') {
        await updateDoc(requestRef, payload);
    }
  };

  const updateSeatManagement = async (grade: string, data: { totalCapacity: number, reservedSeats: number }) => {
    const seatDocRef = doc(db, "seatManagement", grade);
    await updateDoc(seatDocRef, data);
  };

  return (
    <StudentContext.Provider value={{ 
        students,
        applications, 
        leaveRequests,
        tcRequests,
        seatManagement,
        addStudent, 
        addStudentToState, 
        bulkAddStudents, 
        updateStudent, 
        deleteStudent,
        updateApplicationStatus,
        deleteApplication,
        handleLeaveAction,
        handleTCAction,
        updateSeatManagement,
        loading 
    }}>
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
