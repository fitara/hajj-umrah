"use client";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-[#0E3B2C]">Dashboard Admin</h1>
      <div className="flex items-center gap-4">
        <span className="font-medium text-gray-700">Admin</span>
        <img
          src="https://ui-avatars.com/api/?name=Admin+WT&background=0E3B2C&color=fff&bold=true"
          alt="Admin"
          className="w-10 h-10 rounded-full border border-[#0E3B2C]"
        />
      </div>
    </header>
  );
}
