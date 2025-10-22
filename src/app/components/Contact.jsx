"use client";

import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E3B2C] text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-3 text-[#FFD966]">
            Wisata Taqwa
          </h3>
          <p className="text-sm text-gray-200">
            Menyediakan layanan perjalanan umrah dan haji dengan pengalaman
            spiritual yang berkesan dan fasilitas terbaik.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-3 text-[#FFD966]">
            Kontak Kami
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#FFD966]" />
              <span>Jl. Haji Nawi No. 45, Jakarta Selatan</span>
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#FFD966]" />
              <a href="tel:+6281234567890" className="hover:underline">
                +62 812-3456-7890
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaWhatsapp className="text-[#25D366]" />
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Chat via WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-[#FFD966]" />
              <a href="mailto:info@wisatataqwa.id" className="hover:underline">
                info@wisatataqwa.id
              </a>
            </li>
          </ul>
        </div>

        {/* 🔗 Navigasi */}
        <div>
          <h4 className="text-xl font-semibold mb-3 text-[#FFD966]">
            Navigasi Cepat
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#beranda" className="hover:text-[#FFD966]">
                Beranda
              </a>
            </li>
            <li>
              <a href="#paket" className="hover:text-[#FFD966]">
                Paket Umrah
              </a>
            </li>
            <li>
              <a href="#testimoni" className="hover:text-[#FFD966]">
                Testimoni
              </a>
            </li>
            <li>
              <a href="#kontak" className="hover:text-[#FFD966]">
                Kontak
              </a>
            </li>
          </ul>
        </div>

        {/* 🌐 Sosial Media */}
        <div>
          <h4 className="text-xl font-semibold mb-3 text-[#FFD966]">
            Ikuti Kami
          </h4>
          <div className="flex items-center gap-4 text-2xl">
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFD966]"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFD966]"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFD966]"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-600 mt-10 pt-6 text-center text-sm text-gray-400">
        © {year}{" "}
        <span className="text-[#FFD966] font-medium">Wisata Taqwa</span>. Semua
        hak cipta dilindungi.
      </div>
    </footer>
  );
}