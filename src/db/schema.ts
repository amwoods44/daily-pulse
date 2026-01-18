import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
  real,
  json,
  primaryKey,
  index,
} from "drizzle-orm/pg-core";

// ============================================================================
// AUTH TABLES (NextAuth.js compatible)
// ============================================================================

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  timezone: text("timezone").default("America/Chicago"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
});

export const accounts = pgTable(
  "accounts",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    primaryKey({ columns: [account.provider, account.providerAccountId] }),
  ]
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => [primaryKey({ columns: [vt.identifier, vt.token] })]
);

// ============================================================================
// USER SETTINGS
// ============================================================================

export const userSettings = pgTable("user_settings", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),

  // Notifications
  morningBriefingTime: text("morning_briefing_time").default("06:45"),
  eveningSummaryTime: text("evening_summary_time"),
  enablePushNotifications: boolean("enable_push_notifications").default(true),
  enableEmailFallback: boolean("enable_email_fallback").default(false),
  quietHoursStart: text("quiet_hours_start"),
  quietHoursEnd: text("quiet_hours_end"),

  // Productivity
  productivityMode: text("productivity_mode").default("balanced"),

  // Sections
  sectionOrder: json("section_order").$type<string[]>().default([
    "score",
    "summary",
    "calendar",
    "people",
    "tasks",
    "health",
    "finance",
    "habits",
    "lifestyle",
  ]),
  hiddenSections: json("hidden_sections").$type<string[]>().default([]),

  // Score
  streakThreshold: integer("streak_threshold").default(80),

  // Lifestyle
  weatherLocation: text("weather_location"),
  mlbTeams: json("mlb_teams").$type<string[]>().default([]),
  vipEmails: json("vip_emails").$type<string[]>().default([]),

  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
});

// ============================================================================
// PULSE SCORE
// ============================================================================

export const pulseScores = pgTable(
  "pulse_scores",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    date: text("date").notNull(), // YYYY-MM-DD
    total: integer("total").notNull(),
    breakdown: json("breakdown").$type<{
      responsiveness: { score: number; maxScore: number; details: string[] };
      commitments: { score: number; maxScore: number; details: string[] };
      relationships: { score: number; maxScore: number; details: string[] };
      health: { score: number; maxScore: number; details: string[] };
      lifeAdmin: { score: number; maxScore: number; details: string[] };
    }>(),
    streakDay: integer("streak_day").default(0),
    calculatedAt: timestamp("calculated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.date] }),
    index("pulse_scores_user_date_idx").on(table.userId, table.date),
  ]
);

// ============================================================================
// TRACKED ITEMS (Emails, Tasks, Commitments, Follow-ups)
// ============================================================================

export const trackedItems = pgTable(
  "tracked_items",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(), // email, task, commitment, followup
    title: text("title").notNull(),
    description: text("description"),
    source: text("source"), // gmail thread id, etc.
    sourceUrl: text("source_url"),
    dueDate: timestamp("due_date", { mode: "date" }),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
    status: text("status").default("pending"), // pending, snoozed, completed, dismissed
    snoozeCount: integer("snooze_count").default(0),
    snoozeUntil: timestamp("snooze_until", { mode: "date" }),
    completedAt: timestamp("completed_at", { mode: "date" }),

    // Email-specific
    fromName: text("from_name"),
    fromEmail: text("from_email"),

    // Commitment-specific
    madeToName: text("made_to_name"),
    madeToEmail: text("made_to_email"),

    // AI-generated
    aiSummary: text("ai_summary"),
    aiDraftReply: text("ai_draft_reply"),

    // Scoring
    urgencyLevel: text("urgency_level").default("normal"),
    pointsAtStake: integer("points_at_stake").default(0),
  },
  (table) => [
    index("tracked_items_user_status_idx").on(table.userId, table.status),
    index("tracked_items_user_type_idx").on(table.userId, table.type),
  ]
);

// ============================================================================
// RELATIONSHIPS
// ============================================================================

export const relationships = pgTable(
  "relationships",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    email: text("email"),
    phone: text("phone"),
    tier: text("tier").default("other"), // family, close, professional, other
    expectedFrequencyDays: integer("expected_frequency_days").default(30),
    lastContactAt: timestamp("last_contact_at", { mode: "date" }),
    lastContactType: text("last_contact_type"),
    notes: text("notes"),
    birthday: text("birthday"), // MM-DD

    // AI-remembered details
    personalDetails: json("personal_details").$type<string[]>().default([]),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [index("relationships_user_idx").on(table.userId)]
);

// ============================================================================
// VEHICLES
// ============================================================================

export const vehicles = pgTable(
  "vehicles",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    make: text("make").notNull(),
    model: text("model").notNull(),
    year: integer("year").notNull(),
    color: text("color"),
    licensePlate: text("license_plate"),
    vin: text("vin"),

    // Mileage
    currentMileage: integer("current_mileage").default(0),
    mileageUpdatedAt: timestamp("mileage_updated_at", { mode: "date" }),
    averageMilesPerMonth: integer("average_miles_per_month"),

    // Oil change
    oilChangeIntervalMiles: integer("oil_change_interval_miles").default(5000),
    oilChangeIntervalMonths: integer("oil_change_interval_months").default(6),
    lastOilChangeMiles: integer("last_oil_change_miles"),
    lastOilChangeDate: timestamp("last_oil_change_date", { mode: "date" }),

    // Other maintenance
    registrationDueDate: timestamp("registration_due_date", { mode: "date" }),
    insuranceDueDate: timestamp("insurance_due_date", { mode: "date" }),
    inspectionDueDate: timestamp("inspection_due_date", { mode: "date" }),

    // Tires
    tireRotationIntervalMiles: integer("tire_rotation_interval_miles"),
    lastTireRotationMiles: integer("last_tire_rotation_miles"),
    lastTireRotationDate: timestamp("last_tire_rotation_date", { mode: "date" }),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [index("vehicles_user_idx").on(table.userId)]
);

