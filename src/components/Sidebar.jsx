import React from "react";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  BookOpen,
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";
import { motion } from "framer-motion";
import ShinyText from "./bits/ShinyText";

const Sidebar = ({ activeTab, setActiveTab }) => {
  // Sahifa nomlarini o'zgaruvchiga olamiz, xato qilmaslik uchun
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { icon: <Users size={20} />, label: "O'quvchilar" },
    { icon: <UserCheck size={20} />, label: "O'qituvchilar" },
    { icon: <BookOpen size={20} />, label: "Kurslar" },
    { icon: <CreditCard size={20} />, label: "To'lovlar" },
    { icon: <Settings size={20} />, label: "Sozlamalar" },
  ];

  return (
    <div className="h-screen w-64 bg-white border-r border-slate-100 flex flex-col p-6 fixed z-10 shadow-sm">
      <div className="mb-10">
        <ShinyText text="ISTIQBOL LUCK" />
        <div className="h-1 w-12 bg-primary rounded-full mt-1"></div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <motion.div
            key={item.label}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(item.label)}
            className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
              activeTab === item.label
                ? "bg-primary  shadow-lg shadow-blue-200"
                : "text-slate-500 hover:bg-slate-50 font-medium"
            }`}
          >
            {item.icon}
            <span className="font-semibold">{item.label}</span>
          </motion.div>
        ))}
      </nav>

      <div className="border-t pt-4">
        <div className="flex items-center space-x-3 p-3 text-rose-500 cursor-pointer hover:bg-rose-50 rounded-xl transition-all font-bold">
          <LogOut size={20} />
          <span>Chiqish</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
