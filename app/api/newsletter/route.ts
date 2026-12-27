import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }
  const { email, consent } = body as { email?: unknown; consent?: unknown };
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || consent !== true) {
    return NextResponse.json({ message: "A valid email address and consent are required." }, { status: 400 });
  }

  if (!process.env.NEWSLETTER_PROVIDER_URL || !process.env.NEWSLETTER_PROVIDER_KEY) {
    return NextResponse.json({ message: "Subscriptions are not configured yet." }, { status: 503 });
  }

  return NextResponse.json({ message: "Subscription service is configured, but no provider adapter is installed." }, { status: 501 });
}
