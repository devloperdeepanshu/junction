import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  getRememberedEmail,
  getRememberPreference,
} from "../utils/authStorage";

function AdminLogin() {
  const navigate = useNavigate();
  const { isAuthenticated, checkingAuth, loginSuccess } = useAuth();

  const [email, setEmail] = useState(() => getRememberedEmail());
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => getRememberPreference());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-red-500" size={28} />
        <p className="text-xs text-neutral-400">Checking saved login...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const trimmedEmail = email.trim();

      const response = await api.post("/auth/login", {
        email: trimmedEmail,
        password,
      });

      if (!response.data?.success || !response.data?.token) {
        throw new Error("Invalid login response.");
      }

      loginSuccess(
        response.data.token,
        response.data.user || { email: trimmedEmail },
        rememberMe
      );

      navigate("/dashboard", { replace: true });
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
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-7 sm:p-9 shadow-2xl">
          <div className="mb-8">
            <p className="text-red-500 text-xs font-bold uppercase tracking-[0.25em]">
              Restaurant Management
            </p>

            <h1 className="text-3xl font-bold mt-3">Owner Login</h1>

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

            <label className="flex items-center gap-3 text-sm text-neutral-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 rounded border-neutral-700 bg-neutral-950 accent-red-600 cursor-pointer"
              />
              <span>Remember me (keep me signed in on this device)</span>
            </label>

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
