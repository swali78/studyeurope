import { NextResponse } from "next/server";

// Force this route to run on the Node.js runtime (server-side fetch to Google).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  course?: string;
  destination?: string;
  type?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = 200;

function clean(v: unknown): string {
  return typeof v === "string" ? v.trim().slice(0, MAX) : "";
}

export async function POST(req: Request) {
  let body: LeadPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Silently accept, never store.
  if (clean((body as Record<string, unknown>).company)) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: clean(body.name),
    email: clean(body.email),
    phone: clean(body.phone),
    country: clean(body.country),
    course: clean(body.course),
    destination: clean(body.destination),
    type: clean(body.type) || "Consultation",
  };

  // Validation
  if (!lead.name) {
    return NextResponse.json({ ok: false, error: "Name is required" }, { status: 422 });
  }
  if (!EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "A valid email is required" }, { status: 422 });
  }
  if (!lead.phone) {
    return NextResponse.json({ ok: false, error: "Phone is required" }, { status: 422 });
  }

  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  // If the Sheet webhook isn't configured yet, don't break the UX — log and
  // succeed so the demo keeps working. Configure the env var to go live.
  if (!webhook) {
    console.warn(
      "[leads] GOOGLE_SHEETS_WEBHOOK_URL not set — lead accepted but NOT written to Google Sheets:",
      lead.email
    );
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        submittedAt: new Date().toISOString(),
        // Optional shared secret the Apps Script can verify.
        secret: process.env.GOOGLE_SHEETS_SHARED_SECRET ?? "",
      }),
      // Apps Script can be slow on cold start.
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[leads] Sheet webhook returned", res.status, await res.text());
      return NextResponse.json(
        { ok: false, error: "Could not save your details. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[leads] Sheet webhook error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not save your details. Please try again." },
      { status: 502 }
    );
  }
}
