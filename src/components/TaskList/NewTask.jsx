import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const NewTask = ({ data, employeeId, taskIndex }) => {
  const [, setUserData] = useContext(AuthContext);

  // Accept Task Function
  const handleAcceptTask = () => {
    setUserData((previousData) => {
      return previousData.map((employee) => {
        if (employee.id !== employeeId) {
          return employee;
        }

        const currentTask = employee.tasks[taskIndex];

        if (!currentTask || !currentTask.newTask) {
          return employee;
        }

        const updatedTasks = employee.tasks.map((task, index) => {
          if (index === taskIndex) {
            return {
              ...task,
              active: true,
              newTask: false,
            };
          }

          return task;
        });

        return {
          ...employee,

          tasks: updatedTasks,

          taskCounts: {
            ...employee.taskCounts,
            newTask: Math.max(0, employee.taskCounts.newTask - 1),
            active: employee.taskCounts.active + 1,
          },
        };
      });
    });
  };

  return (
    <div className="flex h-full min-h-[260px] w-[300px] flex-shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {data.category}
        </h3>

        <h4 className="text-xs font-medium text-slate-500">{data.taskDate}</h4>
      </div>

      <h2 className="mt-5 break-words text-xl font-bold text-slate-800">
        {data.taskTitle}
      </h2>

      <p className="mt-3 flex-1 break-words text-sm leading-6 text-slate-600">
        {data.taskDescription}
      </p>

      <div className="mt-6">
        <button
          type="button"
          onClick={handleAcceptTask}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
