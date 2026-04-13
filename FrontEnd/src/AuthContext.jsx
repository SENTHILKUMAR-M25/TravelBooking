import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH CURRENT USER/ADMIN FROM BACKEND (cookie based)
  const fetchAuth = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/me", {
        withCredentials: true,
      });

      // backend should return role
      if (res.data.role === "admin") {
        setAdmin(res.data.data);
        setUser(null);
      } else {
        setUser(res.data.data);
        setAdmin(null);
      }

    } catch (err) {
      setAdmin(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuth();
  }, []);

  // ✅ LOGIN (for both admin/user)
  const login = (data, role) => {
    if (role === "admin") {
      setAdmin(data);
      setUser(null);
    } else {
      setUser(data);
      setAdmin(null);
    }
  };

  // ✅ LOGOUT
  const logout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.log("Logout error:", err.message);
    }

    setAdmin(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);