"use client";

import Slider from "react-slick";
import { FaStar, FaRegStar, FaClock, FaRegThumbsUp } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Testimoni() {
  const testimonis = [
    {
      name: "Putri Widma Maghfirah",
      rating: 4,
      time: "4 bulan lalu",
      comment:
        "Memilih WT karena harganya cukup affordable dengan fasilitas yg ditawarkan jika dibandingkan dengan puluhan paket dari penyedia travel lainnya. Meski terkadang admin agak lama dalam merespon berbagai kekhawatiran, namun salut dengan pelayanannya.",
    },
    {
      name: "Andi Pratama",
      rating: 5,
      time: "3 bulan lalu",
      comment:
        "Pelayanan umrah sangat memuaskan, staffnya ramah dan profesional. Semua berjalan lancar dari keberangkatan sampai kepulangan.",
    },
    {
      name: "Dewi Lestari",
      rating: 5,
      time: "2 bulan lalu",
      comment:
        "Perjalanan spiritual yang berkesan! Fasilitas sesuai dengan yang dijanjikan, admin juga responsif dan informatif.",
    },
    {
      name: "Budi Santoso",
      rating: 4,
      time: "1 bulan lalu",
      comment:
        "Harga bersaing, pelayanan bagus, dan adminnya membantu banget. Akan rekomendasikan ke teman-teman.",
    },
    {
      name: "Citra Rahma",
      rating: 5,
      time: "1 minggu lalu",
      comment:
        "Website-nya mudah digunakan dan proses pendaftaran sangat cepat. Terima kasih tim!",
    },
    {
      name: "Fahri Nugraha",
      rating: 5,
      time: "2 minggu lalu",
      comment:
        "Konsultasi dan pelayanan cepat tanggap. Semua sesuai ekspektasi, recommended!",
    },
    {
      name: "Gina Putri",
      rating: 5,
      time: "1 bulan lalu",
      comment:
        "Hotel dan transportasinya bagus, sesuai janji. Sangat nyaman selama perjalanan.",
    },
    {
      name: "Hendra Wijaya",
      rating: 4,
      time: "3 bulan lalu",
      comment:
        "Timnya profesional dan sigap membantu. Semua kebutuhan jamaah terpenuhi dengan baik.",
    },
    {
      name: "Indah Sari",
      rating: 5,
      time: "5 bulan lalu",
      comment:
        "Pemandu sabar dan berpengalaman. Terima kasih atas pengalaman umrah yang menyenangkan.",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const groupedTestimonials = [];
  for (let i = 0; i < testimonis.length; i += 3) {
    groupedTestimonials.push(testimonis.slice(i, i + 3));
  }

  return (
    <section
      id="testimoni"
      className="relative min-h-[80%] py-20 flex flex-col  overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('/mecca.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-[#FFD966]/40" />

      <div className="relative z-10 w-full px-6 md:px-16">
        <h2 className="text-center text-5xl font-extrabold mb-10 text-white">
          Testimoni Pelanggan
        </h2>

        <Slider {...settings}>
          {groupedTestimonials.map((group, i) => (
            <div key={i}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {group.map((t, j) => (
                  <div
                    key={j}
                    className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-5 flex flex-col justify-between min-h-[260px]"
                  >
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#0E3B2C] flex items-center justify-center text-white font-semibold mr-3 uppercase">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm">
                          {t.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          3 ulasan • 16 foto
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center text-[#FFD966] mb-2">
                      {Array(5)
                        .fill(0)
                        .map((_, idx) =>
                          idx < t.rating ? (
                            <FaStar key={idx} />
                          ) : (
                            <FaRegStar key={idx} />
                          )
                        )}
                      <span className="flex items-center text-gray-500 text-xs ml-2">
                        <FaClock className="mr-1" /> {t.time}
                      </span>
                    </div>

                    <p className="text-gray-700 text-sm leading-relaxed mb-3">
                      {t.comment.length > 180
                        ? t.comment.slice(0, 180) + "…"
                        : t.comment}
                      <span className="text-blue-600 text-sm cursor-pointer ml-1">
                        Selengkapnya
                      </span>
                    </p>

                    <div className="flex justify-start text-gray-500 text-sm">
                      <FaRegThumbsUp className="mr-1" /> Suka
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
