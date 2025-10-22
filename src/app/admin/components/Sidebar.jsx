"use client";
import Link from "next/link";
import {
  FaHome,
  FaUserFriends,
  FaChartLine,
  FaSignOutAlt,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  const handleGoHome = () => {
    router.push("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    router.push("/admin/login");
  };

  return (
    <aside className="w-64 bg-[#0E3B2C] text-white flex flex-col">
      <div className="flex flex-col items-center justify-center border-b border-[#F8EFD4] py-3">
        <div className="flex items-center gap-3" onClick={handleGoHome}>
          <div className="w-12 h-12 rounded-lg border-2 border-[#F8EFD4] bg-[#F8EFD4] flex items-center justify-center shadow-md">
            <span className="text-[#0E3B2C] font-semibold text-xs">LOGO</span>
          </div>
          <h2 className="text-xl font-bold text-[#FFD966]">Wisata Taqwa</h2>
        </div>
      </div>

      <nav className="flex-1 space-y-3 px-5 py-8">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-3 hover:text-[#FFD966]"
        >
          <FaHome /> Dashboard
        </Link>

        <Link
          href="/admin/package"
          className="flex items-center gap-3 hover:text-[#FFD966]"
        >
          <FaChartLine /> Kelola Paket
        </Link>

        <Link
          href="/admin/pelanggan"
          className="flex items-center gap-3 hover:text-[#FFD966]"
        >
          <FaUserFriends /> Data Pelanggan
        </Link>

        <Link
          href="/admin/laporan"
          className="flex items-center gap-3 hover:text-[#FFD966]"
        >
          <FaChartLine /> Laporan
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-400 hover:text-red-300 mt-8"
        >
          <FaSignOutAlt /> Keluar
        </button>
      </nav>
    </aside>
  );
}