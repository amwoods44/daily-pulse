import type {
  PulseScore,
  PulseScoreBreakdown,
  ScoreComponent,
  TrackedItem,
  Relationship,
  HealthData,
  Habit,
  HabitCompletion,
  TrackedDocument,
  Vehicle,
  Bill,
} from "@/types";

// Score weights (total = 100)
const WEIGHTS = {
  responsiveness: 40, // Replying to people, following up
  commitments: 25, // Tasks, deadlines, promises kept
  relationships: 20, // Maintaining relationships
  health: 10, // Sleep, activity, wellness
  lifeAdmin: 5, // Documents, bills, vehicles
};

interface ScoreInput {
  userId: string;
  date: Date;

  // Items
  trackedItems: TrackedItem[];
  relationships: Relationship[];
  habits: { habit: Habit; completions: HabitCompletion[] }[];
  healthData?: HealthData;
  documents: TrackedDocument[];
  vehicles: Vehicle[];
  bills: Bill[];

  // Settings
  vipEmails: string[];
  streakThreshold: number;
}

/**
 * Calculate the daily Pulse Score
 */
export function calculatePulseScore(input: ScoreInput): PulseScore {
  const breakdown: PulseScoreBreakdown = {
    responsiveness: calculateResponsiveness(input),
    commitments: calculateCommitments(input),
    relationships: calculateRelationships(input),
    health: calculateHealth(input),
    lifeAdmin: calculateLifeAdmin(input),
  };

  const total = Object.values(breakdown).reduce(
    (sum, component) => sum + component.score,
    0
  );

  // Calculate streak
  const streakDay = calculateStreakDay(total, input.streakThreshold);

  return {
    userId: input.userId,
    date: input.date.toISOString().split("T")[0],
    total: Math.round(total),
    breakdown,
    streakDay,
    calculatedAt: new Date(),
  };
}

/**
 * Responsiveness Score (40 points max)
 * - VIP emails waiting = high penalty
 * - Emails waiting > 24h = penalty
 * - Quick responses = bonus
 */
function calculateResponsiveness(input: ScoreInput): ScoreComponent {
  const maxScore = WEIGHTS.responsiveness;
  let score = maxScore;
  const details: string[] = [];

  const emails = input.trackedItems.filter(
    (i) => i.type === "email" && i.status === "pending"
  );

  // VIP emails waiting (major penalty)
  const vipWaiting = emails.filter((e) =>
    input.vipEmails.includes(e.fromEmail || "")
  );
  if (vipWaiting.length > 0) {
    const penalty = vipWaiting.length * 8;
    score -= penalty;
    details.push(`${vipWaiting.length} VIP email(s) need response`);
  }

  // Emails waiting > 2 days (penalty per email)
  const oldEmails = emails.filter(
    (e) => (e.daysWaiting || 0) >= 2 && !input.vipEmails.includes(e.fromEmail || "")
  );
  if (oldEmails.length > 0) {
    const penalty = Math.min(oldEmails.length * 3, 15);
    score -= penalty;
    details.push(`${oldEmails.length} email(s) waiting 2+ days`);
  }

  // Emails waiting 1 day (small penalty)
  const recentEmails = emails.filter((e) => (e.daysWaiting || 0) === 1);
  if (recentEmails.length > 0) {
    const penalty = Math.min(recentEmails.length * 1.5, 6);
    score -= penalty;
    details.push(`${recentEmails.length} email(s) from yesterday`);
  }

  // Follow-ups waiting
  const followups = input.trackedItems.filter(
    (i) => i.type === "followup" && i.status === "pending"
  );
  if (followups.length > 0) {
    const penalty = Math.min(followups.length * 2, 8);
    score -= penalty;
    details.push(`${followups.length} follow-up(s) needed`);
  }

  // Bonus for quick responses (responded today)
  // This would need tracking of sent emails
  // For now, give partial credit if inbox is clear
  if (emails.length === 0) {
    score = Math.min(score + 5, maxScore);
    details.push("Inbox zero - great responsiveness!");
  }

  return {
    score: Math.max(0, Math.round(score)),
    maxScore,
    details,
  };
}

/**
 * Commitments Score (25 points max)
 * - Overdue tasks = penalty
 * - Broken commitments = major penalty
 * - Tasks completed on time = bonus
 */
