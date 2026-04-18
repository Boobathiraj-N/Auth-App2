import { createContext, useContext, useState, useEffect } from "react";
import * as api from "../services/authApi";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setLoading] = useState(false);

  const login = async ({ email, password }) => {
    const res = await api.loginUser(email);
    const found = res.data[0];

    if (!found || found.password !== password) {
      toast.error("Invalid credentials");
      return false;
    }

    localStorage.setItem("userId", found.id);
    setUser(found);
    return true;
  };

  const register = async (data) => {
    const check = await api.checkUsername(data.username);
    if (check.data.length) {
      toast.error("Username exists");
      return false;
    }

    const res = await api.registerUser({
      ...data,
      avatar: "https://i.pravatar.cc/150",
      createdAt: new Date()
    });

    toast.success("Registered");
    return true;
  };

  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  const fetchCurrentUser = async () => {
    const id = localStorage.getItem("userId");
    if (!id) return;

    const res = await api.getUserById(id);
    setUser(res.data);
  };

  const isAuthenticated = () => !!user;

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);