import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Paket from "./components/Package";
import Testimoni from "./components/Testimoni";
import Kontak from "./components/Contact";

export default function HomePage() {
  return (
    <main className="relative bg-gradient-to-b from-[#FFFDF6] via-[#F8EFD4] to-[#F5D6A1]">
      <Navbar />
      <Hero />
      <Paket />
      <Testimoni />
      <Kontak />
    </main>
  );
}
