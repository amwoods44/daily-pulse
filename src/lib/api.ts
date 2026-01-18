import type { DailyBriefing, Action, ActionResult } from "@/types";

const API_BASE = "/api";

/**
 * Fetch the daily briefing data
 */
export async function fetchBriefing(): Promise<DailyBriefing> {
  const response = await fetch(`${API_BASE}/briefing`);

  if (!response.ok) {
    throw new Error("Failed to fetch briefing");
  }

  return response.json();
}

/**
 * Execute an action (complete task, snooze, etc.)
 */
export async function executeAction(action: Action): Promise<ActionResult> {
  const response = await fetch(`${API_BASE}/actions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(action),
  });

  if (!response.ok) {
    throw new Error("Failed to execute action");
  }

  return response.json();
}

/**
 * Quick action helpers
 */
export const actions = {
  completeTask: (taskId: string) =>
    executeAction({ type: "complete_task", itemId: taskId, itemType: "task" }),

  snoozeItem: (itemId: string, itemType: string, snoozeUntil?: string) =>
    executeAction({
      type: "snooze_item",
      itemId,
      itemType,
      payload: { snoozeUntil },
    }),

  dismissItem: (itemId: string, itemType: string) =>
    executeAction({ type: "dismiss_item", itemId, itemType }),

  sendReply: (emailId: string, content: string) =>
    executeAction({
      type: "send_reply",
      itemId: emailId,
      itemType: "email",
      payload: { content },
    }),

  openDraft: (emailId: string) =>
    executeAction({ type: "open_draft", itemId: emailId, itemType: "email" }),

  completeHabit: (habitId: string) =>
    executeAction({
      type: "complete_habit",
      itemId: habitId,
      itemType: "habit",
    }),

  updateMileage: (vehicleId: string, mileage: number) =>
    executeAction({
      type: "update_mileage",
      itemId: vehicleId,
      itemType: "vehicle",
      payload: { mileage },
    }),

  markBillPaid: (billId: string) =>
    executeAction({
      type: "mark_bill_paid",
      itemId: billId,
      itemType: "bill",
    }),

  logContact: (relationshipId: string, contactType: string) =>
    executeAction({
      type: "log_contact",
      itemId: relationshipId,
      itemType: "relationship",
      payload: { contactType },
    }),
};
