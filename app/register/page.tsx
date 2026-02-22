"use client";

import { useState } from "react";
import api from "../services/api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rePassword: "",
    phone: "",
  });

  async function handleRegister() {
    try {
      await api.post("auth/signup", form);
      toast.success("Account created successfully");
      router.push("/login");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Register failed");
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-96 shadow p-6 rounded">
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        <input
          placeholder="Name"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, rePassword: e.target.value })}
        />

        <input
          placeholder="Phone"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <button
          onClick={handleRegister}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}