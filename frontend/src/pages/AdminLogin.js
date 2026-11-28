
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/auth/login", {
        email: email.trim(),
        password
      });

      if (!response.data?.success || !response.data?.token) {
        throw new Error("Invalid login response.");
      }

      sessionStorage.setItem("ownerToken", response.data.token);

      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        <Link
          to="/"
          className="text-sm text-neutral-400 hover:text-white"
        >
          ← Back to website
        </Link>

        <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-7 sm:p-9 shadow-2xl">

          <div className="mb-8">
            <p className="text-red-500 text-xs font-bold uppercase tracking-[0.25em]">
              Restaurant Management
            </p>

            <h1 className="text-3xl font-bold mt-3">
              Owner Login
            </h1>

            <p className="text-neutral-400 text-sm mt-2">
              Sign in to manage Dosa Junction and Chaap Junction.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm text-neutral-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter owner email"
                autoComplete="username"
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-3 outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-sm text-neutral-300 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-3 outline-none focus:border-red-500"
              />
            </div>

            {error && (
              <div className="bg-red-950 border border-red-800 text-red-300 rounded-xl p-3 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !email.trim() || !password}
              className="w-full bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl py-3.5 font-semibold transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <p className="text-xs text-neutral-500 text-center mt-7">
            Authorized restaurant owner access only.
          </p>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
