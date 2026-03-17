import { Zap, Plus, Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

const automations = [
  {
    id: "1",
    name: "ברוכים הבאים ללידים חדשים",
    description: "שלח הודעת וואטסאפ ברכה כשנוצר ליד חדש",
    trigger: "ליד חדש נוצר",
    action: "שלח וואטסאפ",
    active: true,
    runs: 47,
    lastRun: "לפני 2ש",
  },
  {
    id: "2",
    name: "מעקב אחרי הצעה",
    description: "תזכיר לסוכן לעקוב 48 שעות לאחר שליחת הצעה ללא תגובה",
    trigger: "הצעה נשלחה + 48ש ללא תגובה",
    action: "צור משימה",
    active: true,
    runs: 22,
    lastRun: "לפני 5ש",
  },
  {
    id: "3",
    name: "תזכורת לפני יציאה",
    description: "שלח פרטי טיול ואנשי קשר לחירום 3 ימים לפני היציאה",
    trigger: "3 ימים לפני יציאה",
    action: "שלח אימייל + וואטסאפ",
    active: true,
    runs: 31,
    lastRun: "לפני יום",
  },
  {
    id: "4",
    name: "בקשת ביקורת לאחר טיול",
    description: "בקש מלקוחות ביקורת 2 ימים לאחר חזרה",
    trigger: "יומיים אחרי חזרה",
    action: "שלח וואטסאפ",
    active: false,
    runs: 8,
    lastRun: "לפני 5 ימים",
  },
];

export default function AutomationsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1000px]" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">אוטומציות</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">
            {automations.filter((a) => a.active).length} אוטומציות פעילות
          </p>
        </div>
        <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 shadow-lg shadow-indigo-500/20">
          <Plus className="w-3.5 h-3.5" /> אוטומציה חדשה
        </button>
      </div>

      <div className="space-y-3">
        {automations.map((automation) => (
          <div key={automation.id} className={cn("glass rounded-2xl p-5 transition-all hover:border-white/10", !automation.active && "opacity-70")}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3 flex-shrink-0">
                <button className={cn(
                  "w-9 h-9 flex items-center justify-center rounded-xl border transition-all",
                  automation.active
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20"
                    : "bg-white/5 border-white/8 text-[#8888b0] hover:bg-white/8"
                )}>
                  {automation.active ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <div className="text-left">
                  <p className="text-xs font-bold text-white">{automation.runs} הרצות</p>
                  <p className="text-[10px] text-[#7878a8]">אחרון: {automation.lastRun}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-right">
                  <h3 className="text-sm font-semibold text-white">{automation.name}</h3>
                  <p className="text-xs text-[#9898bc] mt-0.5">{automation.description}</p>
                  <div className="flex items-center gap-4 mt-3 justify-end">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                        {automation.action}
                      </span>
                      <span className="text-[10px] text-[#7878a8] uppercase tracking-wider">פעולה</span>
                    </div>
                    <span className="text-[#6b6b9a]">←</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium text-[#b0b0cc] bg-white/5 px-2 py-0.5 rounded-full border border-white/8">
                        {automation.trigger}
                      </span>
                      <span className="text-[10px] text-[#7878a8] uppercase tracking-wider">טריגר</span>
                    </div>
                  </div>
                </div>
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                  automation.active ? "bg-indigo-500/15 border border-indigo-500/20" : "bg-white/5 border border-white/8"
                )}>
                  <Zap className={cn("w-4 h-4", automation.active ? "text-indigo-400" : "text-[#8888b0]")} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