// ============================================================================
// DOCUMENTS & SUBSCRIPTIONS
// ============================================================================

export const documents = pgTable(
  "documents",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(), // passport, license, warranty, subscription, etc.
    name: text("name").notNull(),
    description: text("description"),
    issueDate: timestamp("issue_date", { mode: "date" }),
    expiresAt: timestamp("expires_at", { mode: "date" }),
    renewalReminderDays: integer("renewal_reminder_days").default(30),
    cost: real("cost"),
    recurringCost: real("recurring_cost"),
    recurringInterval: text("recurring_interval"), // monthly, yearly
    vendor: text("vendor"),
    notes: text("notes"),

    // For subscriptions
    lastUsedAt: timestamp("last_used_at", { mode: "date" }),
    usageCount: integer("usage_count").default(0),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [index("documents_user_idx").on(table.userId)]
);

// ============================================================================
// HABITS
// ============================================================================

export const habits = pgTable(
  "habits",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    emoji: text("emoji"),
    frequency: text("frequency").default("daily"), // daily, weekly, weekdays, weekends, custom
    customDays: json("custom_days").$type<number[]>(),
    targetCount: integer("target_count").default(1),

    // Streaks
    currentStreak: integer("current_streak").default(0),
    longestStreak: integer("longest_streak").default(0),
    totalCompletions: integer("total_completions").default(0),

    // Score
    affectsScore: boolean("affects_score").default(false),
    scoreMode: text("score_mode").default("bonus"), // bonus, penalty

    // Reminder
    reminderTime: text("reminder_time"),
    reminderEnabled: boolean("reminder_enabled").default(false),

    isActive: boolean("is_active").default(true),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [index("habits_user_idx").on(table.userId)]
);

export const habitCompletions = pgTable(
  "habit_completions",
  {
    id: text("id").primaryKey(),
    habitId: text("habit_id")
      .notNull()
      .references(() => habits.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    date: text("date").notNull(), // YYYY-MM-DD
    count: integer("count").default(1),
    completedAt: timestamp("completed_at", { mode: "date" }).defaultNow(),
    notes: text("notes"),
  },
  (table) => [
    index("habit_completions_habit_date_idx").on(table.habitId, table.date),
    index("habit_completions_user_date_idx").on(table.userId, table.date),
  ]
);

// ============================================================================
// HEALTH DATA
// ============================================================================

export const healthData = pgTable(
  "health_data",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    date: text("date").notNull(), // YYYY-MM-DD

    // Oura
    sleepScore: integer("sleep_score"),
    sleepDuration: integer("sleep_duration"), // minutes
    sleepEfficiency: integer("sleep_efficiency"),
    readinessScore: integer("readiness_score"),
    hrv: integer("hrv"),
    restingHeartRate: integer("resting_heart_rate"),

    // Activity
    steps: integer("steps"),
    activeCalories: integer("active_calories"),
    exerciseMinutes: integer("exercise_minutes"),
    standHours: integer("stand_hours"),

    // Weight
    weight: real("weight"),

    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.date] })]
);

// ============================================================================
// FINANCIAL ACCOUNTS (Plaid)
// ============================================================================

export const financialAccounts = pgTable(
  "financial_accounts",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    plaidItemId: text("plaid_item_id"),
    plaidAccountId: text("plaid_account_id"),
    name: text("name").notNull(),
    officialName: text("official_name"),
    type: text("type").notNull(), // checking, savings, credit, investment
    subtype: text("subtype"),
    institution: text("institution"),
    mask: text("mask"), // last 4 digits
    currentBalance: real("current_balance"),
    availableBalance: real("available_balance"),
    isHidden: boolean("is_hidden").default(false),
    lastSyncedAt: timestamp("last_synced_at", { mode: "date" }),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [index("financial_accounts_user_idx").on(table.userId)]
);

// ============================================================================
// AI MEMORY
// ============================================================================

export const aiMemory = pgTable(
  "ai_memory",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    category: text("category").notNull(), // person, pattern, preference, fact
    subject: text("subject"),
    content: text("content").notNull(),
    confidence: real("confidence").default(0.5),
    source: text("source"),

    isUserConfirmed: boolean("is_user_confirmed").default(false),
    isUserDismissed: boolean("is_user_dismissed").default(false),

    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [
    index("ai_memory_user_idx").on(table.userId),
    index("ai_memory_user_category_idx").on(table.userId, table.category),
  ]
);

// ============================================================================
// CONNECTIONS (OAuth tokens for external services)
// ============================================================================

export const connections = pgTable(
  "connections",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    provider: text("provider").notNull(), // google, oura, plaid
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    expiresAt: timestamp("expires_at", { mode: "date" }),
    scope: text("scope"),
    metadata: json("metadata").$type<Record<string, unknown>>(),
    isActive: boolean("is_active").default(true),
    lastSyncedAt: timestamp("last_synced_at", { mode: "date" }),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow(),
  },
  (table) => [
    index("connections_user_provider_idx").on(table.userId, table.provider),
  ]
);
