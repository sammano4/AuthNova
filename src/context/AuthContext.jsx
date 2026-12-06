import { useState } from "react";
import AuthContext from "./AuthContextValue";

const getStoredUser = () => {
  try {
    const localUser = localStorage.getItem("authnova_user");

    if (localUser) {
      return JSON.parse(localUser);
    }

    const sessionUser = sessionStorage.getItem("authnova_user");

    if (sessionUser) {
      return JSON.parse(sessionUser);
    }

    return null;
  } catch {
    localStorage.removeItem("authnova_user");
    sessionStorage.removeItem("authnova_user");

    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = (userData, rememberMe = false) => {
    setUser(userData);

    sessionStorage.removeItem("authnova_user");
    localStorage.removeItem("authnova_user");

    if (rememberMe) {
      localStorage.setItem(
        "authnova_user",
        JSON.stringify(userData),
      );
    } else {
      sessionStorage.setItem(
        "authnova_user",
        JSON.stringify(userData),
      );
    }
  };

  const logout = () => {
    setUser(null);

    localStorage.removeItem("authnova_user");
    sessionStorage.removeItem("authnova_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};