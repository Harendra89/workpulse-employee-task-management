import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const isLoginSuccessful = handleLogin(email.trim(), password);

    if (!isLoginSuccessful) {
      setError("Invalid email or password. Please try again.");
      setPassword("");
      return;
    }

    setError("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
        {/* WorkPulse Branding */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-600 text-white text-2xl font-bold">
            W
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800">WorkPulse</h1>

            <p className="text-sm text-slate-500">Employee Task Management</p>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-800">Welcome Back!</h2>

          <p className="text-slate-500 mt-2">
            Sign in to continue to your workspace.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={submitHandler} className="flex flex-col">
          <label className="text-sm font-medium text-slate-700 mb-2">
            Email Address
          </label>

          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            required
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full bg-white text-slate-800 border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-indigo-600 placeholder:text-slate-400"
          />

          <label className="text-sm font-medium text-slate-700 mb-2">
            Password
          </label>

          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            required
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            className="w-full bg-white text-slate-800 border border-slate-300 rounded-lg px-4 py-3 mb-5 outline-none focus:border-indigo-600 placeholder:text-slate-400"
          />

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-7">
          Manage Tasks. Stay Productive.
        </p>
      </div>
    </div>
  );
};

export default Login;
