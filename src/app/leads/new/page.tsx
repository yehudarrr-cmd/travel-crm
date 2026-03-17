"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ArrowRight, Loader2 } from "lucide-react";

export default function NewLeadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    destination: "",
    travelers: "1",
    budget: "",
    departure_date: "",
    source: "website",
    status: "new",
    notes: "",
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("leads").insert({
      name: form.name,
      phone: form.phone || null,
      email: form.email || null,
      destination: form.destination || null,
      travelers: parseInt(form.travelers) || 1,
      budget: form.budget ? parseFloat(form.budget) : null,
      departure_date: form.departure_date || null,
      source: form.source,
      status: form.status,
      notes: form.notes || null,
    });
    setLoading(false);
    if (!error) router.push("/leads");
  }

  const inputClass = "w-full h-10 px-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-[#7878a8] focus:outline-none focus:border-indigo-500/50 transition-all text-right";
  const labelClass = "block text-xs text-[#8888b0] mb-1.5";

  return (
    <div className="p-6 max-w-2xl" dir="rtl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => router.back()} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-[#c8c8e0] hover:bg-white/10 transition-all">
          <ArrowRight className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">ליד חדש</h1>
          <p className="text-[#8888b0] text-sm">הוסף ליד חדש למערכת</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>שם מלא *</label>
            <input required value={form.name} onChange={e => set("name", e.target.value)} placeholder="ישראל ישראלי" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>טלפון</label>
            <input value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="050-0000000" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>אימייל</label>
            <input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="email@example.com" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>יעד</label>
            <input value={form.destination} onChange={e => set("destination", e.target.value)} placeholder="פריז, צרפת" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>מספר נוסעים</label>
            <input type="number" min="1" value={form.travelers} onChange={e => set("travelers", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>תקציב ($)</label>
            <input type="number" value={form.budget} onChange={e => set("budget", e.target.value)} placeholder="5000" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>תאריך יציאה</label>
            <input type="date" value={form.departure_date} onChange={e => set("departure_date", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>מקור</label>
            <select value={form.source} onChange={e => set("source", e.target.value)} className={inputClass}>
              <option value="website">אתר</option>
              <option value="referral">המלצה</option>
              <option value="facebook">פייסבוק</option>
              <option value="instagram">אינסטגרם</option>
              <option value="google">גוגל</option>
              <option value="phone">טלפון</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>הערות</label>
          <textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="הערות נוספות..." rows={3} className={inputClass + " h-auto py-2 resize-none"} />
        </div>

        <div className="flex items-center justify-start gap-3 pt-2">
          <button type="submit" disabled={loading} className="h-10 px-6 gradient-primary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2 disabled:opacity-50">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            שמור ליד
          </button>
          <button type="button" onClick={() => router.back()} className="h-10 px-6 bg-white/5 text-[#c8c8e0] text-sm rounded-xl hover:bg-white/10 transition-all">
            ביטול
          </button>
        </div>
      </form>
    </div>
  );
}