function calculateCommitments(input: ScoreInput): ScoreComponent {
  const maxScore = WEIGHTS.commitments;
  let score = maxScore;
  const details: string[] = [];

  const today = input.date;
  today.setHours(0, 0, 0, 0);

  const tasks = input.trackedItems.filter((i) => i.type === "task");
  const commitments = input.trackedItems.filter((i) => i.type === "commitment");

  // Overdue tasks
  const overdueTasks = tasks.filter(
    (t) => t.status === "pending" && t.dueDate && new Date(t.dueDate) < today
  );
  if (overdueTasks.length > 0) {
    const penalty = Math.min(overdueTasks.length * 3, 12);
    score -= penalty;
    details.push(`${overdueTasks.length} overdue task(s)`);
  }

  // Broken commitments (overdue or missed)
  const brokenCommitments = commitments.filter(
    (c) => c.status === "pending" && c.dueDate && new Date(c.dueDate) < today
  );
  if (brokenCommitments.length > 0) {
    const penalty = brokenCommitments.length * 5;
    score -= penalty;
    details.push(`${brokenCommitments.length} missed commitment(s)`);
  }

  // Tasks due today but not done
  const dueToday = tasks.filter(
    (t) =>
      t.status === "pending" &&
      t.dueDate &&
      new Date(t.dueDate).toDateString() === today.toDateString()
  );
  if (dueToday.length > 0) {
    details.push(`${dueToday.length} task(s) due today`);
  }

  // Completed tasks (bonus)
  const completedToday = tasks.filter(
    (t) =>
      t.status === "completed" &&
      t.completedAt &&
      new Date(t.completedAt).toDateString() === today.toDateString()
  );
  if (completedToday.length > 0) {
    const bonus = Math.min(completedToday.length * 1, 5);
    score = Math.min(score + bonus, maxScore);
    details.push(`${completedToday.length} task(s) completed today`);
  }

  // No overdue items bonus
  if (overdueTasks.length === 0 && brokenCommitments.length === 0) {
    score = Math.min(score + 2, maxScore);
    details.push("All commitments on track");
  }

  return {
    score: Math.max(0, Math.round(score)),
    maxScore,
    details,
  };
}

/**
 * Relationships Score (20 points max)
 * - Overdue relationship check-ins = penalty
 * - Recent meaningful contacts = bonus
 * - Missed birthdays = major penalty
 */
function calculateRelationships(input: ScoreInput): ScoreComponent {
  const maxScore = WEIGHTS.relationships;
  let score = maxScore;
  const details: string[] = [];

  const overdueRelationships = input.relationships.filter((r) => r.isOverdue);

  // Overdue family/close relationships (major penalty)
  const overdueFamilyClose = overdueRelationships.filter(
    (r) => r.tier === "family" || r.tier === "close"
  );
  if (overdueFamilyClose.length > 0) {
    const penalty = overdueFamilyClose.length * 4;
    score -= penalty;
    details.push(
      `${overdueFamilyClose.length} close relationship(s) need attention`
    );
  }

  // Overdue professional relationships (smaller penalty)
  const overdueProfessional = overdueRelationships.filter(
    (r) => r.tier === "professional"
  );
  if (overdueProfessional.length > 0) {
    const penalty = Math.min(overdueProfessional.length * 2, 6);
    score -= penalty;
    details.push(
      `${overdueProfessional.length} professional contact(s) overdue`
    );
  }

  // Check for missed birthdays (today or yesterday)
  const today = input.date;
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const missedBirthdays = input.relationships.filter((r) => {
    if (!r.birthday) return false;
    const [month, day] = r.birthday.split("-").map(Number);
    const birthdayThisYear = new Date(today.getFullYear(), month - 1, day);
    return (
      birthdayThisYear.toDateString() === yesterday.toDateString() ||
      birthdayThisYear.toDateString() === today.toDateString()
    );
  });
  if (missedBirthdays.length > 0) {
    // Only penalize if no contact logged
    const missedWithoutContact = missedBirthdays.filter(
      (r) => !r.lastContactAt || daysSince(r.lastContactAt) > 0
    );
    if (missedWithoutContact.length > 0) {
      const penalty = missedWithoutContact.length * 5;
      score -= penalty;
      details.push(`${missedWithoutContact.length} birthday(s) to acknowledge`);
    }
  }

  // Healthy relationships bonus
  const healthyRelationships = input.relationships.filter(
    (r) => r.healthScore >= 4
  );
  if (healthyRelationships.length > 5) {
    score = Math.min(score + 3, maxScore);
    details.push("Strong relationship network");
  }

  return {
    score: Math.max(0, Math.round(score)),
    maxScore,
    details,
  };
}

/**
 * Health Score (10 points max)
 * - Sleep score affects daily score
 * - Activity level affects score
 * - Habits completion affects score
 */
