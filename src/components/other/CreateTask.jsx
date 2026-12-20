import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const employeeName = assignTo.trim().toLowerCase();

    const employeeExists = userData.some(
      (employee) => employee.firstName?.toLowerCase() === employeeName,
    );

    if (!employeeExists) {
      alert("Employee not found. Please enter the correct first name.");
      return;
    }

    const task = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    setUserData((previousData) =>
      previousData.map((employee) => {
        if (employee.firstName?.toLowerCase() === employeeName) {
          return {
            ...employee,
            tasks: [...(employee.tasks || []), task],
            taskCounts: {
              ...employee.taskCounts,
              newTask: (employee.taskCounts?.newTask || 0) + 1,
            },
          };
        }

        return employee;
      }),
    );

    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");

    alert("Task created successfully!");
  };

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <form
        onSubmit={submitHandler}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {/* Left Section */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="taskTitle"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Task Title
            </label>

            <input
              id="taskTitle"
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Enter task title"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="taskDate"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Due Date
            </label>

            <input
              id="taskDate"
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="assignTo"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Assign To
            </label>

            <input
              id="assignTo"
              type="text"
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              placeholder="Enter employee first name"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Category
            </label>

            <input
              id="category"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Design, Development, Testing"
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col">
          <label
            htmlFor="taskDescription"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Task Description
          </label>

          <textarea
            id="taskDescription"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            placeholder="Describe the task..."
            required
            className="min-h-48 w-full flex-1 resize-y rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
          />

          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
