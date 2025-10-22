export default function StatsCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 flex items-center justify-between hover:shadow-xl transition-all duration-300">
      <div>
        <h4 className="text-sm text-gray-500">{title}</h4>
        <p className="text-2xl font-bold text-[#0E3B2C] mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-full text-white ${color}`}>
        <Icon size={24} />
      </div>
    </div>
  );
}