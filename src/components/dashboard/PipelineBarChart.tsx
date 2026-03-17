"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { pipelineData } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl px-4 py-3 border border-white/10 shadow-2xl" dir="rtl">
        <p className="text-xs text-[#b0b0cc] mb-2">{label}</p>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-6">
            <span className="text-xs text-[#9898bc]">לידים</span>
            <span className="text-sm font-bold text-white">{payload[0]?.value}</span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="text-xs text-[#9898bc]">שווי</span>
            <span className="text-sm font-bold text-indigo-400">{formatCurrency(payload[1]?.value || 0)}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const barColors = ["#6366f1", "#7c3aed", "#06b6d4", "#0ea5e9", "#f59e0b", "#10b981"];

const hebrewStages: Record<string, string> = {
  "New Lead": "ליד חדש",
  "Destination Research": "מחקר יעד",
  "Offer Building": "בניית הצעה",
  "Offer Sent": "הצעה נשלחה",
  "Negotiation": "משא ומתן",
  "Closed": "נסגר",
};

export function PipelineBarChart() {
  return (
    <div className="glass rounded-2xl p-6" dir="rtl">
      <div className="mb-6">
        <h3 className="text-white font-semibold text-base">שלבי פייפליין</h3>
        <p className="text-[#8888b0] text-xs mt-0.5">מספר לידים ושווי כולל לכל שלב</p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={pipelineData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barGap={4}>
          <XAxis
            dataKey="stage"
            tick={{ fill: "#8888b0", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval={0}
            tickFormatter={(val: string) => hebrewStages[val] ?? val}
          />
          <YAxis tick={{ fill: "#7878a8", fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)", radius: 6 }} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={32}>
            {pipelineData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} fillOpacity={0.85} />
            ))}
          </Bar>
          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={32} fill="#6366f1" fillOpacity={0.25} />
        </BarChart>
      </ResponsiveContainer>

      {/* סיכום שלבים */}
      <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/5">
        {pipelineData.map((item, i) => (
          <div key={item.stage} className="text-center">
            <div className="w-full h-1 rounded-full mb-2" style={{ backgroundColor: barColors[i] }} />
            <p className="text-lg font-bold text-white">{item.count}</p>
            <p className="text-[10px] text-[#7878a8] leading-tight mt-0.5">
              {hebrewStages[item.stage]?.split(" ")[0] ?? item.stage.split(" ")[0]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
