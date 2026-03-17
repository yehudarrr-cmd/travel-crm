import { LeadsTable } from "@/components/leads/LeadsTable";
import { statusConfig } from "@/lib/utils";
import { mockLeads } from "@/lib/mock-data";

export default function LeadsPage() {
  const statusCounts = Object.entries(statusConfig).map(([key, cfg]) => ({
    key,
    label: cfg.label,
    count: mockLeads.filter((l) => l.status === key).length,
    color: cfg.color,
    bg: cfg.bg,
  }));

  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">לידים</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">
            {mockLeads.length} לידים בסך הכל בכל השלבים
          </p>
        </div>
      </div>

      {/* כפתורי סינון לפי סטטוס */}
      <div className="flex items-center gap-2 flex-wrap">
        <button className="h-8 px-4 text-xs font-medium text-white bg-indigo-500/20 border border-indigo-500/30 rounded-full">
          הכל ({mockLeads.length})
        </button>
        {statusCounts.map(({ key, label, count, color, bg }) => (
          count > 0 && (
            <button
              key={key}
              className={`h-8 px-3 text-xs font-medium rounded-full border transition-all hover:opacity-80 ${bg} ${color}`}
            >
              {label} ({count})
            </button>
          )
        ))}
      </div>

      <LeadsTable />
    </div>
  );
}
