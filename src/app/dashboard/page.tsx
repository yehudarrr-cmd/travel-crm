"use client";

import { KPICard } from "@/components/dashboard/KPICard";
import { LeadsDonutChart } from "@/components/dashboard/LeadsDonutChart";
import { PipelineBarChart } from "@/components/dashboard/PipelineBarChart";
import { TasksSection } from "@/components/dashboard/TasksSection";
import { LeadsTable } from "@/components/leads/LeadsTable";
import { mockKPIs } from "@/lib/mock-data";
import {
  Users,
  TrendingUp,
  FileText,
  Clock,
  CheckCircle,
  DollarSign,
  Plane,
  CalendarCheck,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      {/* כותרת עמוד */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">דשבורד</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">
            שני, 17 מרץ 2026 &middot; בוקר טוב, יעל 👋
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-4 text-sm text-[#c8c8e0] bg-white/5 border border-white/5 rounded-xl hover:bg-white/8 hover:text-white transition-all">
            ייצוא דוח
          </button>
          <button className="h-9 px-4 text-sm text-white gradient-primary rounded-xl hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20">
            + ליד חדש
          </button>
        </div>
      </div>

      {/* כרטיסי KPI */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-4">
        <KPICard
          title="לידים חדשים היום"
          value={mockKPIs.new_leads_today}
          subtitle="+4 מאתמול"
          icon={Users}
          trend={12}
          gradient="linear-gradient(135deg, #6366f1, #8b5cf6)"
          iconBg="gradient-primary"
        />
        <KPICard
          title="לידים פתוחים"
          value={mockKPIs.open_leads}
          subtitle="בכל השלבים"
          icon={TrendingUp}
          trend={5}
          gradient="linear-gradient(135deg, #06b6d4, #0ea5e9)"
          iconBg="bg-cyan-500"
        />
        <KPICard
          title="הצעות שנשלחו"
          value={mockKPIs.quotes_sent}
          subtitle="החודש"
          icon={FileText}
          trend={8}
          gradient="linear-gradient(135deg, #0ea5e9, #3b82f6)"
          iconBg="bg-sky-500"
        />
        <KPICard
          title="ממתינים לתגובה"
          value={mockKPIs.waiting_response}
          subtitle="דרושה מעקב"
          icon={Clock}
          trend={-3}
          gradient="linear-gradient(135deg, #f59e0b, #d97706)"
          iconBg="bg-amber-500"
        />
        <KPICard
          title="עסקאות נסגרו"
          value={mockKPIs.deals_closed_month}
          subtitle="החודש"
          icon={CheckCircle}
          trend={22}
          gradient="linear-gradient(135deg, #10b981, #059669)"
          iconBg="bg-emerald-500"
        />
        <KPICard
          title="הכנסות חודשיות"
          value={`$${(mockKPIs.monthly_revenue / 1000).toFixed(0)}K`}
          subtitle={`$${mockKPIs.monthly_revenue.toLocaleString()}`}
          icon={DollarSign}
          trend={18}
          gradient="linear-gradient(135deg, #10b981, #06b6d4)"
          iconBg="bg-gradient-to-br from-emerald-500 to-cyan-500"
        />
        <KPICard
          title="טיולים פעילים"
          value={mockKPIs.active_trips}
          subtitle="כרגע בחו״ל"
          icon={Plane}
          trend={0}
          gradient="linear-gradient(135deg, #8b5cf6, #6366f1)"
          iconBg="bg-violet-500"
        />
        <KPICard
          title="משימות להיום"
          value={mockKPIs.tasks_today}
          subtitle="דרושה פעולה"
          icon={CalendarCheck}
          trend={-11}
          gradient="linear-gradient(135deg, #f43f5e, #e11d48)"
          iconBg="bg-rose-500"
        />
      </div>

      {/* גרפים */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <LeadsDonutChart />
        </div>
        <div className="lg:col-span-3">
          <PipelineBarChart />
        </div>
      </div>

      {/* אזור משימות */}
      <TasksSection />

      {/* טבלת לידים */}
      <LeadsTable />
    </div>
  );
}
