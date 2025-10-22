"use client";
import { useState, useEffect } from "react";
import {
  FaPlane,
  FaHotel,
  FaUtensils,
  FaBus,
  FaUserTie,
  FaMapMarkedAlt,
  FaCampground,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSave,
  FaTimes,
  FaArrowLeft,
} from "react-icons/fa";
import { MdArrowDropUp, MdArrowDropDown } from "react-icons/md";
import { PackageAPI } from "@/utils/storage";

const iconMap = {
  plane: { component: FaPlane, label: "Pesawat" },
  hotel: { component: FaHotel, label: "Hotel" },
  utensils: { component: FaUtensils, label: "Makanan" },
  bus: { component: FaBus, label: "Transportasi" },
  guide: { component: FaUserTie, label: "Guide" },
  map: { component: FaMapMarkedAlt, label: "City Tour" },
  camping: { component: FaCampground, label: "Tenda" },
};

function formatToJuta(price) {
  const number = Number(price.replace(/[^0-9]/g, ""));
  if (!number) return price;
  return `${number / 1000000} juta-an`;
}

function IconDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-36">
      <button
        type="button"
        className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 flex justify-between items-center focus:outline-none focus:border-[#0E3B2C] bg-white"
        onClick={() => setOpen(!open)}
      >
        {iconMap[value]?.label}
        {open ? <MdArrowDropUp /> : <MdArrowDropDown />}
      </button>
      {open && (
        <div className="absolute z-10 w-full bg-white border-2 border-gray-300 rounded-lg max-h-40 overflow-y-auto shadow-md">
          {Object.entries(iconMap).map(([key, { label }]) => (
            <div
              key={key}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
              onClick={() => {
                onChange(key);
                setOpen(false);
              }}
            >
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HajiUmrahAdmin() {
  const [paketList, setPaketList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await PackageAPI.getAll();
      setPaketList(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const [editingIndex, setEditingIndex] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [view, setView] = useState("admin");

  const handleAdd = () => {
    setEditingIndex(null);
    setEditForm({
      title: "",
      img: "",
      price: "",
      benefits: [{ icon: "plane", text: "" }],
    });
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditForm(JSON.parse(JSON.stringify(paketList[index])));
  };

  const handleSave = async () => {
    if (!editForm.title.trim()) {
      alert("Nama paket tidak boleh kosong!");
      return;
    }

    if (editingIndex === null) {
      await PackageAPI.create(editForm);
    } else {
      await PackageAPI.update(editForm.id, editForm);
    }

    const data = await PackageAPI.getAll();
    setPaketList(data);
    setEditForm(null);
    setEditingIndex(null);
  };

  const handleDelete = async (index) => {
    if (confirm("Yakin ingin menghapus paket ini?")) {
      const packageId = paketList[index].id;
      await PackageAPI.delete(packageId);
      const data = await PackageAPI.getAll();
      setPaketList(data);
    }
  };

  const handleCancel = () => {
    setEditForm(null);
    setEditingIndex(null);
  };

  const addBenefit = () => {
    setEditForm({
      ...editForm,
      benefits: [...editForm.benefits, { icon: "plane", text: "" }],
    });
  };

  const removeBenefit = (index) => {
    setEditForm({
      ...editForm,
      benefits: editForm.benefits.filter((_, i) => i !== index),
    });
  };

  const updateBenefit = (index, field, value) => {
    const updated = [...editForm.benefits];
    updated[index][field] = value;
    setEditForm({ ...editForm, benefits: updated });
  };

  const PreviewSection = () => (
    <section className="min-h-screen py-10 bg-gray-50">
      <h2 className="text-center text-5xl font-extrabold mb-10 text-[#1E392A]">
        Paket Haji & Umrah
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 py-3 md:px-16">
        {paketList.map((paket, i) => {
          return (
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
                      const Icon = iconMap[benefit.icon]?.component || FaPlane;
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
          );
        })}
      </div>
    </section>
  );

  if (view === "preview") {
    return (
      <div>
        <div className="p-4 flex justify-between items-center">
          <h1 className="text-[#0E3B2C] text-2xl font-bold">Preview Paket</h1>
          <button
            onClick={() => setView("admin")}
            className="text-[#0E3B2C] p-2 rounded-md font-semibold flex items-center gap-2 hover:text-emerald-600 transition-colors"
          >
            <FaArrowLeft size={18} />
            <span>Kembali</span>
          </button>
        </div>
        <PreviewSection />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#0E3B2C]">
            Kelola Paket Haji & Umrah
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => setView("preview")}
              className="bg-[#146B4E] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#0E3B2C] transition-colors"
            >
              Preview Tampilan
            </button>
            <button
              onClick={handleAdd}
              className="bg-[#0E3B2C] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#146B4E] transition-colors flex items-center gap-2"
            >
              <FaPlus /> Tambah Paket
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-emerald-100 text-[#0E3B2C]">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">
                  Nama Paket
                </th>
                <th className="px-6 py-3 text-left font-semibold">Harga</th>
                <th className="px-6 py-3 text-left font-semibold">
                  Jumlah Benefit
                </th>
                <th className="px-6 py-3 text-center font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {paketList.map((paket, index) => (
                <tr
                  key={index}
                  className="border-b border-emerald-100 hover:bg-emerald-50 transition-colors"
                >
                  <td className="px-6 py-3 font-medium text-[#0E3B2C]">
                    {paket.title}
                  </td>
                  <td className="px-6 py-3 text-gray-700">{paket.price}</td>
                  <td className="px-6 py-3 text-gray-700">
                    {paket.benefits.length} item
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(index)}
                        className="bg-green-400 text-[#0E3B2C] px-3 py-2 rounded-lg hover:bg-green-500 transition-colors flex items-center gap-2"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-400 text-[#7A1C1C] px-3 py-2 rounded-lg hover:bg-red-500 transition-colors flex items-center gap-2"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Form */}
        {editForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="bg-[#0E3B2C] text-white p-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold">
                  {editingIndex === null ? "Tambah Paket" : "Edit Paket"}
                </h2>
                <button
                  onClick={handleCancel}
                  className="text-white hover:text-gray-300"
                >
                  <FaTimes size={24} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#0E3B2C] mb-2">
                    Nama Paket
                  </label>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm({ ...editForm, title: e.target.value })
                    }
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-[#0E3B2C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0E3B2C] mb-2">
                    Harga
                  </label>
                  <input
                    type="text"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-[#0E3B2C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0E3B2C] mb-2">
                    URL Gambar
                  </label>
                  <input
                    type="text"
                    value={editForm.img}
                    onChange={(e) =>
                      setEditForm({ ...editForm, img: e.target.value })
                    }
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-[#0E3B2C] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-semibold text-[#0E3B2C]">
                      Benefit Paket
                    </label>
                    <button
                      onClick={addBenefit}
                      className="bg-[#146B4E] text-white px-3 py-1 rounded-lg text-sm hover:bg-[#0E3B2C] flex items-center gap-1"
                    >
                      <FaPlus size={12} /> Tambah Benefit
                    </button>
                  </div>

                  <div className="space-y-3">
                    {editForm.benefits.map((benefit, idx) => (
                      <div
                        key={idx}
                        className="flex gap-2 items-center bg-gray-50 rounded-lg p-2"
                      >
                        <IconDropdown
                          value={benefit.icon}
                          onChange={(newIcon) =>
                            updateBenefit(idx, "icon", newIcon)
                          }
                        />
                        <input
                          type="text"
                          value={benefit.text}
                          onChange={(e) =>
                            updateBenefit(idx, "text", e.target.value)
                          }
                          className="flex-1 border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-[#0E3B2C] focus:outline-none"
                          placeholder="Deskripsi benefit"
                        />
                        <button
                          onClick={() => removeBenefit(idx)}
                          className="bg-red-500 text-white px-3 py-3 rounded-lg hover:bg-red-600 flex items-center justify-center"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleCancel}
                    className="flex-1 bg-red-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-[#0E3B2C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#146B4E] transition-colors flex items-center justify-center gap-2"
                  >
                    <FaSave /> Simpan Perubahan
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}