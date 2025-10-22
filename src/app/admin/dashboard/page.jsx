"use client";
import { FaUser, FaPlane, FaMoneyBillWave, FaStar } from "react-icons/fa";
import StatsCard from "../components/StatsCard";

export default function AdminDashboardPage() {
  const stats = [
    {
      title: "Total Jamaah",
      value: "1,245",
      icon: FaUser,
      color: "bg-[#0E3B2C]",
    },
    {
      title: "Paket Umrah Aktif",
      value: "12",
      icon: FaPlane,
      color: "bg-[#146B4E]",
    },
    {
      title: "Pendapatan Bulan Ini",
      value: "Rp 320 Juta",
      icon: FaMoneyBillWave,
      color: "bg-[#FFD966]",
    },
    {
      title: "Rating Rata-rata",
      value: "4.8 / 5",
      icon: FaStar,
      color: "bg-[#B5943F]",
    },
  ];

  const recentBookings = [
    {
      name: "Putri Widma",
      paket: "Umrah Reguler",
      status: "Lunas",
      tanggal: "18 Okt 2025",
    },
    {
      name: "Andi Pratama",
      paket: "Umrah Plus Turki",
      status: "Proses",
      tanggal: "19 Okt 2025",
    },
    {
      name: "Dewi Lestari",
      paket: "Haji Furoda",
      status: "Pending",
      tanggal: "20 Okt 2025",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatsCard key={i} {...s} />
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4 text-[#0E3B2C]">
          Pemesanan Terbaru
        </h3>
        <table className="w-full text-sm text-left">
          <thead className="border-b text-gray-500">
            <tr>
              <th className="py-2">Nama</th>
              <th className="py-2">Paket</th>
              <th className="py-2">Status</th>
              <th className="py-2">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.map((b, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="py-2">{b.name}</td>
                <td className="py-2">{b.paket}</td>
                <td className="py-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      b.status === "Lunas"
                        ? "bg-green-100 text-green-700"
                        : b.status === "Proses"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="py-2">{b.tanggal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4 text-[#0E3B2C]">
          Grafik Pemesanan
        </h3>
        <div className="h-64 flex items-center justify-center text-gray-400">
          (📊 Grafik pemesanan bulan ini akan ditampilkan di sini)
        </div>
      </div>
    </div>
  );
}