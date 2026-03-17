"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: number;
  gradient: string;
  iconBg: string;
}

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  gradient,
  iconBg,
}: KPICardProps) {
  const trendPositive = trend !== undefined && trend > 0;
  const trendNegative = trend !== undefined && trend < 0;

  return (
    <div className="glass rounded-2xl p-5 group hover:border-white/10 transition-all duration-300 relative overflow-hidden" dir="rtl">
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20"
        style={{ background: gradient }}
      />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-lg", iconBg)}>
            <Icon className="w-5 h-5 text-white" />
          </div>

          {trend !== undefined && (
            <div className={cn(
              "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
              trendPositive && "bg-emerald-500/15 text-emerald-400",
              trendNegative && "bg-rose-500/15 text-rose-400",
              !trendPositive && !trendNegative && "bg-white/5 text-[#9898bc]"
            )}>
              {trendPositive && <TrendingUp className="w-3 h-3" />}
              {trendNegative && <TrendingDown className="w-3 h-3" />}
              {!trendPositive && !trendNegative && <Minus className="w-3 h-3" />}
              {trend > 0 ? "+" : ""}{trend}%
            </div>
          )}
        </div>

        <div>
          <p className="text-[#9898bc] text-xs font-medium uppercase tracking-wider mb-1.5">{title}</p>
          <p className="text-3xl font-bold text-white leading-none mb-1">{value}</p>
          {subtitle && <p className="text-xs text-[#8888b0] mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
