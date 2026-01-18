// ============================================================================
// CORE TYPES FOR DAILY PULSE
// ============================================================================

// ----------------------------------------------------------------------------
// User & Settings
// ----------------------------------------------------------------------------

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettings {
  userId: string;

  // Notifications
  morningBriefingTime: string; // "06:45"
  eveningSummaryTime?: string; // "20:00"
  enablePushNotifications: boolean;
  enableEmailFallback: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;

  // Productivity mode
  productivityMode: "gentle" | "balanced" | "focused" | "hardcore";

  // Section visibility and order
  sectionOrder: string[];
  hiddenSections: string[];

  // Score settings
  streakThreshold: number; // default 80

  // Lifestyle
  weatherLocation?: string;
  mlbTeams: string[];

  // VIPs
  vipEmails: string[];

  updatedAt: Date;
}

// ----------------------------------------------------------------------------
// Pulse Score
// ----------------------------------------------------------------------------

export interface PulseScore {
  userId: string;
  date: string; // YYYY-MM-DD
  total: number;
  breakdown: PulseScoreBreakdown;
  streakDay: number;
  calculatedAt: Date;
}

export interface PulseScoreBreakdown {
  responsiveness: ScoreComponent;
  commitments: ScoreComponent;
  relationships: ScoreComponent;
  health: ScoreComponent;
  lifeAdmin: ScoreComponent;
}

export interface ScoreComponent {
  score: number;
  maxScore: number;
  details: string[];
}

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastStreakDate?: string;
}

// ----------------------------------------------------------------------------
// Tracked Items (Emails, Tasks, Commitments)
// ----------------------------------------------------------------------------

export type TrackedItemType = "email" | "task" | "commitment" | "followup";
export type TrackedItemStatus = "pending" | "snoozed" | "completed" | "dismissed";
export type UrgencyLevel = "normal" | "attention" | "urgent" | "critical";

export interface TrackedItem {
  id: string;
  userId: string;
  type: TrackedItemType;
  title: string;
  description?: string;
  source?: string; // gmail thread id, etc.
  sourceUrl?: string;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  status: TrackedItemStatus;
  snoozeCount: number;
  snoozeUntil?: Date;
  completedAt?: Date;

  // For emails
  fromName?: string;
  fromEmail?: string;
  daysWaiting?: number;

  // For commitments
  madeToName?: string;
  madeToEmail?: string;

  // AI-generated
  aiSummary?: string;
  aiDraftReply?: string;

  // Scoring
  urgencyLevel: UrgencyLevel;
  pointsAtStake: number;
}

// ----------------------------------------------------------------------------
// Calendar
// ----------------------------------------------------------------------------

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  meetingLink?: string;
  isAllDay: boolean;
  attendees: Attendee[];
  organizer?: Attendee;
  status: "confirmed" | "tentative" | "cancelled";

  // AI-enhanced
  prepNotes?: string;
  relevantDocs?: string[];
  lastMeetingNotes?: string;
}

export interface Attendee {
  name?: string;
  email: string;
  responseStatus?: "accepted" | "declined" | "tentative" | "needsAction";
  isOrganizer?: boolean;
}

// ----------------------------------------------------------------------------
// Relationships
// ----------------------------------------------------------------------------

export type RelationshipTier = "family" | "close" | "professional" | "other";

export interface Relationship {
  id: string;
  userId: string;
  name: string;
  email?: string;
  phone?: string;
  tier: RelationshipTier;
  expectedFrequencyDays: number;
  lastContactAt?: Date;
  lastContactType?: "email" | "call" | "text" | "meeting" | "other";
  notes?: string;
  birthday?: string; // MM-DD

  // AI-remembered details
  personalDetails: string[];

  // Calculated
  healthScore: number; // 1-5
  daysSinceContact?: number;
  isOverdue: boolean;

  createdAt: Date;
  updatedAt: Date;
}

// ----------------------------------------------------------------------------
// Vehicles
// ----------------------------------------------------------------------------

