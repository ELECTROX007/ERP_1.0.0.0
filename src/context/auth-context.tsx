
"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { User, Student, Staff } from "@/lib/placeholder-data";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";

type Role = "admin" | "teacher" | "student";

interface AuthState {
  user: User | null;
}

type AuthAction =
  | { type: "LOGIN"; payload: { user: User } }
  | { type: "LOGOUT" };

const AuthContext = createContext<
  | (AuthState & {
      login: (user: User) => void;
      logout: () => void;
      fetchUser: (email: string, role: Role) => Promise<User | null>;
    })
  | undefined
>(undefined);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload.user };
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, { user: null });

  const login = (user: User) => {
    dispatch({ type: "LOGIN", payload: { user } });
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };
  
  const fetchUser = async (email: string, role: Role): Promise<User | null> => {
    let q;
    let userRecord: User | null = null;
    
    // In a real app, you'd have a single 'users' collection.
    // For this demo, we check students and staff collections.
    // The admin user remains a special case from placeholder data.
    if (email === 'admin@educentral.com' && role === 'admin') {
        return {
          id: '1', 
          name: 'Admin Ali', 
          email: 'admin@educentral.com', 
          avatar: 'https://picsum.photos/seed/user1/100/100', 
          role: 'admin'
        };
    }

    if (role === 'student') {
        q = query(collection(db, "students"), where("email", "==", email), limit(1));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const studentDoc = querySnapshot.docs[0];
            const studentData = studentDoc.data() as Student;
            userRecord = {
                id: studentDoc.id,
                name: `${studentData.firstName} ${studentData.lastName}`,
                email: studentData.email,
                avatar: studentData.avatar,
                role: 'student'
            };
        }
    } else if (role === 'teacher') {
        q = query(collection(db, "staff"), where("email", "==", email), where("department", "==", "Academics"), limit(1));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const staffDoc = querySnapshot.docs[0];
            const staffData = staffDoc.data() as Staff;
            userRecord = {
                id: staffDoc.id,
                name: staffData.name,
                email: staffData.email,
                avatar: staffData.avatar,
                role: 'teacher'
            };
        }
    }
    
    return userRecord;
  }


  return (
    <AuthContext.Provider value={{ ...state, login, logout, fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
