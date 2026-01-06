import React from "react";
import {
  Users as UsersIcon,
  UserPlus,
  TrendingUp,
  DollarSign,
  Calendar,
  ArrowUpRight,
  GraduationCap,
  Clock,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import SpotlightCard from "../components/bits/SpotlightCard";

const data = [
  { name: "Yan", talabalar: 400 },
  { name: "Feb", talabalar: 520 },
  { name: "Mar", talabalar: 480 },
  { name: "Apr", talabalar: 610 },
  { name: "May", talabalar: 750 },
  { name: "Iyun", talabalar: 890 },
];

// Kichik statistika komponenti
const StatItem = ({ title, value, icon: Icon, trend, colorClass }) => (
  <SpotlightCard>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </p>
        <h3 className="text-2xl font-black text-slate-800 mt-1">{value}</h3>
        <div className="flex items-center mt-2">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              trend.startsWith("+")
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {trend}
          </span>
        </div>
      </div>
      <div className={`p-2.5 rounded-xl ${colorClass}`}>
        <Icon size={20} />
      </div>
    </div>
  </SpotlightCard>
);

const Dashboard = () => {
  return (
    <div className="p-6 space-y-8">
      {/* 1. Header qismi */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">
            Boshqaruv Paneli
          </h2>
          <p className="text-slate-500 font-medium">
            Xush kelibsiz, Istiqbol Luck ma'muriyati!
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
          <button className="px-4 py-2 text-xs font-bold bg-primary  rounded-xl shadow-lg shadow-blue-200 transition-all">
            Bugun
          </button>
          <button className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
            Hafta
          </button>
          <button className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
            Oy
          </button>
        </div>
      </div>

      {/* 2. Statistikalar Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatItem
          title="O'quvchilar"
          value="1,240"
          icon={UsersIcon}
          trend="+12.5%"
          colorClass="bg-blue-50 text-blue-600"
        />
        <StatItem
          title="O'qituvchilar"
          value="86"
          icon={GraduationCap}
          trend="+2.4%"
          colorClass="bg-purple-50 text-purple-600"
        />
        <StatItem
          title="Yangi arizalar"
          value="24"
          icon={UserPlus}
          trend="+5.0%"
          colorClass="bg-emerald-50 text-emerald-600"
        />
        <StatItem
          title="Oylik tushum"
          value="450M"
          icon={DollarSign}
          trend="-1.2%"
          colorClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* 3. Grafik va Faoliyatlar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Grafik */}
        <div className="lg:col-span-2">
          <SpotlightCard className="h-full min-h-[420px]">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-bold text-slate-700 text-lg flex items-center gap-2">
                  <TrendingUp size={20} className="text-primary" /> O'quvchilar
                  dinamikasi
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Oxirgi 6 oylik statistik ko'rsatkich
                </p>
              </div>
              <button className="p-2 hover:bg-slate-50 rounded-lg border border-slate-100 transition-all text-slate-400">
                <Calendar size={18} />
              </button>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient
                      id="colorStudents"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#1E40AF"
                        stopOpacity={0.15}
                      />
                      <stop offset="95%" stopColor="#1E40AF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="talabalar"
                    stroke="#1E40AF"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorStudents)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </SpotlightCard>
        </div>

        {/* Oxirgi faoliyatlar */}
        <div>
          <SpotlightCard className="h-full">
            <h3 className="font-bold text-slate-700 text-lg mb-6 flex items-center gap-2">
              <Clock size={20} className="text-primary" /> So'nggi amallar
            </h3>
            <div className="space-y-6">
              {[
                {
                  user: "Aliyev Vali",
                  action: "Ro'yxatga qo'shildi",
                  time: "5 daqiqa avval",
                  color: "bg-blue-500",
                },
                {
                  user: "9-A Sinf",
                  action: "Dars jadvali o'zgardi",
                  time: "1 soat avval",
                  color: "bg-amber-500",
                },
                {
                  user: "To'lov",
                  action: "1.2M UZS qabul qilindi",
                  time: "2 soat avval",
                  color: "bg-emerald-500",
                },
                {
                  user: "Admin",
                  action: "Yangi test yukladi",
                  time: "3 soat avval",
                  color: "bg-purple-500",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div
                    className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${item.color} ring-4 ring-offset-2 ring-transparent group-hover:ring-slate-100 transition-all`}
                  />
                  <div className="flex-1 border-b border-slate-50 pb-3 last:border-0">
                    <p className="text-sm font-bold text-slate-700">
                      {item.user}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">
                      {item.action}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 font-bold">
                      {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 bg-slate-50 text-slate-600 rounded-2xl text-xs font-bold hover:bg-slate-100 transition-all">
              Barchasini ko'rish
            </button>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
