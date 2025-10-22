"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "admin") {
      router.push("/admin/dashboard");
    }
  }, [router]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "12345") {
      localStorage.setItem("role", "admin");
      router.push("/admin/dashboard");
    } else {
      alert("Username atau password salah!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFFDF6] via-[#F8EFD4] to-[#F5D6A1]">
      <div className="bg-white/90 backdrop-blur-md shadow-lg p-8 rounded-2xl w-full max-w-sm border border-[#0E3B2C]/20">
        <h2 className="text-3xl font-bold text-center text-[#0E3B2C] mb-6">
          Admin Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#0E3B2C]"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#0E3B2C]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full py-3 bg-[#0E3B2C] text-white font-semibold rounded-lg hover:bg-[#146B4E] transition-all"
          >
            Masuk
          </button>
        </form>
        <p className="text-xs text-gray-500 text-center mt-4">
          © {new Date().getFullYear()} Wisata Taqwa. All rights reserved.
        </p>
      </div>
    </div>
  );
}