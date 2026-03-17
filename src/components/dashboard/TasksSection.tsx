"use client";

import { mockTasks, mockLeads } from "@/lib/mock-data";
import { formatRelativeTime } from "@/lib/utils";
import { Phone, Clock, AlertCircle, CheckCircle2, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const priorityConfig = {
  urgent: { color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20", dot: "bg-rose-500" },
  high: { color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20", dot: "bg-amber-500" },
  medium: { color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20", dot: "bg-sky-500" },
  low: { color: "text-slate-400", bg: "bg-slate-500/10 border-slate-500/20", dot: "bg-slate-500" },
};

const typeIcons = {
  follow_up: Clock,
  call: Phone,
  email: MessageSquare,
  meeting: AlertCircle,
  other: CheckCircle2,
};

export function TasksSection() {
  const today = mockTasks.filter((t) => t.status !== "completed");
  const waitingResponse = mockLeads.filter((l) => l.status === "waiting_response");
  const offersSent = mockLeads.filter((l) => l.status === "quote_sent");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" dir="rtl">
      {/* משימות היום */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-sm">משימות להיום</h3>
            <p className="text-[#8888b0] text-xs mt-0.5">{today.length} ממתינות</p>
          </div>
          <span className="text-xs font-bold bg-indigo-500/15 text-indigo-400 px-2 py-1 rounded-full border border-indigo-500/20">{today.length}</span>
        </div>

        <div className="space-y-2">
          {today.map((task) => {
            const Icon = typeIcons[task.type] || CheckCircle2;
            const prio = priorityConfig[task.priority];
            const lead = mockLeads.find((l) => l.id === task.lead_id);
            return (
              <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-all cursor-pointer group">
                <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5", prio.bg)}>
                  <Icon className={cn("w-3.5 h-3.5", prio.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white leading-snug">{task.title}</p>
                  {lead && <p className="text-[11px] text-[#8888b0] mt-0.5">{lead.destination}</p>}
                </div>
                <div className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5", prio.dot)} />
              </div>
            );
          })}
        </div>
      </div>

      {/* ממתינים לתגובה */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-sm">ממתינים לתגובה</h3>
            <p className="text-[#8888b0] text-xs mt-0.5">לקוחות למעקב</p>
          </div>
          <span className="text-xs font-bold bg-amber-500/15 text-amber-400 px-2 py-1 rounded-full border border-amber-500/20">{waitingResponse.length}</span>
        </div>

        <div className="space-y-2">
          {waitingResponse.map((lead) => (
            <div key={lead.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-all cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-amber-400">
                  {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">{lead.name}</p>
                <p className="text-[11px] text-[#8888b0] truncate">{lead.destination}</p>
              </div>
              <p className="text-[11px] text-[#8888b0] flex-shrink-0">{formatRelativeTime(lead.updated_at)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* הצעות ממתינות לאישור */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-sm">הצעות שנשלחו</h3>
            <p className="text-[#8888b0] text-xs mt-0.5">ממתינות לאישור</p>
          </div>
          <span className="text-xs font-bold bg-sky-500/15 text-sky-400 px-2 py-1 rounded-full border border-sky-500/20">{offersSent.length}</span>
        </div>

        <div className="space-y-2">
          {offersSent.map((lead) => (
            <div key={lead.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-all cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500/20 to-blue-500/20 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-sky-400">
                  {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">{lead.name}</p>
                <p className="text-[11px] text-[#8888b0] truncate">{lead.destination}</p>
              </div>
              {lead.budget && (
                <p className="text-xs font-bold text-sky-400 flex-shrink-0">${lead.budget.toLocaleString()}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