function calculateHealth(input: ScoreInput): ScoreComponent {
  const maxScore = WEIGHTS.health;
  let score = maxScore;
  const details: string[] = [];

  if (input.healthData) {
    const health = input.healthData;

    // Sleep score (0-100 maps to 0-4 points)
    if (health.sleepScore !== undefined) {
      const sleepPoints = (health.sleepScore / 100) * 4;
      if (health.sleepScore >= 80) {
        details.push(`Great sleep: ${health.sleepScore}`);
      } else if (health.sleepScore >= 60) {
        score -= (4 - sleepPoints);
        details.push(`Sleep score: ${health.sleepScore}`);
      } else {
        score -= (4 - sleepPoints);
        details.push(`Poor sleep: ${health.sleepScore}`);
      }
    }

    // Readiness score
    if (health.readinessScore !== undefined) {
      if (health.readinessScore >= 80) {
        details.push(`High readiness: ${health.readinessScore}`);
      } else if (health.readinessScore < 60) {
        score -= 2;
        details.push(`Low readiness: ${health.readinessScore}`);
      }
    }

    // Activity (steps)
    if (health.steps !== undefined) {
      if (health.steps >= 10000) {
        score = Math.min(score + 1, maxScore);
        details.push(`Great activity: ${health.steps.toLocaleString()} steps`);
      } else if (health.steps < 5000) {
        score -= 1;
        details.push(`Low activity: ${health.steps.toLocaleString()} steps`);
      }
    }
  } else {
    // No health data connected - neutral
    score = maxScore * 0.7;
    details.push("Connect health apps for personalized scoring");
  }

  // Habits affect health score
  const todayStr = input.date.toISOString().split("T")[0];
  const healthHabits = input.habits.filter(
    (h) =>
      h.habit.affectsScore &&
      h.habit.isActive &&
      shouldCompleteToday(h.habit, input.date)
  );

  if (healthHabits.length > 0) {
    const completedToday = healthHabits.filter((h) =>
      h.completions.some((c) => c.date === todayStr)
    );
    const completionRate = completedToday.length / healthHabits.length;

    if (completionRate === 1) {
      score = Math.min(score + 2, maxScore);
      details.push("All habits complete!");
    } else if (completionRate < 0.5) {
      score -= 1;
      details.push(
        `${completedToday.length}/${healthHabits.length} habits done`
      );
    }
  }

  return {
    score: Math.max(0, Math.round(score)),
    maxScore,
    details,
  };
}

/**
 * Life Admin Score (5 points max)
 * - Expired documents = penalty
 * - Overdue bills = penalty
 * - Vehicle maintenance overdue = penalty
 */
function calculateLifeAdmin(input: ScoreInput): ScoreComponent {
  const maxScore = WEIGHTS.lifeAdmin;
  let score = maxScore;
  const details: string[] = [];

  // Expired documents
  const expiredDocs = input.documents.filter((d) => d.isExpired);
  if (expiredDocs.length > 0) {
    score -= Math.min(expiredDocs.length * 2, 3);
    details.push(`${expiredDocs.length} expired document(s)`);
  }

  // Expiring soon
  const expiringSoon = input.documents.filter(
    (d) =>
      d.isExpiringSoon &&
      !d.isExpired &&
      (d.daysUntilExpiry || 30) <= 7
  );
  if (expiringSoon.length > 0) {
    score -= 1;
    details.push(`${expiringSoon.length} document(s) expiring soon`);
  }

  // Overdue bills
  const overdueBills = input.bills.filter(
    (b) => !b.isPaid && b.daysUntilDue < 0
  );
  if (overdueBills.length > 0) {
    score -= Math.min(overdueBills.length * 2, 3);
    details.push(`${overdueBills.length} overdue bill(s)`);
  }

  // Vehicle alerts
  const urgentVehicleAlerts = input.vehicles.flatMap((v) =>
    v.alerts.filter((a) => a.severity === "urgent" || a.severity === "overdue")
  );
  if (urgentVehicleAlerts.length > 0) {
    score -= Math.min(urgentVehicleAlerts.length, 2);
    details.push(`${urgentVehicleAlerts.length} vehicle alert(s)`);
  }

  // Bonus for everything on track
  if (
    expiredDocs.length === 0 &&
    overdueBills.length === 0 &&
    urgentVehicleAlerts.length === 0
  ) {
    score = Math.min(score + 1, maxScore);
    details.push("Life admin on track");
  }

  return {
    score: Math.max(0, Math.round(score)),
    maxScore,
    details,
  };
}

/**
 * Calculate streak day (consecutive days at/above threshold)
 */
function calculateStreakDay(
  todayScore: number,
  threshold: number
): number {
  // TODO: Query historical scores from database
  // For now, return mock value
  if (todayScore >= threshold) {
    return 12; // Mock streak
  }
  return 0;
}

// Helper functions
function daysSince(date: Date | string): number {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
}

function shouldCompleteToday(habit: Habit, date: Date): boolean {
  const dayOfWeek = date.getDay();

  switch (habit.frequency) {
    case "daily":
      return true;
    case "weekdays":
      return dayOfWeek >= 1 && dayOfWeek <= 5;
    case "weekends":
      return dayOfWeek === 0 || dayOfWeek === 6;
    case "custom":
      return habit.customDays?.includes(dayOfWeek) ?? false;
    case "weekly":
      // Assume weekly habits are due on the first custom day, or Monday
      const targetDay = habit.customDays?.[0] ?? 1;
      return dayOfWeek === targetDay;
    default:
      return false;
  }
}

/**
 * Get score color based on value
 */
export function getScoreColor(score: number): string {
  if (score >= 90) return "var(--color-score-excellent)";
  if (score >= 75) return "var(--color-score-good)";
  if (score >= 60) return "var(--color-score-okay)";
  if (score >= 40) return "var(--color-score-poor)";
  return "var(--color-score-critical)";
}

/**
 * Get score label based on value
 */
export function getScoreLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Fair";
  if (score >= 40) return "Needs Work";
  return "Critical";
}