export interface Vehicle {
  id: string;
  userId: string;
  name: string;
  make: string;
  model: string;
  year: number;
  color?: string;
  licensePlate?: string;
  vin?: string;

  // Mileage tracking
  currentMileage: number;
  mileageUpdatedAt: Date;
  averageMilesPerMonth?: number;

  // Maintenance schedules
  oilChangeIntervalMiles: number;
  oilChangeIntervalMonths: number;
  lastOilChangeMiles?: number;
  lastOilChangeDate?: Date;

  registrationDueDate: Date;
  insuranceDueDate: Date;
  inspectionDueDate?: Date;

  // Tire rotation
  tireRotationIntervalMiles?: number;
  lastTireRotationMiles?: number;
  lastTireRotationDate?: Date;

  // Calculated alerts
  alerts: VehicleAlert[];

  createdAt: Date;
  updatedAt: Date;
}

export interface VehicleAlert {
  type: "oil" | "registration" | "insurance" | "inspection" | "tires";
  severity: "info" | "warning" | "urgent" | "overdue";
  message: string;
  dueDate?: Date;
  dueMiles?: number;
}

// ----------------------------------------------------------------------------
// Documents & Warranties
// ----------------------------------------------------------------------------

export type DocumentType = "passport" | "license" | "warranty" | "subscription" | "insurance" | "other";

export interface TrackedDocument {
  id: string;
  userId: string;
  type: DocumentType;
  name: string;
  description?: string;
  issueDate?: Date;
  expiresAt?: Date;
  renewalReminderDays: number;
  cost?: number;
  recurringCost?: number;
  recurringInterval?: "monthly" | "yearly";
  vendor?: string;
  notes?: string;

  // For subscriptions
  lastUsedAt?: Date;
  usageCount?: number;

  // Calculated
  daysUntilExpiry?: number;
  isExpiringSoon: boolean;
  isExpired: boolean;

  createdAt: Date;
  updatedAt: Date;
}

// ----------------------------------------------------------------------------
// Habits
// ----------------------------------------------------------------------------

export type HabitFrequency = "daily" | "weekly" | "weekdays" | "weekends" | "custom";

export interface Habit {
  id: string;
  userId: string;
  name: string;
  description?: string;
  emoji?: string;
  frequency: HabitFrequency;
  customDays?: number[]; // 0-6 (Sunday-Saturday) for custom frequency
  targetCount?: number; // for habits with multiple daily completions

  // Streak tracking
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;

  // Score integration
  affectsScore: boolean;
  scoreMode: "bonus" | "penalty"; // bonus = extra points, penalty = lose points if missed

  // Reminder
  reminderTime?: string;
  reminderEnabled: boolean;

  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  userId: string;
  date: string; // YYYY-MM-DD
  count: number; // for habits with multiple completions
  completedAt: Date;
  notes?: string;
}

// ----------------------------------------------------------------------------
// Health & Wellness
// ----------------------------------------------------------------------------

export interface HealthData {
  userId: string;
  date: string; // YYYY-MM-DD

  // Oura
  sleepScore?: number;
  sleepDuration?: number; // minutes
  sleepEfficiency?: number;
  readinessScore?: number;
  hrv?: number;
  restingHeartRate?: number;

  // Apple Health / Activity
  steps?: number;
  activeCalories?: number;
  exerciseMinutes?: number;
  standHours?: number;

  // Weight
  weight?: number;

  // Calculated
  energyLevel?: "low" | "moderate" | "high";
  recoveryStatus?: "poor" | "fair" | "good" | "optimal";

  updatedAt: Date;
}

// ----------------------------------------------------------------------------
// Finance (Plaid)
// ----------------------------------------------------------------------------

export interface FinancialSnapshot {
  userId: string;
  date: string; // YYYY-MM-DD

  // Accounts
  accounts: FinancialAccount[];
  totalBalance: number;

  // Investments
  investmentValue?: number;
  investmentChange?: number;
  investmentChangePercent?: number;

