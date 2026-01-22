// context/AuthContext.tsx

import React, { createContext, useContext, useReducer } from "react";
import { authReducer, initialAuthState } from "../Reducers/AuthReducer";

type AuthContextType = {
  state: any;
  dispatch: React.Dispatch<any>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
