import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Users,
  UserCheck,
  AlertCircle,
} from "lucide-react";
import SpotlightCard from "../components/bits/SpotlightCard";
import AddStudentModal from "../components/AddStudentModal";

const Students = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // O'quvchilar ro'yxati state ichida
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Azizov Temur",
      class: "9-A",
      parent: "Azizov M.",
      phone: "+998 90 123 45 67",
      balance: "To'langan",
    },
    {
      id: 2,
      name: "Karimova Zilola",
      class: "10-B",
      parent: "Omonova D.",
      phone: "+998 93 456 78 90",
      balance: "Qarzdor",
    },
  ]);

  // Yangi o'quvchi qo'shish funksiyasi
  const handleAddStudent = (newStudent) => {
    setStudents([newStudent, ...students]); // Ro'yxatning tepasiga qo'shadi
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">
            O'quvchilar Bazasi
          </h2>
          <p className="text-slate-500 font-medium italic">
            Istiqbol Luck • Jami {students.length} nafar
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsModalOpen(true)}
          className="bg-primary  px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-blue-200 font-bold"
        >
          <Plus size={20} /> O'quvchi qo'shish
        </motion.button>
      </div>

      {/* Mini Stat Kartalari */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatSmall
          title="Jami o'quvchi"
          val={students.length}
          icon={<Users />}
          color="blue"
        />
        <StatSmall
          title="To'laganlar"
          val={students.filter((s) => s.balance === "To'langan").length}
          icon={<UserCheck />}
          color="emerald"
        />
        <StatSmall
          title="Qarzdorlar"
          val={students.filter((s) => s.balance === "Qarzdor").length}
          icon={<AlertCircle />}
          color="rose"
        />
      </div>

      <SpotlightCard className="!p-0 overflow-hidden">
        <div className="p-4 border-b flex gap-4 bg-slate-50/50">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-2.5 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Ism bo'yicha qidirish..."
              className="pl-10 pr-4 py-2 w-full bg-white border border-slate-100 rounded-xl outline-none shadow-sm"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-500 shadow-sm hover:bg-slate-50">
            <Filter size={20} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
              <tr>
                <th className="px-6 py-4">F.I.SH / Ota-onasi</th>
                <th className="px-6 py-4">Sinf</th>
                <th className="px-6 py-4">Telefon</th>
                <th className="px-6 py-4">Holat</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => (
                <motion.tr
                  layout
                  key={s.id}
                  className="hover:bg-blue-50/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-700">{s.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium uppercase">
                      {s.parent}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-500">
                    {s.class}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">
                    {s.phone}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        s.balance ===
                        "To'langan' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600"
                      }`}
                    >
                      {s.balance}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <MoreVertical
                      className="text-slate-300 cursor-pointer hover:text-slate-600 transition"
                      size={18}
                    />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </SpotlightCard>

      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddStudent}
      />
    </div>
  );
};

// Yordamchi kichik komponent
const StatSmall = ({ title, val, icon, color }) => (
  <SpotlightCard className={`!p-4 border-l-4 border-${color}-500`}>
    <div className="flex items-center gap-3">
      <div className={`p-2 bg-${color}-50 text-${color}-600 rounded-lg`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
          {title}
        </p>
        <p className="text-lg font-black text-slate-700">{val} nafar</p>
      </div>
    </div>
  </SpotlightCard>
);

export default Students;
