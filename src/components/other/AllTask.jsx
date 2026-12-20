import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData] = useContext(AuthContext);

  const employees = userData || [];

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Section Heading */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">
          Employee Task Overview
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Track task progress across all employees.
        </p>
      </div>

      {/* Employee Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-indigo-50">
              <th className="px-4 py-3 text-sm font-semibold text-slate-700">
                Employee Name
              </th>

              <th className="px-4 py-3 text-sm font-semibold text-indigo-700">
                New Tasks
              </th>

              <th className="px-4 py-3 text-sm font-semibold text-amber-700">
                Active Tasks
              </th>

              <th className="px-4 py-3 text-sm font-semibold text-emerald-700">
                Completed
              </th>

              <th className="px-4 py-3 text-sm font-semibold text-rose-700">
                Failed
              </th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee, index) => (
              <tr
                key={employee.id ?? index}
                className="border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                  {employee.firstName}
                </td>

                <td className="px-4 py-4 text-sm font-medium text-indigo-600">
                  {employee.taskCounts?.newTask || 0}
                </td>

                <td className="px-4 py-4 text-sm font-medium text-amber-600">
                  {employee.taskCounts?.active || 0}
                </td>

                <td className="px-4 py-4 text-sm font-medium text-emerald-600">
                  {employee.taskCounts?.completed || 0}
                </td>

                <td className="px-4 py-4 text-sm font-medium text-rose-600">
                  {employee.taskCounts?.failed || 0}
                </td>
              </tr>
            ))}

            {employees.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-4 py-8 text-center text-sm text-slate-500"
                >
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTask;
