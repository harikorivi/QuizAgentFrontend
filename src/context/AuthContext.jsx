import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("quizToken"));
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);

  // Token and user change triggers
  useEffect(() => {
    setIsAuthenticated(!!token);
    if (token) {
      localStorage.setItem("quizToken", token);
    } else {
      localStorage.removeItem("quizToken");
    }
  }, [token]);

  // Login and logout flows
  const login = (userObj, jwt) => {
    setUser(userObj);
    setToken(jwt);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem("quizToken");
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for easy consumption
export function useAuth() {
  return useContext(AuthContext);
}
