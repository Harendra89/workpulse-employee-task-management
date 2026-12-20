import React, { useContext } from "react";
import Header from "../other/Header";
import TaskListNumbers from "../other/TaskListNumbers";
import TaskList from "../TaskList/TaskList";
import { AuthContext } from "../../context/AuthProvider";

const EmployeeDashboard = (props) => {
  const [userData] = useContext(AuthContext);

  // Get the latest employee data from Context
  const employeeData =
    userData?.find((employee) => employee.id === props.data?.id) || props.data;

  return (
    <div className="min-h-screen p-6 md:p-10 bg-slate-100">
      <Header changeUser={props.changeUser} data={employeeData} />

      <TaskListNumbers data={employeeData} />

      <TaskList data={employeeData} />
    </div>
  );
};

export default EmployeeDashboard;
