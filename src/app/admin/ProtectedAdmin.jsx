"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedAdmin({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authChecked, setAuthChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setAuthChecked(true);
      setIsAdmin(true);
      return;
    }

    const role = localStorage.getItem("role");
    if (role === "admin") {
      setIsAdmin(true);
    } else {
      router.replace("/admin/login");
    }
    setAuthChecked(true);
  }, [router, isLoginPage]);

  if (!authChecked) return null;
  if (!isAdmin) return null;

  return <>{children}</>;
}