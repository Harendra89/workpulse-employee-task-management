import React from "react";

const Header = (props) => {
  const username = props.data?.firstName || "Admin";

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      {/* WorkPulse Branding */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-2xl font-bold text-white">
          W
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-800">WorkPulse</h1>

          <p className="text-sm text-slate-500">Employee Task Management</p>
        </div>
      </div>

      {/* User Information and Logout */}
      <div className="flex items-center justify-between gap-5">
        <div>
          <p className="text-sm text-slate-500">Welcome Back!</p>

          <h2 className="text-lg font-semibold text-slate-800">
            {username} 👋
          </h2>
        </div>

        <button
          onClick={logOutUser}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Header;
