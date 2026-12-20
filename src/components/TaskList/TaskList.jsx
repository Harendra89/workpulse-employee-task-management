import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  const [userData] = useContext(AuthContext);

  // Get the latest employee data from Context
  const employeeData =
    userData?.find((employee) => employee.id === data?.id) || data;

  const tasks = employeeData?.tasks || [];

  return (
    <section className="mt-8 w-full">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">My Tasks</h2>

        <span className="rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
          {tasks.length} Tasks
        </span>
      </div>

      <div
        id="tasklist"
        className="flex w-full items-stretch justify-start gap-5 overflow-x-auto pb-4"
      >
        {tasks.map((elem, idx) => {
          if (elem.active) {
            return (
              <AcceptTask
                key={idx}
                data={elem}
                employeeId={employeeData.id}
                taskIndex={idx}
              />
            );
          }

          if (elem.newTask) {
            return (
              <NewTask
                key={idx}
                data={elem}
                employeeId={employeeData.id}
                taskIndex={idx}
              />
            );
          }

          if (elem.completed) {
            return <CompleteTask key={idx} data={elem} />;
          }

          if (elem.failed) {
            return <FailedTask key={idx} data={elem} />;
          }

          return null;
        })}

        {tasks.length === 0 && (
          <div className="w-full rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-medium text-slate-700">No tasks assigned yet.</p>
            <p className="mt-1 text-sm text-slate-500">
              New tasks assigned to you will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TaskList;
