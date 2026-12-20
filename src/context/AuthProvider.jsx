import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  // Load employee data when application starts
  useEffect(() => {
    const storedEmployees = localStorage.getItem("employees");

    if (storedEmployees) {
      try {
        const parsedEmployees = JSON.parse(storedEmployees);

        if (Array.isArray(parsedEmployees)) {
          setUserData(parsedEmployees);
          return;
        }
      } catch (error) {
        console.error("Error loading employee data:", error);
      }
    }

    // Initialize sample data only when saved data is unavailable
    setLocalStorage();

    const { employees } = getLocalStorage();

    setUserData(employees || []);
  }, []);

  // Save employee data whenever it changes
  useEffect(() => {
    if (userData !== null) {
      localStorage.setItem("employees", JSON.stringify(userData));
    }
  }, [userData]);

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
