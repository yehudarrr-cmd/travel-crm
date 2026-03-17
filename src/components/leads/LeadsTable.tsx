"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { statusConfig, sourceConfig, formatDate, cn } from "@/lib/utils";
import {
  ExternalLink, Phone, MessageCircle, Send, Trash2,
  ChevronUp, ChevronDown, Filter, Plus, Search, Users, Loader2,
} from "lucide-react";
import type { Lead } from "@/types";

type SortKey = keyof Lead;
type SortDir = "asc" | "desc";

export function LeadsTable() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    setLoading(true);
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setLeads(data as Lead[]);
    setLoading(false);
  }

  async function deleteLead(id: string) {
    await supabase.from("leads").delete().eq("id", id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  const filtered = leads
    .filter((l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      (l.destination ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (l.phone ?? "").includes(search)
    )
    .sort((a, b) => {
      const av = a[sortKey] ?? "";
      const bv = b[sortKey] ?? "";
      const cmp = String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col ? (
      sortDir === "asc" ? <ChevronUp className="w-3 h-3 text-indigo-400" /> : <ChevronDown className="w-3 h-3 text-indigo-400" />
    ) : (
      <ChevronDown className="w-3 h-3 text-[#6b6b9a] group-hover:text-[#8888b0]" />
    );

  const columns: { key: SortKey; label: string }[] = [
    { key: "name", label: "שם" },
    { key: "phone", label: "טלפון" },
    { key: "destination", label: "יעד" },
    { key: "departure_date", label: "תאריך יציאה" },
    { key: "travelers", label: "נוסעים" },
    { key: "budget", label: "תקציב" },
    { key: "source", label: "מקור" },
    { key: "status", label: "סטטוס" },
    { key: "created_at", label: "נוצר" },
  ];

  return (
    <div className="glass rounded-2xl overflow-hidden" dir="rtl">
      {/* כותרת טבלה */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">כל הלידים</h3>
            <p className="text-[#8888b0] text-xs">{filtered.length} לידים נמצאו</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8888b0]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="חיפוש לידים..."
              className="h-8 pr-8 pl-3 bg-white/5 border border-white/5 rounded-lg text-xs text-[#c8c8e0] placeholder:text-[#8888b0] focus:outline-none focus:border-indigo-500/50 w-48 transition-all text-right"
            />
          </div>
          <button className="h-8 px-3 flex items-center gap-1.5 bg-white/5 border border-white/5 rounded-lg text-xs text-[#c8c8e0] hover:bg-white/8 hover:text-white transition-all">
            <Filter className="w-3.5 h-3.5" />
            סינון
          </button>
          <Link
            href="/leads/new"
            className="h-8 px-3 flex items-center gap-1.5 gradient-primary rounded-lg text-xs text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-3.5 h-3.5" />
            ליד חדש
          </Link>
        </div>
      </div>

      {/* טבלה */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Users className="w-10 h-10 text-[#8888b0] mb-3" />
            <p className="text-white font-medium">אין לידים עדיין</p>
            <p className="text-[#8888b0] text-sm mt-1">לחץ על "ליד חדש" כדי להוסיף</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {columns.map(({ key, label }) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="px-4 py-3 text-right text-[10px] font-semibold text-[#7878a8] uppercase tracking-wider cursor-pointer group hover:text-[#9898bc] transition-colors whitespace-nowrap"
                  >
                    <div className="flex items-center justify-end gap-1">
                      {label}
                      <SortIcon col={key} />
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-[10px] font-semibold text-[#7878a8] uppercase tracking-wider">
                  פעולות
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => {
                const status = statusConfig[lead.status] ?? statusConfig["new"];
                const source = sourceConfig[lead.source ?? "website"] ?? sourceConfig["website"];
                const isHovered = hoveredRow === lead.id;

                return (
                  <tr
                    key={lead.id}
                    onMouseEnter={() => setHoveredRow(lead.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    onClick={() => router.push(`/leads/${lead.id}`)}
                    className={cn("border-b border-white/3 transition-colors cursor-pointer", isHovered ? "bg-white/3" : "bg-transparent")}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5 justify-end">
                        <div>
                          <p className="text-sm font-medium text-white whitespace-nowrap text-right">{lead.name}</p>
                          {lead.email && <p className="text-[10px] text-[#7878a8] text-right">{lead.email}</p>}
                        </div>
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-[10px] font-bold text-indigo-300">
                            {lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs text-[#b0b0cc] font-mono">{lead.phone}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs font-medium text-white whitespace-nowrap">✈ {lead.destination}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs text-[#b0b0cc] whitespace-nowrap">{formatDate(lead.departure_date ?? "")}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span className="text-xs text-[#b0b0cc]">{lead.travelers}</span>
                        <Users className="w-3 h-3 text-[#8888b0]" />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {lead.budget ? (
                        <span className="text-xs font-semibold text-emerald-400">${lead.budget.toLocaleString()}</span>
                      ) : (
                        <span className="text-xs text-[#6b6b9a]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs text-[#b0b0cc] whitespace-nowrap">{source.icon} {source.label}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap", status.bg, status.color)}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs text-[#8888b0] whitespace-nowrap">{formatDate(lead.created_at)}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className={cn("flex items-center gap-1 transition-opacity", isHovered ? "opacity-100" : "opacity-0")}>
                        <Link href={`/leads/${lead.id}`} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-indigo-500/15 text-[#8888b0] hover:text-indigo-400 transition-all">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-emerald-500/15 text-[#8888b0] hover:text-emerald-400 transition-all">
                          <Phone className="w-3.5 h-3.5" />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-sky-500/15 text-[#8888b0] hover:text-sky-400 transition-all">
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-cyan-500/15 text-[#8888b0] hover:text-cyan-400 transition-all">
                          <Send className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-rose-500/15 text-[#8888b0] hover:text-rose-400 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex items-center justify-between px-6 py-3 border-t border-white/5">
        <p className="text-xs text-[#7878a8]">
          מציג <span className="text-white font-medium">{filtered.length}</span> מתוך{" "}
          <span className="text-white font-medium">{leads.length}</span> לידים
        </p>
      </div>
    </div>
  );
}
