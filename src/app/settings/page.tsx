import { User, Bell, Shield, Palette, Globe, CreditCard } from "lucide-react";

const sections = [
  { icon: User, label: "פרופיל", description: "פרטים אישיים והעדפות" },
  { icon: Bell, label: "התראות", description: "הגדר התראות ותזכורות" },
  { icon: Shield, label: "אבטחה", description: "סיסמה, 2FA ובקרת גישה" },
  { icon: Palette, label: "מראה", description: "ערכת צבעים והצגה" },
  { icon: Globe, label: "שפה ואזור", description: "לוקאל, מטבע ואזור זמן" },
  { icon: CreditCard, label: "חיוב", description: "מנוי ואמצעי תשלום" },
];

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[900px]" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">הגדרות</h1>
        <p className="text-[#8888b0] text-sm mt-0.5">נהל את החשבון וההעדפות שלך</p>
      </div>

      {/* פרטי חשבון */}
      <div className="glass rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-white mb-5">פרטי חשבון</h2>
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white flex-shrink-0">
            ?
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {[
              { label: "שם פרטי", value: "" },
              { label: "שם משפחה", value: "" },
              { label: "אימייל", value: "" },
              { label: "טלפון", value: "" },
              { label: "תפקיד", value: "" },
              { label: "סוכנות", value: "" },
            ].map(({ label, value }) => (
              <div key={label}>
                <label className="text-[10px] text-[#7878a8] uppercase tracking-wider block mb-1.5">{label}</label>
                <input
                  defaultValue={value}
                  className="w-full h-9 px-3 bg-white/5 border border-white/5 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all text-right"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-start mt-5">
          <button className="h-9 px-5 text-sm text-white gradient-primary rounded-xl hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20">
            שמור שינויים
          </button>
        </div>
      </div>

      {/* הגדרות נוספות */}
      <div className="grid grid-cols-2 gap-4">
        {sections.map(({ icon: Icon, label, description }) => (
          <button key={label} className="glass rounded-2xl p-4 text-right hover:border-white/10 transition-all group flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors">
              <Icon className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white text-right">{label}</p>
              <p className="text-xs text-[#8888b0] text-right">{description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
