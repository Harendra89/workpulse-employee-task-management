import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div className="flex h-full min-h-[260px] w-[300px] flex-shrink-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Category and Date */}
      <div className="flex items-center justify-between gap-2">
        <h3 className="rounded-md bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {data.category}
        </h3>

        <h4 className="text-xs font-medium text-slate-500">{data.taskDate}</h4>
      </div>

      {/* Task Title */}
      <h2 className="mt-5 break-words text-xl font-bold text-slate-800">
        {data.taskTitle}
      </h2>

      {/* Task Description */}
      <p className="mt-3 flex-1 break-words text-sm leading-6 text-slate-600">
        {data.taskDescription}
      </p>

      {/* Completed Status */}
      <div className="mt-6">
        <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700">
          <span>✓</span>
          Completed
        </div>
      </div>
    </div>
  );
};

export default CompleteTask;
