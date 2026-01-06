import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  // Sahifa tarkibini aniqlaydigan funksiya
  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <Dashboard />;
      case "O'quvchilar":
        return <Students />;
      case "O'qituvchilar":
        return (
          <div className="p-8">
            <h2 className="text-3xl font-black text-slate-800">
              O'qituvchilar sahifasi
            </h2>
            <p className="text-slate-500 mt-2">
              Tez kunda o'qituvchilar bazasi shu yerda bo'ladi...
            </p>
          </div>
        );
      case "Kurslar":
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold">Kurslar bo'limi</h2>
          </div>
        );
      case "To'lovlar":
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold">To'lovlar monitoringi</h2>
          </div>
        );
      case "Sozlamalar":
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold">Tizim sozlamalari</h2>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 ml-64 min-h-screen">{renderContent()}</main>
    </div>
  );
}

export default App;
