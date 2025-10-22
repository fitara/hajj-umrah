"use client";
import {
  FaPlane,
  FaHotel,
  FaUtensils,
  FaBus,
  FaUserTie,
  FaMapMarkedAlt,
  FaCampground,
} from "react-icons/fa";
import { PackageAPI } from "@/utils/storage";
import { useState, useEffect } from "react";

const iconMap = {
  plane: FaPlane,
  hotel: FaHotel,
  utensils: FaUtensils,
  bus: FaBus,
  guide: FaUserTie,
  map: FaMapMarkedAlt,
  camping: FaCampground,
};

// Format harga menjadi juta-an
function formatToJuta(price) {
  const number = Number(price.replace(/[^0-9]/g, ""));
  if (!number) return price;
  return `${number / 1000000} juta-an`;
}

export default function Paket() {
  const [paketList, setPaketList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await PackageAPI.getAll();
        setPaketList(data);
      } catch (error) {
        console.error("Gagal fetch paket:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-4">Loading paket...</div>;

  return (
    <section id="paket" className="min-h-screen py-20">
      <h2 className="text-center text-5xl font-extrabold mb-10 text-[#1E392A]">
        Paket Haji & Umrah
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 py-4 md:px-16">
        {paketList.map((paket, i) => (
          <div
            key={i}
            className="rounded-3xl overflow-hidden transform hover:scale-105 transition-transform duration-300 shadow-xl flex flex-col"
          >
            <div className="relative w-full h-72">
              <img
                src={paket.img}
                alt={paket.title}
                className="w-full h-full object-cover bg-white"
              />
            </div>

            <div
              className="p-6 text-center flex flex-col justify-between flex-1 bg-white"
              style={{
                backgroundImage: "url('/patern.png')",
                backgroundRepeat: "repeat",
                backgroundSize: "24em 24em",
                backgroundPosition: "top left",
              }}
            >
              <div>
                <div className="bg-[#0E3B2C] rounded-lg py-2 mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">
                    {paket.title}
                  </h3>
                  <p className="text-2xl font-semibold text-[#BFA14B] mb-0">
                    Mulai dari {formatToJuta(paket.price)}
                  </p>
                </div>

                <ul className="text-left text-gray-700 mb-6 list-inside space-y-3">
                  {paket.benefits.map((benefit, idx) => {
                    const Icon = iconMap[benefit.icon];
                    return (
                      <li
                        key={idx}
                        className="flex items-center gap-3 hover:text-[#146B4E] transition-colors"
                      >
                        <span className="flex items-center justify-center w-8 h-8 text-[#0E3B2C]">
                          <Icon size={26} />
                        </span>
                        <span className="text-lg">{benefit.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button className="bg-gradient-to-r from-[#BFA14B] to-[#FFD966] text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all duration-300">
                Daftar Sekarang
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}