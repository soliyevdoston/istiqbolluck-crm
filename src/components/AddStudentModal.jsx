import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Phone, BookOpen, UserCheck } from "lucide-react";

const AddStudentModal = ({ isOpen, onClose, onAdd }) => {
  // Har bir input uchun state yaratamiz
  const [formData, setFormData] = useState({
    name: "",
    class: "9-A",
    phone: "",
    parent: "",
    balance: "To'langan",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone)
      return alert("Iltimos, barcha maydonlarni to'ldiring!");

    // Yangi o'quvchi obyektini yaratish
    const newStudent = {
      id: Date.now(), // Takrorlanmas ID
      ...formData,
    };

    onAdd(newStudent); // Asosiy sahifaga yuborish
    setFormData({
      name: "",
      class: "9-A",
      phone: "",
      parent: "",
      balance: "To'langan",
    }); // Formani tozalash
    onClose(); // Modalni yopish
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden"
        >
          <div className="p-8 bg-primary text-white flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold">Yangi o'quvchi</h3>
              <p className="text-blue-100 text-sm italic">
                Istiqbol Luck CRM tizimi
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition"
            >
              <X size={24} />
            </button>
          </div>

          <form className="p-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <User size={16} /> O'quvchining F.I.SH
              </label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Masalan: Aliyev Vali"
                className="w-full px-5 py-3 rounded-2xl border border-slate-200 focus:border-primary outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <BookOpen size={16} /> Sinfi
                </label>
                <select
                  value={formData.class}
                  onChange={(e) =>
                    setFormData({ ...formData, class: e.target.value })
                  }
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 outline-none bg-white"
                >
                  <option>9-A</option>
                  <option>10-B</option>
                  <option>11-C</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Phone size={16} /> Telefon
                </label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+998"
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <UserCheck size={16} /> Ota-onasining ismi
              </label>
              <input
                type="text"
                value={formData.parent}
                onChange={(e) =>
                  setFormData({ ...formData, parent: e.target.value })
                }
                placeholder="F.I.SH"
                className="w-full px-5 py-3 rounded-2xl border border-slate-200 outline-none transition-all"
              />
            </div>

            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="flex-[2] py-4 rounded-2xl font-bold bg-primary shadow-lg shadow-blue-200 hover:bg-blue-700 transition"
              >
                Bazaga qo'shish
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddStudentModal;
