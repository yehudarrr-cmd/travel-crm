"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { leadStatusData } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div className="glass rounded-xl px-3 py-2 border border-white/10 shadow-2xl" dir="rtl">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.payload.color }} />
          <span className="text-xs text-white font-semibold">{item.name}</span>
        </div>
        <p className="text-lg font-bold text-white mt-0.5">{item.value}</p>
        <p className="text-[11px] text-[#9898bc]">לידים</p>
      </div>
    );
  }
  return null;
};

export function LeadsDonutChart() {
  const total = leadStatusData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="glass rounded-2xl p-6" dir="rtl">
      <div className="mb-5">
        <h3 className="text-white font-semibold text-base">לידים לפי סטטוס</h3>
        <p className="text-[#8888b0] text-xs mt-0.5">{total} לידים סה״כ</p>
      </div>

      <div className="flex items-center gap-6">
        {/* גרף */}
        <div className="relative flex-shrink-0">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie data={leadStatusData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value" strokeWidth={0}>
                {leadStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-white">{total}</span>
            <span className="text-[10px] text-[#8888b0] font-medium">לידים</span>
          </div>
        </div>

        {/* מקרא */}
        <div className="flex-1 space-y-2">
          {leadStatusData.map((item) => (
            <div key={item.name} className="flex items-center justify-between group">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-[#b0b0cc] group-hover:text-white transition-colors">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">{item.value}</span>
                <span className="text-[10px] text-[#7878a8] w-8 text-left">{Math.round((item.value / total) * 100)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
