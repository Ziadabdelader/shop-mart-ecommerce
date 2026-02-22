"use client";

import { createContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../services/api";
import toast from "react-hot-toast";

export const AuthContext = createContext<any>(null);

export default function AuthProvider({ children }: any) {
  const [userToken, setUserToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      setUserToken(token);
    }
  }, []);

  async function login(values: any) {
    try {
      const { data } = await api.post("auth/signin", values);

      localStorage.setItem("userToken", data.token);
      setUserToken(data.token);

      toast.success("Login successful");
      router.push("/");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  }

  function logout() {
    localStorage.removeItem("userToken");
    setUserToken(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider value={{ userToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}