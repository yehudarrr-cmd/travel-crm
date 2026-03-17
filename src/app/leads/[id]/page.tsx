import { mockLeads, mockTimeline, mockTasks } from "@/lib/mock-data";
import { statusConfig, sourceConfig, formatDate, formatRelativeTime, cn } from "@/lib/utils";
import {
  ArrowLeft, Phone, MessageCircle, Send, Mail,
  MapPin, Calendar, Users, DollarSign, Clock,
  FileText, CheckCircle2, MessageSquare, StickyNote,
  AlertCircle, TrendingUp, Edit, MoreHorizontal, Plane,
} from "lucide-react";
import Link from "next/link";

const timelineIconMap = {
  message: { icon: MessageSquare, color: "text-sky-400", bg: "bg-sky-500/15 border-sky-500/20" },
  note: { icon: StickyNote, color: "text-amber-400", bg: "bg-amber-500/15 border-amber-500/20" },
  quote: { icon: FileText, color: "text-violet-400", bg: "bg-violet-500/15 border-violet-500/20" },
  task: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/15 border-emerald-500/20" },
  status_change: { icon: TrendingUp, color: "text-indigo-400", bg: "bg-indigo-500/15 border-indigo-500/20" },
  call: { icon: Phone, color: "text-cyan-400", bg: "bg-cyan-500/15 border-cyan-500/20" },
};

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const lead = mockLeads.find((l) => l.id === params.id) ?? mockLeads[0];
  const timeline = mockTimeline.filter((e) => e.lead_id === lead.id);
  const tasks = mockTasks.filter((t) => t.lead_id === lead.id);
  const status = statusConfig[lead.status];
  const source = sourceConfig[lead.source];

  const pipelineSteps = ["ליד חדש", "מחקר יעד", "בניית הצעה", "הצעה נשלחה", "משא ומתן", "נסגר"];
  const stageMap: Record<string, number> = {
    new_lead: 0, destination_research: 1, offer_building: 2,
    offer_sent: 3, negotiation: 4, closed: 5,
  };
  const currentStep = stageMap[lead.pipeline_stage] ?? 0;

  return (
    <div className="p-6 max-w-[1400px]" dir="rtl">
      {/* כותרת */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link
            href="/leads"
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/20 flex items-center justify-center">
              <span className="text-base font-bold text-indigo-300">
                {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{lead.name}</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border", status.bg, status.color)}>
                  {status.label}
                </span>
                <span className="text-xs text-[#8888b0]">{source.icon} {source.label}</span>
                <span className="text-xs text-[#7878a8]">נוצר {formatRelativeTime(lead.created_at)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
            <MoreHorizontal className="w-4 h-4" />
          </button>
          <button className="h-9 px-4 flex items-center gap-1.5 bg-white/5 border border-white/5 rounded-xl text-sm text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
            <Edit className="w-3.5 h-3.5" />
            עריכה
          </button>
          <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20">
            <FileText className="w-3.5 h-3.5" />
            הצעת מחיר חדשה
          </button>
        </div>
      </div>

      {/* שלבי פייפליין */}
      <div className="glass rounded-2xl p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">שלב בפייפליין</h3>
          <span className="text-xs text-[#8888b0]">שלב {currentStep + 1} מתוך {pipelineSteps.length}</span>
        </div>
        <div className="flex items-center gap-1">
          {pipelineSteps.map((step, i) => {
            const isActive = i === currentStep;
            const isDone = i < currentStep;
            return (
              <div key={step} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full flex items-center">
                  {i > 0 && (
                    <div className={cn("flex-1 h-0.5 rounded-full", isDone || isActive ? "bg-indigo-500" : "bg-white/8")} />
                  )}
                  <div className={cn("w-5 h-5 rounded-full flex items-center justify-center border-2 flex-shrink-0",
                    isActive ? "border-indigo-500 bg-indigo-500 shadow-lg shadow-indigo-500/40"
                    : isDone ? "border-indigo-500 bg-indigo-500/20"
                    : "border-white/10 bg-transparent"
                  )}>
                    {isDone ? <CheckCircle2 className="w-3 h-3 text-indigo-400" /> : isActive ? <div className="w-2 h-2 rounded-full bg-white" /> : null}
                  </div>
                  {i < pipelineSteps.length - 1 && (
                    <div className={cn("flex-1 h-0.5 rounded-full", isDone ? "bg-indigo-500" : "bg-white/8")} />
                  )}
                </div>
                <span className={cn("text-[9px] font-medium text-center leading-tight",
                  isActive ? "text-indigo-400" : isDone ? "text-[#9898bc]" : "text-[#6b6b9a]"
                )}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* עמודה שמאלית */}
        <div className="lg:col-span-1 space-y-4">
          {/* פרטי קשר */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">פרטי לקוח</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#9898bc]" />
                </div>
                <div>
                  <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">טלפון</p>
                  <p className="text-sm text-white font-mono">{lead.phone}</p>
                </div>
              </div>
              {lead.email && (
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-3.5 h-3.5 text-[#9898bc]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">אימייל</p>
                    <p className="text-sm text-white">{lead.email}</p>
                  </div>
                </div>
              )}
            </div>

            {/* פעולות מהירות */}
            <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/5">
              {[
                { icon: Phone, label: "התקשר", color: "hover:bg-emerald-500/15 hover:text-emerald-400" },
                { icon: MessageCircle, label: "וואטסאפ", color: "hover:bg-sky-500/15 hover:text-sky-400" },
                { icon: Send, label: "טלגרם", color: "hover:bg-cyan-500/15 hover:text-cyan-400" },
                { icon: Mail, label: "אימייל", color: "hover:bg-violet-500/15 hover:text-violet-400" },
              ].map(({ icon: Icon, label, color }) => (
                <button key={label} className={cn("flex flex-col items-center gap-1 p-2 rounded-xl bg-white/3 text-[#8888b0] transition-all", color)}>
                  <Icon className="w-4 h-4" />
                  <span className="text-[9px] font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* פרטי טיול */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">פרטי טיול</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">יעד</p>
                  <p className="text-sm text-white font-medium">{lead.destination}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">תאריכים</p>
                  <p className="text-sm text-white">
                    {formatDate(lead.departure_date)}
                    {lead.return_date && ` → ${formatDate(lead.return_date)}`}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">נוסעים</p>
                  <p className="text-sm text-white">{lead.travelers} נוסעים</p>
                </div>
              </div>
              {lead.budget && (
                <div className="flex items-start gap-3">
                  <DollarSign className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">תקציב</p>
                    <p className="text-sm text-emerald-400 font-semibold">${lead.budget.toLocaleString()} {lead.currency}</p>
                  </div>
                </div>
              )}
              {lead.assigned_to && (
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">אחראי</p>
                    <p className="text-sm text-white">{lead.assigned_to}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* משימות */}
          {tasks.length > 0 && (
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white">משימות</h3>
                <span className="text-[10px] text-[#8888b0] bg-white/5 px-2 py-0.5 rounded-full">{tasks.length}</span>
              </div>
              <div className="space-y-2">
                {tasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/3">
                    <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0",
                      task.status === "completed" ? "border-emerald-500 bg-emerald-500/20"
                      : task.priority === "urgent" ? "border-rose-500" : "border-amber-500"
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white leading-snug">{task.title}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Clock className="w-3 h-3 text-[#7878a8]" />
                        <span className="text-[10px] text-[#7878a8]">{formatDate(task.due_date)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* עמודה ימנית – טיימליין */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-white">ציר זמן</h3>
                <p className="text-xs text-[#8888b0] mt-0.5">כל הפעילות של ליד זה</p>
              </div>
              <button className="h-8 px-3 flex items-center gap-1.5 bg-white/5 border border-white/5 rounded-lg text-xs text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
                <StickyNote className="w-3.5 h-3.5" />
                הוסף הערה
              </button>
            </div>

            {timeline.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-3">
                  <AlertCircle className="w-6 h-6 text-[#7878a8]" />
                </div>
                <p className="text-sm text-[#9898bc]">אין פעילות עדיין</p>
                <p className="text-xs text-[#7878a8] mt-1">פעולות יופיעו כאן</p>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute right-5 top-0 bottom-0 w-px bg-white/6" />
                <div className="space-y-5">
                  {timeline.map((event) => {
                    const cfg = timelineIconMap[event.type] ?? timelineIconMap.note;
                    const Icon = cfg.icon;
                    return (
                      <div key={event.id} className="flex gap-4 relative flex-row-reverse">
                        <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 z-10 bg-[#0d0d16]", cfg.bg)}>
                          <Icon className={cn("w-4 h-4", cfg.color)} />
                        </div>
                        <div className="flex-1 pt-2">
                          <div className="flex items-start justify-between gap-4 flex-row-reverse">
                            <div className="text-right">
                              <p className="text-sm font-semibold text-white leading-snug">{event.title}</p>
                              {event.description && (
                                <p className="text-xs text-[#9898bc] mt-1 leading-relaxed">{event.description}</p>
                              )}
                              {event.created_by && (
                                <p className="text-[10px] text-[#7878a8] mt-1.5 flex items-center gap-1 justify-end">
                                  <Users className="w-3 h-3" />
                                  {event.created_by}
                                </p>
                              )}
                            </div>
                            <span className="text-[11px] text-[#7878a8] whitespace-nowrap flex-shrink-0">
                              {formatRelativeTime(event.created_at)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
