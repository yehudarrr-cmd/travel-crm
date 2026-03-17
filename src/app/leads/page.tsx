import { LeadsTable } from "@/components/leads/LeadsTable";

export default function LeadsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1600px]" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-white">לידים</h1>
        <p className="text-[#8888b0] text-sm mt-0.5">ניהול כל הלידים שלך</p>
      </div>
      <LeadsTable />
    </div>
  );
}
