"use client";

import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({ children }: any) {
  const { userToken } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!userToken) router.push("/login");
  }, [userToken]);

  if (!userToken) return null;

  return children;
}