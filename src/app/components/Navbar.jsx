"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("hero");

  const tabs = [
    { id: "hero", label: "Beranda" },
    { id: "paket", label: "Paket" },
    { id: "testimoni", label: "Testimoni" },
    { id: "kontak", label: "Kontak" },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveTab(id);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center">
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex justify-between items-center w-full mx-auto px-8 py-2
          backdrop-blur-sm
          bg-[rgba(255,255,255,0.25)]
          border border-[rgba(200,169,81,0.35)]
          shadow-[0_4px_25px_rgba(0,0,0,0.15),inset_0_0_15px_rgba(200,169,81,0.15)]
          relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(200,169,81,0.1)] to-transparent pointer-events-none" />

        {/* 🕌 Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[rgba(200,169,81,0.25)] border border-[rgba(200,169,81,0.35)] rounded-lg backdrop-blur-sm" />
          <span className="text-[#1E392A] font-semibold tracking-widest text-lg">
            LOGO
          </span>
        </div>

        {/* 🔗 Navigasi */}
        <div className="flex justify-center items-center gap-4">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              whileHover={{ scale: 1.1 }} // ✨ Zoom efek saat hover
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="relative flex items-center justify-center text-sm font-medium"
            >
              <AnimatePresence>
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="activeBubble"
                    className="absolute inset-0
                      bg-[rgba(14,59,44,0.45)]
                      backdrop-blur-lg
                      rounded-full
                      -z-10
                      border border-[rgba(14,59,44,0.7)]
                      shadow-[inset_0_0_12px_rgba(0,0,0,0.3),0_0_8px_rgba(14,59,44,0.6)]
                      scale-110"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  />
                )}
              </AnimatePresence>

              <motion.span
                className={`px-5 text-lg font-semibold tracking-[0.2em] transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-clip-text bg-gradient-to-r from-[#C8E0C0] to-[#EAD9A0] drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]"
                    : "text-[#1E392A]" 
                }`}
              >
                {tab.label}
              </motion.span>
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-5 py-2 rounded-full 
            bg-gradient-to-r from-[#C8A951] to-[#B5943F] 
            text-[#1E392A] font-semibold tracking-wider
            shadow-[0_0_10px_rgba(200,169,81,0.4)]
            hover:shadow-[0_0_15px_rgba(200,169,81,0.6)]
            transition-all duration-300"
        >
          Pesan Sekarang
        </motion.button>
      </motion.div>
    </div>
  );
}