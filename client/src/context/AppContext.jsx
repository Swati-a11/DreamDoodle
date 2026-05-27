import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [showLogin, setShowLogin] = useState(false);

  const [token, setToken] = useState(
    () => localStorage.getItem("token") || ""
  );

  const [credit, setCredit] = useState(() => {
    const savedCredit = localStorage.getItem("credit");
    return savedCredit ? Number(savedCredit) : 0;
  });

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    if (backendUrl) {
      axios.defaults.baseURL = backendUrl;
    }
  }, [backendUrl]);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
      setCredit(0);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  useEffect(() => {
    if (typeof credit === "number") {
      localStorage.setItem("credit", String(credit));
    }
  }, [credit]);

  useEffect(() => {
    if (token && !user) {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    }
  }, [token, user]);

  useEffect(() => {
    if (!token) return;

    const fetchCreditBalance = async () => {
      try {
        const response = await axios.post("/api/users/credits");
        if (response.data?.success) {
          setCredit(Number(response.data.creditBalance || 0));
          if (!user && response.data.name) {
            setUser({ name: response.data.name, email: "" });
          }
        }
      } catch (error) {
        console.error("Failed to restore credit balance:", error);
      }
    };

    fetchCreditBalance();
  }, [token, user]);

  const logout = () => {
    setToken("");
    setUser(null);
    setCredit(0);
    setShowLogin(false);
  };

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    token,
    setToken,
    credit,
    setCredit,
    backendUrl,
    logout,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;