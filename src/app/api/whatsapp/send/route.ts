import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { phone, message } = await req.json();

  if (!phone || !message) {
    return NextResponse.json({ error: "חסרים פרטים" }, { status: 400 });
  }

  // נרמול מספר טלפון לפורמט בינלאומי
  let normalized = phone.replace(/\D/g, "");
  if (normalized.startsWith("0")) {
    normalized = "972" + normalized.slice(1);
  }

  const res = await fetch("https://wasenderapi.com/api/send-message", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.WASENDER_API_KEY}`,
    },
    body: JSON.stringify({
      to: normalized,
      message,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json({ error: data }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
