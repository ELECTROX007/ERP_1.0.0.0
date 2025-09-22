"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { User, users } from "@/lib/placeholder-data";

type Role = "admin" | "teacher" | "student";

interface AuthState {
  user: (User & { role: Role }) | null;
}

type AuthAction =
  | { type: "LOGIN"; payload: { email: string; role: Role } }
  | { type: "LOGOUT" };

const AuthContext = createContext<
  | (AuthState & {
      login: (email: string, role: Role) => void;
      logout: () => void;
    })
  | undefined
>(undefined);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN":
      const foundUser = users.find(u => u.email === action.payload.email);
      if (foundUser && foundUser.role === action.payload.role) {
        return {
          user: { ...foundUser, role: action.payload.role },
        };
      }
      // In a real app, you'd throw an error or handle this failure case.
      // For this demo, we'll just fail silently and not log in.
      return state;
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, { user: null });

  const login = (email: string, role: Role) => {
    dispatch({ type: "LOGIN", payload: { email, role } });
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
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
