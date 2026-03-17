import { mockTasks, mockLeads } from "@/lib/mock-data";
import { formatDate, cn } from "@/lib/utils";
import { CheckSquare, Clock, Phone, MessageSquare, AlertCircle, Plus } from "lucide-react";

const typeIcons = {
  follow_up: Clock,
  call: Phone,
  email: MessageSquare,
  meeting: AlertCircle,
  other: CheckSquare,
};

const typeLabels: Record<string, string> = {
  follow_up: "מעקב",
  call: "שיחה",
  email: "אימייל",
  meeting: "פגישה",
  other: "אחר",
};

const priorityConfig = {
  urgent: { label: "דחוף", color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" },
  high: { label: "גבוה", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  medium: { label: "בינוני", color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
  low: { label: "נמוך", color: "text-slate-400", bg: "bg-slate-500/10 border-slate-500/20" },
};

export default function TasksPage() {
  const pending = mockTasks.filter((t) => t.status === "pending");
  const inProgress = mockTasks.filter((t) => t.status === "in_progress");

  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">משימות</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">{mockTasks.length} משימות בסך הכל</p>
        </div>
        <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 shadow-lg shadow-indigo-500/20">
          <Plus className="w-3.5 h-3.5" /> משימה חדשה
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ממתינות */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">ממתינות</h3>
            <span className="text-xs font-bold bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20">{pending.length}</span>
          </div>
          <div className="space-y-3">
            {pending.map((task) => {
              const Icon = typeIcons[task.type] || CheckSquare;
              const prio = priorityConfig[task.priority];
              const lead = mockLeads.find((l) => l.id === task.lead_id);
              return (
                <div key={task.id} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/3 hover:bg-white/5 transition-all cursor-pointer group">
                  <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0", prio.bg)}>
                    <Icon className={cn("w-4 h-4", prio.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white leading-snug">{task.title}</p>
                    {lead && <p className="text-xs text-[#8888b0] mt-0.5">✈ {lead.destination}</p>}
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", prio.bg, prio.color)}>
                        {prio.label}
                      </span>
                      <span className="text-[10px] text-[#7878a8] flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(task.due_date)}
                      </span>
                    </div>
                  </div>
                  <button className="w-6 h-6 rounded-full border-2 border-white/10 hover:border-emerald-500 transition-colors flex-shrink-0 mt-1" />
                </div>
              );
            })}
          </div>
        </div>

        {/* בביצוע */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">בביצוע</h3>
            <span className="text-xs font-bold bg-indigo-500/15 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/20">{inProgress.length}</span>
          </div>
          <div className="space-y-3">
            {inProgress.map((task) => {
              const Icon = typeIcons[task.type] || CheckSquare;
              const prio = priorityConfig[task.priority];
              const lead = mockLeads.find((l) => l.id === task.lead_id);
              return (
                <div key={task.id} className="flex items-start gap-3 p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 hover:bg-indigo-500/8 transition-all cursor-pointer">
                  <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0", prio.bg)}>
                    <Icon className={cn("w-4 h-4", prio.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white leading-snug">{task.title}</p>
                    {lead && <p className="text-xs text-[#8888b0] mt-0.5">✈ {lead.destination}</p>}
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", prio.bg, prio.color)}>
                        {prio.label}
                      </span>
                      <span className="text-[10px] text-[#7878a8] flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(task.due_date)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            {inProgress.length === 0 && (
              <div className="text-center py-8 text-[#7878a8] text-sm">אין משימות בביצוע</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
