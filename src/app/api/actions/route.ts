import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import type { Action, ActionResult } from "@/types";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const action: Action = await request.json();

  // TODO: Implement actual action handlers
  const result = await handleAction(action, session.user.id as string);

  return NextResponse.json(result);
}

async function handleAction(
  action: Action,
  userId: string
): Promise<ActionResult> {
  switch (action.type) {
    case "complete_task":
      // TODO: Mark task complete in Google Tasks or database
      return {
        success: true,
        message: "Task marked as complete",
      };

    case "snooze_item":
      // TODO: Update snooze in database
      const snoozeUntil = action.payload?.snoozeUntil as string;
      return {
        success: true,
        message: `Snoozed until ${snoozeUntil || "tomorrow"}`,
      };

    case "dismiss_item":
      // TODO: Mark as dismissed in database
      return {
        success: true,
        message: "Item dismissed",
      };

    case "send_reply":
      // TODO: Send email via Gmail API
      return {
        success: true,
        message: "Reply sent",
      };

    case "open_draft":
      // TODO: Create Gmail draft and return URL
      return {
        success: true,
        message: "Draft created",
      };

    case "join_meeting":
      // Meeting links are handled client-side
      return {
        success: true,
        message: "Opening meeting",
      };

    case "complete_habit":
      // TODO: Record habit completion in database
      return {
        success: true,
        message: "Habit completed",
      };

    case "update_mileage":
      // TODO: Update vehicle mileage in database
      const mileage = action.payload?.mileage as number;
      return {
        success: true,
        message: `Mileage updated to ${mileage}`,
      };

    case "mark_bill_paid":
      // TODO: Update bill status in database
      return {
        success: true,
        message: "Bill marked as paid",
      };

    case "log_contact":
      // TODO: Log contact in relationship tracking
      return {
        success: true,
        message: "Contact logged",
      };

    default:
      return {
        success: false,
        error: `Unknown action type: ${action.type}`,
      };
  }
}
