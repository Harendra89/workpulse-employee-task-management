import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  const [userData] = useContext(AuthContext);

  // Check logged-in user when application loads
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);

      setUser(userData.role);
      setLoggedInUserData(userData.data || null);
    }
  }, []);

  // Handle Admin and Employee Login
  const handleLogin = (email, password) => {
    // Admin Login
    if (email === "admin@me.com" && password === "123") {
      setUser("admin");

      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));

      return true;
    }

    // Employee Login
    const employee = (userData || []).find(
      (employee) => email === employee.email && password === employee.password,
    );

    if (employee) {
      setUser("employee");
      setLoggedInUserData(employee);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "employee",
          data: employee,
        }),
      );

      return true;
    }

    // Invalid Credentials
    return false;
  };

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === "admin" && <AdminDashboard changeUser={setUser} />}

      {user === "employee" && (
        <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
      )}
    </>
  );
};

export default App;
