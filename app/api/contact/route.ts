import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactBody = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  /** Honeypot — real users never fill this */
  company?: string;
};

// Best-effort in-memory rate limit (resets on cold start — acceptable here)
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const digits = (v: string) => v.replace(/\D/g, "");

export async function POST(req: Request) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: pretend success, do nothing
  if (body.company && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const service = (body.service ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2)
    return NextResponse.json(
      { ok: false, error: "Please enter your name.", field: "name" },
      { status: 400 },
    );
  if (digits(phone).length < 10)
    return NextResponse.json(
      {
        ok: false,
        error: "A valid phone number with at least 10 digits is required.",
        field: "phone",
      },
      { status: 400 },
    );
  if (email && !isEmail(email))
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address.", field: "email" },
      { status: 400 },
    );
  if (message.length < 10)
    return NextResponse.json(
      {
        ok: false,
        error: "Please add a message of at least 10 characters.",
        field: "message",
      },
      { status: 400 },
    );

  // TODO: wire to email/CRM (e.g. Resend) — credentials not configured
  console.log(
    "[contact] new lead:",
    JSON.stringify({
      name,
      phone,
      email,
      service,
      message,
      receivedAt: new Date().toISOString(),
      ip,
    }),
  );

  return NextResponse.json({ ok: true });
}
