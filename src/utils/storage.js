const defaultPackages = [
  {
    id: 1,
    title: "Umrah Regular",
    img: "/card.png",
    price: "Rp 15.000.000",
    benefits: [
      { icon: "plane", text: "Tiket pesawat PP ekonomi" },
      { icon: "hotel", text: "Hotel bintang 3 dekat Masjidil Haram" },
      { icon: "utensils", text: "Makan 2x sehari" },
      { icon: "bus", text: "Transportasi lokal di Makkah & Madinah" },
      { icon: "guide", text: "Pendamping perjalanan berpengalaman" },
    ],
  },
  {
    id: 2,
    title: "Umrah Plus",
    img: "/card.png",
    price: "Rp 25.000.000",
    benefits: [
      { icon: "plane", text: "Tiket pesawat PP business class" },
      { icon: "hotel", text: "Hotel bintang 4-5 dekat Masjidil Haram" },
      { icon: "utensils", text: "Makan 3x sehari" },
      { icon: "bus", text: "Transportasi nyaman dengan AC" },
      { icon: "map", text: "City tour Madinah & Makkah" },
      { icon: "guide", text: "Pendamping berpengalaman & guide khusus" },
    ],
  },
  {
    id: 3,
    title: "Haji",
    img: "/card.png",
    price: "Rp 120.000.000",
    benefits: [
      {
        icon: "plane",
        text: "Tiket pesawat PP kelas ekonomi / VIP sesuai paket",
      },
      {
        icon: "hotel",
        text: "Akomodasi hotel bintang 4-5 di Mekkah & Madinah",
      },
      { icon: "utensils", text: "Makan lengkap selama perjalanan" },
      { icon: "bus", text: "Transportasi nyaman & bus AC" },
      {
        icon: "guide",
        text: "Pendamping resmi haji & bimbingan ibadah lengkap",
      },
      { icon: "camping", text: "Tenda di Mina & Arafah sesuai regulasi haji" },
      { icon: "map", text: "City tour dan kegiatan ibadah tambahan" },
    ],
  },
];

let packagesData = [...defaultPackages];

export const PackageAPI = {
  getAll: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...packagesData];
  },

  create: async (packageData) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const newPackage = {
      ...packageData,
      id: Date.now(),
    };
    packagesData.push(newPackage);
    return newPackage;
  },

  update: async (id, packageData) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const index = packagesData.findIndex((p) => p.id === id);
    if (index !== -1) {
      packagesData[index] = { ...packageData, id };
    }
    return { ...packageData, id };
  },

  delete: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    packagesData = packagesData.filter((p) => p.id !== id);
    return { success: true, id };
  },
};