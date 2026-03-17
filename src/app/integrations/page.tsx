import { Check, ExternalLink } from "lucide-react";

const integrations = [
  { name: "WhatsApp Business", description: "שלח וקבל הודעות ישירות מהלידים", icon: "💬", connected: true, category: "הודעות", color: "from-emerald-500/20 to-green-500/20 border-emerald-500/20" },
  { name: "Telegram", description: "התחבר עם לקוחות דרך בוט טלגרם", icon: "✈️", connected: true, category: "הודעות", color: "from-sky-500/20 to-blue-500/20 border-sky-500/20" },
  { name: "Gmail", description: "סנכרן אימיילים ושלח הצעות דרך Gmail", icon: "📧", connected: false, category: "אימייל", color: "from-rose-500/10 to-red-500/10 border-white/5" },
  { name: "Amadeus GDS", description: "חיפוש וסגירת טיסות בזמן אמת", icon: "🛫", connected: false, category: "טיסות", color: "from-violet-500/10 to-purple-500/10 border-white/5" },
  { name: "Booking.com", description: "זמינות מחירי מלונות בזמן אמת", icon: "🏨", connected: true, category: "מלונות", color: "from-blue-500/20 to-indigo-500/20 border-blue-500/20" },
  { name: "Stripe", description: "קבל תשלומים ושלח חשבוניות", icon: "💳", connected: false, category: "תשלומים", color: "from-violet-500/10 to-indigo-500/10 border-white/5" },
  { name: "Google Calendar", description: "סנכרן טיולים ומשימות מעקב", icon: "📅", connected: true, category: "פרודוקטיביות", color: "from-sky-500/20 to-cyan-500/20 border-sky-500/20" },
  { name: "Zapier", description: "אוטומציה עם 5,000+ אפליקציות", icon: "⚡", connected: false, category: "אוטומציה", color: "from-amber-500/10 to-orange-500/10 border-white/5" },
];

export default function IntegrationsPage() {
  const connected = integrations.filter((i) => i.connected).length;

  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">אינטגרציות</h1>
          <p className="text-[#8888b0] text-sm mt-0.5">{connected} מתוך {integrations.length} אינטגרציות מחוברות</p>
        </div>
      </div>

      {/* פרוגרס */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-indigo-400">{Math.round((connected / integrations.length) * 100)}%</span>
          <span className="text-sm text-white font-medium">התקדמות הגדרה</span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full gradient-primary rounded-full transition-all" style={{ width: `${(connected / integrations.length) * 100}%` }} />
        </div>
        <p className="text-xs text-[#8888b0] mt-2 text-right">חבר את כל האינטגרציות לקבלת הפוטנציאל המלא של TravelCRM</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {integrations.map((integration) => (
          <div key={integration.name} className={`glass rounded-2xl p-5 border bg-gradient-to-br ${integration.color} transition-all hover:scale-[1.02]`}>
            <div className="flex items-start justify-between mb-4">
              <div className="text-2xl">{integration.icon}</div>
              {integration.connected ? (
                <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/15 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  <Check className="w-2.5 h-2.5" />
                  מחובר
                </div>
              ) : (
                <div className="text-[10px] font-semibold text-[#8888b0] bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">לא מחובר</div>
              )}
            </div>
            <h3 className="text-sm font-semibold text-white mb-1 text-right">{integration.name}</h3>
            <p className="text-[11px] text-[#9898bc] leading-snug mb-4 text-right">{integration.description}</p>
            <div className="flex items-center justify-between">
              <button className="flex items-center gap-1 text-[11px] font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                <ExternalLink className="w-3 h-3" />
                {integration.connected ? "נהל" : "חבר"}
              </button>
              <span className="text-[10px] text-[#7878a8] bg-white/5 px-2 py-0.5 rounded-full">{integration.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
