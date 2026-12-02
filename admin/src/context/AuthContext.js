import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../services/api";
import {
  clearToken,
  getToken,
  setRememberedEmail,
  setToken,
} from "../utils/authStorage";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken());
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(() => Boolean(getToken()));

  const logout = useCallback(() => {
    clearToken();
    setTokenState("");
    setUser(null);
    setCheckingAuth(false);
  }, []);

  const loginSuccess = useCallback((newToken, userData, remember = true) => {
    setToken(newToken, remember);
    setRememberedEmail(userData?.email || "", remember);
    setTokenState(newToken);
    setUser(userData || null);
    setCheckingAuth(false);
  }, []);

  useEffect(() => {
    let active = true;

    async function verifySavedSession() {
      const savedToken = getToken();

      if (!savedToken) {
        if (active) setCheckingAuth(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");

        if (!active) return;

        if (response.data?.success && response.data?.user) {
          setTokenState(savedToken);
          setUser(response.data.user);
        } else {
          clearToken();
          setTokenState("");
          setUser(null);
        }
      } catch (err) {
        if (!active) return;

        if (err?.response?.status === 401 || err?.response?.status === 403) {
          clearToken();
          setTokenState("");
          setUser(null);
        }
      } finally {
        if (active) setCheckingAuth(false);
      }
    }

    verifySavedSession();

    function handleExpired() {
      if (active) {
        logout();
      }
    }

    window.addEventListener("auth:expired", handleExpired);

    return () => {
      active = false;
      window.removeEventListener("auth:expired", handleExpired);
    };
  }, [logout]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        checkingAuth,
        isAuthenticated: Boolean(token),
        loginSuccess,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

export { AuthProvider, useAuth };