  // Spending
  spendingThisMonth: number;
  budgetThisMonth?: number;

  // Bills
  upcomingBills: Bill[];

  updatedAt: Date;
}

export interface FinancialAccount {
  id: string;
  name: string;
  type: "checking" | "savings" | "credit" | "investment" | "other";
  balance: number;
  institution?: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: Date;
  isPaid: boolean;
  isAutoPay: boolean;
  paymentUrl?: string;
  daysUntilDue: number;
}

// ----------------------------------------------------------------------------
// Lifestyle
// ----------------------------------------------------------------------------

export interface WeatherData {
  location: string;
  temperature: number;
  temperatureHigh: number;
  temperatureLow: number;
  condition: string;
  emoji: string;
  humidity?: number;
  updatedAt: Date;
}

export interface SportsScore {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: string; // "F", "7th", "In Progress", etc.
  startTime?: Date;
  isLive: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  summary?: string;
  publishedAt: Date;
  relevanceScore?: number;
}

export interface Package {
  id: string;
  carrier: string;
  trackingNumber?: string;
  description: string;
  status: string;
  expectedDelivery?: Date;
  trackingUrl?: string;
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: Date;
    terminal?: string;
    gate?: string;
  };
  arrival: {
    airport: string;
    time: Date;
    terminal?: string;
  };
  status: string;
  confirmationCode?: string;
}

// ----------------------------------------------------------------------------
// AI Memory
// ----------------------------------------------------------------------------

export type MemoryCategory = "person" | "pattern" | "preference" | "fact";

export interface AIMemory {
  id: string;
  userId: string;
  category: MemoryCategory;
  subject?: string; // person name, topic, etc.
  content: string;
  confidence: number; // 0-1
  source?: string; // where did we learn this

  // For vector search
  embedding?: number[];

  isUserConfirmed: boolean;
  isUserDismissed: boolean;

  createdAt: Date;
  updatedAt: Date;
}

// ----------------------------------------------------------------------------
// Briefing (Aggregated Data)
// ----------------------------------------------------------------------------

export interface DailyBriefing {
  user: {
    name: string;
    email: string;
  };
  generatedAt: Date;
  greeting: string;
  date: string;

  // Pulse Score
  score: PulseScore;
  streak: StreakInfo;

  // AI Summary
  aiSummary: string;
  topPriorities: string[];

  // Sections
  calendar: CalendarEvent[];
  peopleWaiting: TrackedItem[];
  emails: {
    important: TrackedItem[];
    needsReply: TrackedItem[];
    fromVips: TrackedItem[];
  };
  tasks: TrackedItem[];
  commitments: TrackedItem[];

  // Health
  health?: HealthData;

  // Finance
  finance?: FinancialSnapshot;

  // Relationships
  relationshipsNeedingAttention: Relationship[];
  birthdays: Relationship[];

  // Vehicles
  vehicleAlerts: { vehicle: Vehicle; alerts: VehicleAlert[] }[];

  // Life Admin
  expiringDocuments: TrackedDocument[];
  upcomingBills: Bill[];

  // Habits
  habitsToday: { habit: Habit; completed: boolean; streak: number }[];

  // Lifestyle
  weather?: WeatherData;
  sports: SportsScore[];
  packages: Package[];
  flights: Flight[];
  news: NewsItem[];
}

// ----------------------------------------------------------------------------
// Actions
// ----------------------------------------------------------------------------

export type ActionType =
  | "complete_task"
  | "snooze_item"
  | "dismiss_item"
  | "send_reply"
  | "open_draft"
  | "join_meeting"
  | "complete_habit"
  | "update_mileage"
  | "mark_bill_paid"
  | "log_contact";

export interface Action {
  type: ActionType;
  itemId: string;
  itemType: string;
  payload?: Record<string, unknown>;
}

export interface ActionResult {
  success: boolean;
  message?: string;
  error?: string;
  updatedItem?: unknown;
}
