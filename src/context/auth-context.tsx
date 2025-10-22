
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
      fetchUser: (email: string) => Promise<User | null>;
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
  
  const fetchUser = async (email: string): Promise<User | null> => {
    if (email === 'admin@educentral.com') {
        return {
          id: '1', 
          name: 'Admin Ali', 
          email: 'admin@educentral.com', 
          avatar: 'https://picsum.photos/seed/user1/100/100', 
          role: 'admin'
        };
    }

    // Check staff collection first
    let q = query(collection(db, "staff"), where("email", "==", email), limit(1));
    let querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        const staffDoc = querySnapshot.docs[0];
        const staffData = staffDoc.data() as Staff;
        // Determine role from accessLevel
        let role: Role = 'teacher'; // Default for staff
        if (staffData.accessLevel === 'Admin') {
            role = 'admin';
        } else if (staffData.accessLevel === 'Teacher') {
            role = 'teacher';
        }
        
        return {
            id: staffDoc.id,
            name: staffData.name,
            email: staffData.email,
            avatar: staffData.avatar,
            role: role
        };
    }

    // If not in staff, check students collection
    q = query(collection(db, "students"), where("email", "==", email), limit(1));
    querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        const studentDoc = querySnapshot.docs[0];
        const studentData = studentDoc.data() as Student;
        return {
            id: studentDoc.id,
            name: `${studentData.firstName} ${studentData.lastName}`,
            email: studentData.email,
            avatar: studentData.avatar,
            role: 'student'
        };
    }
    
    return null;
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
