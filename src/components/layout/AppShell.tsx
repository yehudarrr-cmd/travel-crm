"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  GitBranch,
  Users,
  UserCheck,
  MessageSquare,
  FileText,
  CheckSquare,
  Zap,
  Plug,
  Settings,
  Plane,
  Bell,
  Search,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "דשבורד", icon: LayoutDashboard },
  { href: "/pipeline", label: "פייפליין", icon: GitBranch },
  { href: "/leads", label: "לידים", icon: Users },
  { href: "/customers", label: "לקוחות", icon: UserCheck },
  { href: "/messages", label: "הודעות", icon: MessageSquare, badge: 4 },
  { href: "/quotes", label: "הצעות מחיר", icon: FileText },
  { href: "/tasks", label: "משימות", icon: CheckSquare, badge: 9 },
  { href: "/automations", label: "אוטומציות", icon: Zap },
  { href: "/integrations", label: "אינטגרציות", icon: Plug },
  { href: "/settings", label: "הגדרות", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0f]" dir="rtl">
      {/* Right sidebar */}
      <aside
        className={cn(
          "w-56 flex-shrink-0 flex flex-col border-l border-white/5 bg-[#0d0d16]",
          "fixed inset-y-0 right-0 z-50 transition-transform duration-300 lg:relative lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="h-14 flex items-center gap-3 px-5 border-b border-white/5">
          <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/25">
            <Plane className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white">TravelCRM</p>
            <p className="text-[10px] text-[#8888b0]">מערכת סוכנות נסיעות</p>
          </div>
          <button
            className="lg:hidden text-[#c8c8e0] hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                  isActive
                    ? "bg-indigo-500/15 text-white"
                    : "text-[#9898bc] hover:text-[#c0c0d8] hover:bg-white/4"
                )}
              >
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-indigo-500 rounded-l-full" />
                )}
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0 transition-colors",
                    isActive ? "text-indigo-400" : "text-[#8888b0] group-hover:text-[#8080a8]"
                  )}
                />
                <span className="text-sm font-medium flex-1 text-right">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded-full border border-indigo-500/20">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="p-3 border-t border-white/5">
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Plane className="w-3 h-3 text-emerald-400" />
              </div>
              <span className="text-xs font-semibold text-white">טיולים פעילים</span>
            </div>
            <p className="text-2xl font-bold text-white">31</p>
            <p className="text-[11px] text-[#8888b0] mt-0.5">+3 השבוע</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 flex items-center gap-4 px-6 border-b border-white/5 bg-[#0d0d16]/80 backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center gap-2 ml-auto">
            {/* Notifications */}
            <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-[#c8c8e0] hover:text-white hover:bg-white/5 transition-all">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
            </button>

            {/* User avatar */}
            <button className="flex items-center gap-2.5 pl-2 pr-3 h-9 rounded-lg hover:bg-white/5 transition-all group">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                ?
              </div>
              <span className="text-sm text-[#c8c8e0] group-hover:text-white transition-colors hidden sm:block">
                משתמש
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8888b0] hidden sm:block" />
            </button>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8888b0]" />
              <input
                type="text"
                placeholder="חיפוש לידים, לקוחות..."
                className="w-full h-9 pr-10 pl-4 bg-white/5 border border-white/5 rounded-lg text-sm text-[#c8c8e0] placeholder:text-[#8888b0] focus:outline-none focus:border-indigo-500/50 focus:bg-white/8 transition-all text-right"
              />
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-[#c8c8e0] hover:text-white"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto scrollbar-hide">
          {children}
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
