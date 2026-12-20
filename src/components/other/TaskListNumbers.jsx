import React from "react";

const TaskListNumbers = ({ data }) => {
  const taskCounts = data?.taskCounts || {};

  const tasks = [
    {
      title: "New Tasks",
      count: taskCounts.newTask || 0,
      color: "border-indigo-500",
      textColor: "text-indigo-600",
      labelColor: "text-indigo-50",
      bgColor: "bg-indigo-50",
    },
    {
      title: "Completed Tasks",
      count: taskCounts.completed || 0,
      color: "border-emerald-500",
      textColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Active Tasks",
      count: taskCounts.active || 0,
      color: "border-amber-500",
      textColor: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      title: "Failed Tasks",
      count: taskCounts.failed || 0,
      color: "border-rose-500",
      textColor: "text-rose-600",
      bgColor: "bg-rose-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 mt-8 sm:grid-cols-2 xl:grid-cols-4">
      {tasks.map((task, index) => (
        <div
          key={index}
          className={`rounded-xl border border-slate-200 border-l-4 ${task.color} bg-white p-6 shadow-sm`}
        >
          <div
            className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg ${task.bgColor}`}
          >
            <span className={`text-xl font-bold ${task.textColor}`}>
              {task.count}
            </span>
          </div>

          <h2 className="text-3xl font-bold text-slate-800">{task.count}</h2>

          <h3 className="mt-1 text-sm font-medium text-slate-500">
            {task.title}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumbers;
