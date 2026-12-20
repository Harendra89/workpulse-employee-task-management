import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AcceptTask = ({ data, employeeId, taskIndex }) => {
  const [, setUserData] = useContext(AuthContext);

  const handleTaskStatus = (status) => {
    setUserData((previousData) => {
      return previousData.map((employee) => {
        if (employee.id !== employeeId) {
          return employee;
        }

        const currentTask = employee.tasks[taskIndex];

        // Only active tasks can be updated
        if (!currentTask || !currentTask.active) {
          return employee;
        }

        const updatedTasks = employee.tasks.map((task, index) => {
          if (index === taskIndex) {
            return {
              ...task,
              active: false,
              newTask: false,
              completed: status === "completed",
              failed: status === "failed",
            };
          }

          return task;
        });

        const counts = employee.taskCounts;

        return {
          ...employee,
          tasks: updatedTasks,
          taskCounts: {
            ...counts,
            active: Math.max(0, counts.active - 1),
            completed:
              status === "completed" ? counts.completed + 1 : counts.completed,
            failed: status === "failed" ? counts.failed + 1 : counts.failed,
          },
        };
      });
    });
  };

  return (
    <div className="flex h-full min-h-[260px] w-[300px] flex-shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="rounded-md bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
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

      <div className="mt-6 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleTaskStatus("completed")}
          className="rounded-lg bg-emerald-600 px-2 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          Mark Completed
        </button>

        <button
          type="button"
          onClick={() => handleTaskStatus("failed")}
          className="rounded-lg bg-rose-600 px-2 py-2.5 text-xs font-semibold text-white hover:bg-rose-700"
        >
          Mark Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
