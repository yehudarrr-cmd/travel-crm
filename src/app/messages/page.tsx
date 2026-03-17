"use client";

import { useState } from "react";
import { MessageSquare, Search, Phone, Send, MessageCircle, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const mockConversations: Array<{ id: string; name: string; phone: string; lastMessage: string; time: string; unread: number; avatar: string; channel: string }> = [];

const mockMessages: Array<{ id: string; sender: string; text: string; time: string }> = [];

const channelIcons = {
  whatsapp: { icon: MessageCircle, color: "text-emerald-400" },
  telegram: { icon: Send, color: "text-sky-400" },
  sms: { icon: Phone, color: "text-amber-400" },
};

export default function MessagesPage() {
  const [active, setActive] = useState("1");
  const activeConvo = mockConversations.find((c) => c.id === active);

  return (
    <div className="flex h-[calc(100vh-56px)]" dir="rtl">
      {/* סרגל צד */}
      <div className="w-72 border-l border-white/5 flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-white/5">
          <h2 className="text-sm font-semibold text-white mb-3">הודעות</h2>
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8888b0]" />
            <input placeholder="חיפוש שיחות..." className="w-full h-8 pr-8 pl-3 bg-white/5 border border-white/5 rounded-lg text-xs text-[#c8c8e0] placeholder:text-[#8888b0] focus:outline-none focus:border-indigo-500/50 text-right" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {mockConversations.map((c) => {
            const ch = channelIcons[c.channel as keyof typeof channelIcons];
            const Icon = ch?.icon || MessageSquare;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "w-full flex items-start gap-3 px-4 py-3.5 text-right hover:bg-white/3 transition-colors border-b border-white/3",
                  active === c.id && "bg-indigo-500/8 border-r-2 border-r-indigo-500"
                )}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-1.5">
                      <Icon className={cn("w-3 h-3", ch?.color)} />
                      <span className="text-[10px] text-[#7878a8]">{c.time}</span>
                    </div>
                    <span className="text-xs font-semibold text-white">{c.name}</span>
                  </div>
                  <p className="text-[11px] text-[#8888b0] truncate leading-snug text-right">{c.lastMessage}</p>
                </div>
                {c.unread > 0 && (
                  <span className="w-4 h-4 rounded-full bg-indigo-500 text-[9px] font-bold text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    {c.unread}
                  </span>
                )}
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-indigo-300">{c.avatar}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* אזור צ׳אט */}
      {activeConvo && (
        <div className="flex-1 flex flex-col">
          {/* כותרת צ׳אט */}
          <div className="h-14 flex items-center justify-between px-6 border-b border-white/5 flex-shrink-0">
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
                <Phone className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-[#c8c8e0] hover:text-white hover:bg-white/8 transition-all">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{activeConvo.name}</p>
                <p className="text-[10px] text-[#8888b0]">{activeConvo.phone}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-500/20 flex items-center justify-center">
                <span className="text-xs font-bold text-indigo-300">{activeConvo.avatar}</span>
              </div>
            </div>
          </div>

          {/* הודעות */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {mockMessages.map((msg) => (
              <div key={msg.id} className={cn("flex", msg.sender === "agent" ? "justify-start" : "justify-end")}>
                <div className={cn(
                  "max-w-sm px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                  msg.sender === "agent"
                    ? "bg-indigo-500/20 border border-indigo-500/20 text-white rounded-bl-sm"
                    : "bg-white/5 border border-white/5 text-[#c0c0d8] rounded-br-sm"
                )}>
                  <p>{msg.text}</p>
                  <p className="text-[10px] text-[#7878a8] mt-1.5 text-left">{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* שדה קלט */}
          <div className="p-4 border-t border-white/5 flex-shrink-0">
            <div className="flex items-center gap-3 glass rounded-2xl px-4 py-3">
              <button className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-indigo-500/20 hover:opacity-90 transition-all flex-shrink-0">
                <Send className="w-4 h-4 text-white" />
              </button>
              <input
                type="text"
                placeholder="כתוב הודעה..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-[#7878a8] focus:outline-none text-right"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
