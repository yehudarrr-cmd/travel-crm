import { mockLeads } from "@/lib/mock-data";
import { statusConfig, formatDate } from "@/lib/utils";

const stages = [
  { key: "new_lead", label: "ליד חדש", color: "border-indigo-500/30 bg-indigo-500/5" },
  { key: "destination_research", label: "מחקר יעד", color: "border-purple-500/30 bg-purple-500/5" },
  { key: "offer_building", label: "בניית הצעה", color: "border-cyan-500/30 bg-cyan-500/5" },
  { key: "offer_sent", label: "הצעה נשלחה", color: "border-sky-500/30 bg-sky-500/5" },
  { key: "negotiation", label: "משא ומתן", color: "border-amber-500/30 bg-amber-500/5" },
  { key: "closed", label: "נסגר", color: "border-emerald-500/30 bg-emerald-500/5" },
] as const;

export default function PipelinePage() {
  return (
    <div className="p-6 max-w-[1600px]" dir="rtl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">פייפליין</h1>
        <p className="text-[#8888b0] text-sm mt-0.5">גרור ושחרר לידים בין השלבים</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {stages.map(({ key, label, color }) => {
          const stageLeads = mockLeads.filter((l) => l.pipeline_stage === key);
          const totalValue = stageLeads.reduce((sum, l) => sum + (l.budget ?? 0), 0);

          return (
            <div key={key} className={`flex-shrink-0 w-64 flex flex-col rounded-2xl border ${color}`}>
              {/* כותרת עמודה */}
              <div className="p-4 border-b border-white/5">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-xs font-semibold text-white">{label}</h3>
                  <span className="text-[10px] font-bold text-[#b0b0cc] bg-white/5 px-2 py-0.5 rounded-full">
                    {stageLeads.length}
                  </span>
                </div>
                <p className="text-[11px] text-[#7878a8]">${totalValue.toLocaleString()} סה״כ</p>
              </div>

              {/* כרטיסיות */}
              <div className="flex-1 p-3 space-y-2 overflow-y-auto">
                {stageLeads.map((lead) => {
                  const status = statusConfig[lead.status];
                  return (
                    <div key={lead.id} className="glass rounded-xl p-3 cursor-pointer hover:border-white/10 transition-all group">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-[9px] font-bold text-indigo-300">
                              {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-white truncate">{lead.name}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#9898bc] mb-2">✈ {lead.destination}</p>
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${status.bg} ${status.color}`}>
                          {status.label}
                        </span>
                        {lead.budget && (
                          <span className="text-[10px] font-bold text-emerald-400">${lead.budget.toLocaleString()}</span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#6b6b9a] mt-1.5">{formatDate(lead.departure_date)}</p>
                    </div>
                  );
                })}
                {stageLeads.length === 0 && (
                  <div className="text-center py-6 text-[#6b6b9a] text-xs">אין לידים</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
