export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center
                 relative overflow-hidden px-6 md:px-16 lg:px-12 py-12"
    >

      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 items-center">
        <div className="flex flex-col justify-center items-start md:items-center text-center md:text-left order-1 md:col-span-1">
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 
                       text-[#1E392A] drop-shadow-[0_0_10px_rgba(200,169,81,0.35)] 
                       leading-tight tracking-tight"
          >
            Hajj & Umrah
          </h1>

          <p className="sm:text-sm md:text-lg text-[#2E2E2E] leading-relaxed italic mb-6">
            "Dan serulah manusia untuk mengerjakan haji, niscaya mereka akan
            datang kepadamu dengan berjalan kaki dan mengendarai unta yang
            kurus, mereka datang dari segenap penjuru yang jauh." <br />
            <span className="not-italic font-semibold text-[#0E3B2C]">
              — QS. Al-Hajj: 27
            </span>
          </p>

          <div className="w-full md:w-[100%] h-[2px] bg-gradient-to-r from-[#0E3B2C] to-[#146B4E] rounded-full shadow-[0_0_6px_rgba(20,107,78,0.4)] mb-8"></div>

          <button
            className="bg-gradient-to-r from-[#0E3B2C] to-[#146B4E] text-white px-8 py-3 
                       rounded-full font-semibold tracking-wide text-sm md:text-base
                       shadow-[0_4px_12px_rgba(20,107,78,0.4)] 
                       hover:shadow-[0_6px_20px_rgba(20,107,78,0.55)]
                       hover:from-[#146B4E] hover:to-[#1F7D58]
                       transition-all duration-300"
          >
            Daftar Sekarang
          </button>
        </div>

        <div className="flex justify-center items-center relative order-2 md:col-span-2 md:scale-110 lg:scale-125">
          <img
            src="/main-img.png"
            alt="Ka'bah Hajj Umrah"
            className="w-[100%] sm:w-[90%] md:w-[90%] lg:w-[80%]
                       drop-shadow-[0_25px_50px_rgba(0,0,0,0.35)] 
                       rounded-2xl pointer-events-none select-none"
          />
        </div>

        <div className="flex flex-col justify-center items-center relative order-3 md:col-span-1 text-center">
          <img
            src="/caligraphy.png"
            alt="Tulisan Arab Hajj & Umrah"
            className="w-[100%] sm:w-[75%] md:w-[90%] lg:w-[100%]
                       opacity-90 drop-shadow-[0_8px_25px_rgba(0,0,0,0.3)] 
                       pointer-events-none select-none mb-4"
          />

          <h2 className="text-xl sm:text-5xl font-extrabold text-[#0E3B2C] tracking-wide mb-8 drop-shadow-[0_0_4px_rgba(0,0,0,0.2)]">
            Umrah Travel
          </h2>

          <div className="w-full md:w-[100%] h-[2px] bg-gradient-to-r from-[#C8A951] to-[#B5943F] rounded-full shadow-[0_0_6px_rgba(191,161,75,0.4)] mb-8"></div>

          <div className="flex justify-center items-center gap-1">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="#0E3B2C"
                  className="w-8 h-8 drop-shadow-[0_0_4px_rgba(14,59,44,0.5)]"
                >
                  <path d="M12 .587l3.668 7.431L24 9.748l-6 5.849L19.335 24 12 19.897 4.665 24 6 15.597 0 9.748l8.332-1.73z" />
                </svg>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}