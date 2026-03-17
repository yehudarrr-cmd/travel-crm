"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { statusConfig, sourceConfig, formatDate, cn } from "@/lib/utils";
import {
  ArrowRight, Phone, MessageCircle, Send, Mail,
  MapPin, Calendar, Users, DollarSign, Clock,
  FileText, CheckCircle2, AlertCircle, TrendingUp, Edit, Plane, Loader2, X,
} from "lucide-react";
import Link from "next/link";
import type { Lead } from "@/types";

export default function LeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [waOpen, setWaOpen] = useState(false);
  const [waMessage, setWaMessage] = useState("");
  const [waSending, setWaSending] = useState(false);
  const [waResult, setWaResult] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLead() {
      const { data } = await supabase.from("leads").select("*").eq("id", params.id).single();
      if (data) setLead(data as Lead);
      setLoading(false);
    }
    fetchLead();
  }, [params.id]);

  async function sendWhatsApp() {
    if (!lead?.phone || !waMessage) return;
    setWaSending(true);
    setWaResult(null);
    const res = await fetch("/api/whatsapp/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: lead.phone, message: waMessage }),
    });
    const data = await res.json();
    setWaSending(false);
    if (data.success) {
      setWaResult("ההודעה נשלחה בהצלחה!");
      setWaMessage("");
    } else {
      setWaResult("שגיאה בשליחה. נסה שוב.");
    }
  }

  const pipelineSteps = ["ליד חדש", "מחקר יעד", "בניית הצעה", "הצעה נשלחה", "משא ומתן", "נסגר"];
  const stageMap: Record<string, number> = {
    new_lead: 0, destination_research: 1, offer_building: 2,
    offer_sent: 3, negotiation: 4, closed: 5,
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
    </div>
  );

  if (!lead) return (
    <div className="flex flex-col items-center justify-center h-screen gap-3" dir="rtl">
      <AlertCircle className="w-10 h-10 text-rose-400" />
      <p className="text-white font-semibold">הליד לא נמצא</p>
      <Link href="/leads" className="text-indigo-400 text-sm hover:underline">חזור ללידים</Link>
    </div>
  );

  const status = statusConfig[lead.status] ?? statusConfig["new"];
  const source = sourceConfig[lead.source ?? "website"] ?? sourceConfig["website"];
  const currentStep = stageMap[lead.pipeline_stage ?? "new_lead"] ?? 0;

  return (
    <div className="p-6 max-w-[1400px]" dir="rtl">
      {/* כותרת */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/5 text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
            <ArrowRight className="w-4 h-4" />
          </button>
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
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-4 flex items-center gap-1.5 bg-white/5 border border-white/5 rounded-xl text-sm text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
            <Edit className="w-3.5 h-3.5" />
            עריכה
          </button>
          <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20">
            <FileText className="w-3.5 h-3.5" />
            הצעת מחיר
          </button>
        </div>
      </div>

      {/* פייפליין */}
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
                  {i > 0 && <div className={cn("flex-1 h-0.5 rounded-full", isDone || isActive ? "bg-indigo-500" : "bg-white/8")} />}
                  <div className={cn("w-5 h-5 rounded-full flex items-center justify-center border-2 flex-shrink-0",
                    isActive ? "border-indigo-500 bg-indigo-500 shadow-lg shadow-indigo-500/40"
                    : isDone ? "border-indigo-500 bg-indigo-500/20"
                    : "border-white/10 bg-transparent"
                  )}>
                    {isDone ? <CheckCircle2 className="w-3 h-3 text-indigo-400" /> : isActive ? <div className="w-2 h-2 rounded-full bg-white" /> : null}
                  </div>
                  {i < pipelineSteps.length - 1 && <div className={cn("flex-1 h-0.5 rounded-full", isDone ? "bg-indigo-500" : "bg-white/8")} />}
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
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">פרטי לקוח</h3>
            <div className="space-y-3">
              {lead.phone && (
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-3.5 h-3.5 text-[#9898bc]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">טלפון</p>
                    <p className="text-sm text-white font-mono">{lead.phone}</p>
                  </div>
                </div>
              )}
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
              <a href={`tel:${lead.phone}`} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/3 text-[#8888b0] hover:bg-emerald-500/15 hover:text-emerald-400 transition-all">
                <Phone className="w-4 h-4" />
                <span className="text-[9px] font-medium">התקשר</span>
              </a>
              <button onClick={() => setWaOpen(true)} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/3 text-[#8888b0] hover:bg-green-500/15 hover:text-green-400 transition-all">
                <MessageCircle className="w-4 h-4" />
                <span className="text-[9px] font-medium">וואטסאפ</span>
              </button>
              <a href={`https://t.me/${lead.phone}`} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/3 text-[#8888b0] hover:bg-cyan-500/15 hover:text-cyan-400 transition-all">
                <Send className="w-4 h-4" />
                <span className="text-[9px] font-medium">טלגרם</span>
              </a>
              <a href={`mailto:${lead.email}`} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/3 text-[#8888b0] hover:bg-violet-500/15 hover:text-violet-400 transition-all">
                <Mail className="w-4 h-4" />
                <span className="text-[9px] font-medium">אימייל</span>
              </a>
            </div>
          </div>

          {/* פרטי טיול */}
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">פרטי טיול</h3>
            <div className="space-y-3">
              {lead.destination && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">יעד</p>
                    <p className="text-sm text-white font-medium">{lead.destination}</p>
                  </div>
                </div>
              )}
              {lead.departure_date && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#9898bc] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-[#7878a8] uppercase tracking-wider">תאריך יציאה</p>
                    <p className="text-sm text-white">{formatDate(lead.departure_date)}</p>
                  </div>
                </div>
              )}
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
                    <p className="text-sm text-emerald-400 font-semibold">${lead.budget.toLocaleString()}</p>
                  </div>
                </div>
              )}
              {lead.notes && (
                <div className="pt-3 border-t border-white/5">
                  <p className="text-[10px] text-[#7878a8] uppercase tracking-wider mb-1">הערות</p>
                  <p className="text-sm text-[#c8c8e0] leading-relaxed">{lead.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* עמודה ימנית */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-base font-semibold text-white mb-2">ציר זמן</h3>
            <p className="text-xs text-[#8888b0]">פעילות הליד תופיע כאן</p>
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-3">
                <Plane className="w-6 h-6 text-[#7878a8]" />
              </div>
              <p className="text-sm text-[#9898bc]">אין פעילות עדיין</p>
              <p className="text-xs text-[#7878a8] mt-1">שלח הודעה ללקוח כדי להתחיל</p>
            </div>
          </div>
        </div>
      </div>

      {/* דיאלוג WhatsApp */}
      {waOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" dir="rtl">
          <div className="glass rounded-2xl p-6 w-full max-w-md mx-4 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">שליחת WhatsApp</h3>
              <button onClick={() => { setWaOpen(false); setWaResult(null); }} className="text-[#8888b0] hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#8888b0] mb-4">שליחה אל: <span className="text-white font-mono">{lead.phone}</span></p>
            <textarea
              value={waMessage}
              onChange={(e) => setWaMessage(e.target.value)}
              placeholder="כתוב הודעה..."
              rows={4}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-[#7878a8] focus:outline-none focus:border-indigo-500/50 resize-none text-right"
            />
            {waResult && (
              <p className={cn("text-xs mt-2", waResult.includes("הצלחה") ? "text-emerald-400" : "text-rose-400")}>
                {waResult}
              </p>
            )}
            <div className="flex gap-2 mt-4">
              <button
                onClick={sendWhatsApp}
                disabled={waSending || !waMessage}
                className="flex-1 h-9 gradient-primary text-white text-sm rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {waSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageCircle className="w-4 h-4" />}
                שלח
              </button>
              <button onClick={() => { setWaOpen(false); setWaResult(null); }} className="h-9 px-4 bg-white/5 text-[#c8c8e0] text-sm rounded-xl hover:bg-white/10 transition-all">
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
