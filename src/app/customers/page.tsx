import { UserCheck, Star, TrendingUp, Search, Plus, Mail, Phone } from "lucide-react";

const mockCustomers: Array<{ id: string; name: string; email?: string; phone: string; totalTrips: number; totalRevenue: number; lastTrip: string; status: string }> = [];

const statusLabels: Record<string, string> = { vip: "VIP", active: "פעיל", lead: "ליד" };

export default function CustomersPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">לקוחות</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">{mockCustomers.length} לקוחות במערכת</p>
        </div>
        <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 shadow-lg shadow-indigo-500/20">
          <Plus className="w-3.5 h-3.5" /> לקוח חדש
        </button>
      </div>

      {/* סטטיסטיקות */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "סה״כ לקוחות", value: "124", icon: UserCheck, color: "text-indigo-400", bg: "bg-indigo-500/15" },
          { label: "לקוחות VIP", value: "18", icon: Star, color: "text-amber-400", bg: "bg-amber-500/15" },
          { label: "הכנסה ממוצעת", value: "$8,450", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/15" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="glass rounded-2xl p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-[10px] text-[#8888b0] uppercase tracking-wider">{label}</p>
              <p className="text-2xl font-bold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* טבלה */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">כל הלקוחות</h3>
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8888b0]" />
            <input placeholder="חיפוש..." className="h-8 pr-8 pl-3 bg-white/5 border border-white/5 rounded-lg text-xs text-[#c8c8e0] placeholder:text-[#8888b0] focus:outline-none focus:border-indigo-500/50 w-48 text-right" />
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {["לקוח", "טלפון", "סה״כ טיולים", "סה״כ הכנסות", "טיול אחרון", "סטטוס", ""].map((h) => (
                <th key={h} className="px-5 py-3 text-right text-[10px] font-semibold text-[#7878a8] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockCustomers.map((c) => (
              <tr key={c.id} className="border-b border-white/3 hover:bg-white/2 transition-colors group">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3 flex-row-reverse justify-end">
                    <div>
                      <p className="text-sm font-medium text-white text-right">{c.name}</p>
                      {c.email && <p className="text-[10px] text-[#7878a8] text-right">{c.email}</p>}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-indigo-300">{c.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</span>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-xs text-[#b0b0cc] font-mono text-right">{c.phone}</td>
                <td className="px-5 py-4 text-sm font-bold text-white text-right">{c.totalTrips}</td>
                <td className="px-5 py-4 text-sm font-bold text-emerald-400 text-right">${c.totalRevenue.toLocaleString()}</td>
                <td className="px-5 py-4 text-xs text-[#b0b0cc] text-right">✈ {c.lastTrip}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    c.status === "vip" ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                    : c.status === "active" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                  }`}>
                    {c.status === "vip" && <Star className="w-2.5 h-2.5" />}
                    {statusLabels[c.status] ?? c.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-emerald-500/15 text-[#8888b0] hover:text-emerald-400"><Phone className="w-3.5 h-3.5" /></button>
                    <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-indigo-500/15 text-[#8888b0] hover:text-indigo-400"><Mail className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
