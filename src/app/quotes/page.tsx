import { FileText, CheckCircle, XCircle, Clock, Plus, Send } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";

const mockQuotes: Array<{ id: string; client: string; destination: string; travelers: number; total: number; currency: string; status: string; validUntil: string; createdAt: string }> = [];

const statusMap = {
  draft: { label: "טיוטה", icon: FileText, color: "text-[#b0b0cc]", bg: "bg-white/5 border-white/10" },
  sent: { label: "נשלחה", icon: Send, color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
  accepted: { label: "אושרה", icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  rejected: { label: "נדחתה", icon: XCircle, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" },
  expired: { label: "פגה", icon: Clock, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
};

export default function QuotesPage() {
  const stats = [
    { label: "סה״כ הצעות", value: "37", color: "text-white" },
    { label: "אושרו", value: "12", color: "text-emerald-400" },
    { label: "ממתינות", value: "18", color: "text-sky-400" },
    { label: "שווי כולל", value: "$284K", color: "text-indigo-400" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">הצעות מחיר</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">ניהול כל הצעות המחיר שלך</p>
        </div>
        <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 shadow-lg shadow-indigo-500/20">
          <Plus className="w-3.5 h-3.5" /> הצעה חדשה
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map(({ label, value, color }) => (
          <div key={label} className="glass rounded-2xl p-5">
            <p className="text-[10px] text-[#8888b0] uppercase tracking-wider mb-2">{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">הצעות אחרונות</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {["מס׳ הצעה", "לקוח", "יעד", "נוסעים", "סכום", "בתוקף עד", "סטטוס", ""].map((h) => (
                <th key={h} className="px-5 py-3 text-right text-[10px] font-semibold text-[#7878a8] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockQuotes.map((q) => {
              const s = statusMap[q.status as keyof typeof statusMap] ?? statusMap.draft;
              const Icon = s.icon;
              return (
                <tr key={q.id} className="border-b border-white/3 hover:bg-white/2 transition-colors group">
                  <td className="px-5 py-4 text-right">
                    <span className="text-xs font-mono font-semibold text-indigo-400">{q.id}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5 flex-row-reverse justify-end">
                      <span className="text-sm font-medium text-white">{q.client}</span>
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[10px] font-bold text-indigo-300">{q.client.split(" ").map(n => n[0]).join("").slice(0,2)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-[#b0b0cc] text-right">✈ {q.destination}</td>
                  <td className="px-5 py-4 text-xs text-[#b0b0cc] text-right">{q.travelers} נוסעים</td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-sm font-bold text-emerald-400">{q.currency} {q.total.toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-4 text-xs text-[#b0b0cc] text-right">{formatDate(q.validUntil)}</td>
                  <td className="px-5 py-4">
                    <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border", s.bg, s.color)}>
                      <Icon className="w-2.5 h-2.5" />
                      {s.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="h-7 px-2.5 text-[10px] text-[#c8c8e0] hover:text-white bg-white/5 hover:bg-white/8 rounded-lg transition-all">צפה</button>
                      <button className="h-7 px-2.5 text-[10px] text-[#c8c8e0] hover:text-white bg-white/5 hover:bg-white/8 rounded-lg transition-all">שלח</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
