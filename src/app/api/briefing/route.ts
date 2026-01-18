import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { mockBriefing } from "@/lib/mock-data";

export async function GET() {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Replace with actual data fetching from:
  // - Google Calendar API
  // - Gmail API
  // - Google Tasks API
  // - Oura API
  // - Plaid API
  // - Weather API
  // - Sports API
  // - Database for user settings, relationships, vehicles, etc.

  // For now, return mock data
  const briefing = {
    ...mockBriefing,
    user: {
      name: session.user.name || "User",
      email: session.user.email || "",
    },
    generatedAt: new Date(),
  };

  return NextResponse.json(briefing);
}
