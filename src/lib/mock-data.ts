import type {
  DailyBriefing,
  PulseScore,
  StreakInfo,
  CalendarEvent,
  TrackedItem,
  HealthData,
  FinancialSnapshot,
  Relationship,
  Vehicle,
  TrackedDocument,
  Package,
  Flight,
  Habit,
  WeatherData,
  SportsScore,
} from "@/types";

// Helper to create dates relative to now
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const addHours = (date: Date, hours: number) =>
  new Date(date.getTime() + hours * 60 * 60 * 1000);
const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
const subtractDays = (date: Date, days: number) => addDays(date, -days);

// Mock Pulse Score
export const mockPulseScore: PulseScore = {
  userId: "user-1",
  date: today.toISOString().split("T")[0],
  total: 78,
  breakdown: {
    responsiveness: {
      score: 32,
      maxScore: 40,
      details: [
        "3 emails need replies",
        "1 VIP waiting 2 days",
        "2 quick responses today",
      ],
    },
    commitments: {
      score: 20,
      maxScore: 25,
      details: [
        "4/5 tasks completed",
        "1 commitment due tomorrow",
        "On track this week",
      ],
    },
    relationships: {
      score: 12,
      maxScore: 20,
      details: [
        "Mom - last contact 5 days ago",
        "2 professional contacts overdue",
      ],
    },
    health: {
      score: 8,
      maxScore: 10,
      details: ["Sleep score: 82", "Steps: 7,234", "Good recovery"],
    },
    lifeAdmin: {
      score: 6,
      maxScore: 5,
      details: ["Bonus: car registration renewed early"],
    },
  },
  streakDay: 12,
  calculatedAt: now,
};

export const mockStreak: StreakInfo = {
  currentStreak: 12,
  longestStreak: 23,
  lastStreakDate: subtractDays(today, 1).toISOString().split("T")[0],
};

// Mock Calendar Events
export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "Team Standup",
    startTime: addHours(today, 9),
    endTime: addHours(today, 9.5),
    isAllDay: false,
    attendees: [
      { email: "sarah@company.com", name: "Sarah Chen", responseStatus: "accepted" },
      { email: "mike@company.com", name: "Mike Johnson", responseStatus: "accepted" },
    ],
    meetingLink: "https://meet.google.com/abc-defg-hij",
    status: "confirmed",
    prepNotes: "Review sprint progress and blockers",
  },
  {
    id: "cal-2",
    title: "1:1 with Manager",
    startTime: addHours(today, 11),
    endTime: addHours(today, 11.5),
    isAllDay: false,
    attendees: [
      { email: "boss@company.com", name: "Jennifer Smith", responseStatus: "accepted", isOrganizer: true },
    ],
    meetingLink: "https://meet.google.com/xyz-uvwx-rst",
    status: "confirmed",
    prepNotes: "Discuss Q1 goals and promotion timeline",
  },
  {
    id: "cal-3",
    title: "Product Review",
    startTime: addHours(today, 14),
    endTime: addHours(today, 15),
    isAllDay: false,
    attendees: [
      { email: "pm@company.com", name: "Alex Kim", responseStatus: "accepted" },
      { email: "design@company.com", name: "Taylor Brown", responseStatus: "tentative" },
      { email: "eng@company.com", name: "Jordan Lee", responseStatus: "accepted" },
    ],
    meetingLink: "https://meet.google.com/qrs-tuvw-xyz",
    location: "Conference Room B",
    status: "confirmed",
  },
  {
    id: "cal-4",
    title: "Dentist Appointment",
    startTime: addHours(today, 16.5),
    endTime: addHours(today, 17.5),
    isAllDay: false,
    attendees: [],
    location: "123 Medical Plaza",
    status: "confirmed",
  },
];

// Mock People Waiting
export const mockPeopleWaiting: TrackedItem[] = [
  {
    id: "email-1",
    userId: "user-1",
    type: "email",
    title: "Re: Q1 Budget Approval",
    description: "Waiting for your sign-off on the revised numbers",
    fromName: "Jennifer Smith",
    fromEmail: "boss@company.com",
    daysWaiting: 2,
    urgencyLevel: "urgent",
    pointsAtStake: 8,
    status: "pending",
    snoozeCount: 0,
    createdAt: subtractDays(now, 2),
    updatedAt: subtractDays(now, 2),
    aiSummary: "Boss needs approval on Q1 budget revision. Numbers look aligned with your earlier feedback.",
    aiDraftReply: "Hi Jennifer, I've reviewed the revised numbers and they look good. Approved!",
  },
  {
    id: "email-2",
    userId: "user-1",
    type: "email",
    title: "Meeting follow-up",
    fromName: "Sarah Chen",
    fromEmail: "sarah@company.com",
    daysWaiting: 1,
    urgencyLevel: "attention",
    pointsAtStake: 4,
    status: "pending",
    snoozeCount: 0,
    createdAt: subtractDays(now, 1),
    updatedAt: subtractDays(now, 1),
    aiSummary: "Sarah is asking about next steps from yesterday's planning session.",
  },
  {
    id: "commitment-1",
    userId: "user-1",
    type: "commitment",
    title: "Send project timeline",
    madeToName: "Alex Kim",
    madeToEmail: "alex@company.com",
    dueDate: addDays(today, 1),
    urgencyLevel: "attention",
    pointsAtStake: 5,
    status: "pending",
    snoozeCount: 0,
    createdAt: subtractDays(now, 3),
    updatedAt: subtractDays(now, 3),
    aiSummary: "You committed to sending the project timeline by tomorrow.",
  },
];

// Mock Emails
export const mockEmails = {
  important: [
    {
      id: "email-3",
      userId: "user-1",
      type: "email" as const,
      title: "Action Required: Security Update",
      fromName: "IT Security",
      fromEmail: "security@company.com",
      urgencyLevel: "urgent" as const,
      pointsAtStake: 3,
      status: "pending" as const,
      snoozeCount: 0,
      createdAt: subtractDays(now, 0),
      updatedAt: subtractDays(now, 0),
      aiSummary: "Required password rotation by end of week. Takes 2 minutes.",
    },
  ],
  needsReply: mockPeopleWaiting.filter((e) => e.type === "email"),
  fromVips: [mockPeopleWaiting[0]], // Boss email
};

// Mock Tasks
export const mockTasks: TrackedItem[] = [
  {
    id: "task-1",
    userId: "user-1",
    type: "task",
    title: "Review PR #234",
    description: "Code review for authentication feature",
    dueDate: today,
    urgencyLevel: "attention",
    pointsAtStake: 3,
    status: "pending",
    snoozeCount: 0,
    createdAt: subtractDays(now, 1),
    updatedAt: subtractDays(now, 1),
    sourceUrl: "https://github.com/company/repo/pull/234",
  },
  {
    id: "task-2",
    userId: "user-1",
    type: "task",
    title: "Update documentation",
    dueDate: addDays(today, 2),
    urgencyLevel: "normal",
    pointsAtStake: 2,
    status: "pending",
    snoozeCount: 0,
    createdAt: subtractDays(now, 2),
    updatedAt: subtractDays(now, 2),
  },
  {
    id: "task-3",
    userId: "user-1",
    type: "task",
    title: "Prepare presentation slides",
    dueDate: addDays(today, 3),
    urgencyLevel: "normal",
    pointsAtStake: 4,
    status: "pending",
    snoozeCount: 0,
    createdAt: subtractDays(now, 1),
    updatedAt: subtractDays(now, 1),
  },
];

// Mock Health Data
export const mockHealthData: HealthData = {
  userId: "user-1",
  date: today.toISOString().split("T")[0],
  sleepScore: 82,
  sleepDuration: 7 * 60 + 23, // 7h 23m
  sleepEfficiency: 91,
  readinessScore: 78,
  hrv: 45,
  restingHeartRate: 58,
  steps: 7234,
  activeCalories: 340,
  exerciseMinutes: 32,
  standHours: 8,
  energyLevel: "moderate",
  recoveryStatus: "good",
  updatedAt: now,
};

// Mock Finance
export const mockFinance: FinancialSnapshot = {
  userId: "user-1",
  date: today.toISOString().split("T")[0],
  accounts: [
    { id: "acc-1", name: "Main Checking", type: "checking", balance: 4523.45, institution: "Chase" },
    { id: "acc-2", name: "Savings", type: "savings", balance: 15234.00, institution: "Chase" },
    { id: "acc-3", name: "Credit Card", type: "credit", balance: 1234.56, institution: "Amex" },
  ],
  totalBalance: 18522.89,
  investmentValue: 45230.12,
  investmentChange: 234.56,
  investmentChangePercent: 0.52,
  spendingThisMonth: 2340,
  budgetThisMonth: 4000,
  upcomingBills: [
    {
      id: "bill-1",
      name: "Rent",
      amount: 2500,
      dueDate: addDays(today, 3),
      isPaid: false,
      isAutoPay: true,
      daysUntilDue: 3,
    },
    {
      id: "bill-2",
      name: "Electric",
      amount: 145,
      dueDate: addDays(today, 5),
      isPaid: false,
      isAutoPay: false,
      paymentUrl: "https://utility.com/pay",
      daysUntilDue: 5,
    },
    {
      id: "bill-3",
      name: "Internet",
      amount: 79.99,
      dueDate: addDays(today, 8),
      isPaid: false,
      isAutoPay: true,
      daysUntilDue: 8,
    },
  ],
  updatedAt: now,
};

// Mock Relationships
export const mockRelationshipsNeedingAttention: Relationship[] = [
  {
    id: "rel-1",
    userId: "user-1",
    name: "Mom",
    phone: "+1234567890",
    tier: "family",
    expectedFrequencyDays: 7,
    lastContactAt: subtractDays(now, 12),
    lastContactType: "call",
    healthScore: 2,
    daysSinceContact: 12,
    isOverdue: true,
    personalDetails: ["Loves gardening", "Birthday in March"],
    createdAt: subtractDays(now, 365),
    updatedAt: subtractDays(now, 12),
  },
  {
    id: "rel-2",
    userId: "user-1",
    name: "David Chen",
    email: "david@example.com",
    tier: "professional",
    expectedFrequencyDays: 30,
    lastContactAt: subtractDays(now, 45),
    lastContactType: "email",
    healthScore: 2,
    daysSinceContact: 45,
    isOverdue: true,
    personalDetails: ["Met at conference", "Works in AI"],
    createdAt: subtractDays(now, 180),
    updatedAt: subtractDays(now, 45),
  },
];

export const mockBirthdays: Relationship[] = [
  {
    id: "rel-3",
    userId: "user-1",
    name: "Sarah Chen",
    email: "sarah@company.com",
    tier: "close",
    expectedFrequencyDays: 14,
    birthday: `${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
    healthScore: 5,
    isOverdue: false,
    personalDetails: ["Colleague", "Loves hiking"],
    createdAt: subtractDays(now, 200),
    updatedAt: subtractDays(now, 2),
  },
];

// Mock Vehicles
export const mockVehicleAlerts: { vehicle: Vehicle; alerts: Vehicle["alerts"] }[] = [
  {
    vehicle: {
      id: "veh-1",
      userId: "user-1",
      name: "Family SUV",
      make: "Toyota",
      model: "Highlander",
      year: 2021,
      color: "Silver",
      currentMileage: 34500,
      mileageUpdatedAt: subtractDays(now, 7),
      oilChangeIntervalMiles: 5000,
      oilChangeIntervalMonths: 6,
      lastOilChangeMiles: 30000,
      lastOilChangeDate: subtractDays(now, 90),
      registrationDueDate: addDays(today, 45),
      insuranceDueDate: addDays(today, 120),
      alerts: [],
      createdAt: subtractDays(now, 365),
      updatedAt: subtractDays(now, 7),
    },
    alerts: [
      {
        type: "oil",
        severity: "warning",
        message: "Oil change due in ~500 miles",
        dueMiles: 35000,
      },
    ],
  },
];

// Mock Documents
export const mockExpiringDocuments: TrackedDocument[] = [
  {
    id: "doc-1",
    userId: "user-1",
    type: "passport",
    name: "US Passport",
    expiresAt: addDays(today, 45),
    renewalReminderDays: 60,
    daysUntilExpiry: 45,
    isExpiringSoon: true,
    isExpired: false,
    createdAt: subtractDays(now, 365),
    updatedAt: subtractDays(now, 30),
  },
  {
    id: "doc-2",
    userId: "user-1",
    type: "subscription",
    name: "Adobe Creative Cloud",
    vendor: "Adobe",
    expiresAt: addDays(today, 15),
    renewalReminderDays: 14,
    recurringCost: 54.99,
    recurringInterval: "monthly",
    daysUntilExpiry: 15,
    isExpiringSoon: true,
    isExpired: false,
    createdAt: subtractDays(now, 365),
    updatedAt: subtractDays(now, 30),
  },
];

// Mock Habits
export const mockHabitsToday: { habit: Habit; completed: boolean; streak: number }[] = [
  {
    habit: {
      id: "habit-1",
      userId: "user-1",
      name: "Morning Meditation",
      emoji: "🧘",
      frequency: "daily",
      currentStreak: 7,
      longestStreak: 14,
      totalCompletions: 45,
      affectsScore: true,
      scoreMode: "bonus",
      reminderEnabled: true,
      reminderTime: "06:30",
      isActive: true,
      createdAt: subtractDays(now, 60),
      updatedAt: now,
    },
    completed: true,
    streak: 7,
  },
  {
    habit: {
      id: "habit-2",
      userId: "user-1",
      name: "Exercise",
      emoji: "💪",
      frequency: "daily",
      currentStreak: 3,
      longestStreak: 21,
      totalCompletions: 89,
      affectsScore: true,
      scoreMode: "bonus",
      reminderEnabled: true,
      reminderTime: "17:00",
      isActive: true,
      createdAt: subtractDays(now, 120),
      updatedAt: now,
    },
    completed: false,
    streak: 3,
  },
  {
    habit: {
      id: "habit-3",
      userId: "user-1",
      name: "Read 30 mins",
      emoji: "📚",
      frequency: "daily",
      currentStreak: 12,
      longestStreak: 30,
      totalCompletions: 156,
      affectsScore: true,
      scoreMode: "bonus",
      reminderEnabled: true,
      reminderTime: "21:00",
      isActive: true,
      createdAt: subtractDays(now, 200),
      updatedAt: now,
    },
    completed: false,
    streak: 12,
  },
];

// Mock Weather
export const mockWeather: WeatherData = {
  location: "San Francisco, CA",
  temperature: 62,
  temperatureHigh: 68,
  temperatureLow: 54,
  condition: "Partly Cloudy",
  emoji: "⛅",
  humidity: 65,
  updatedAt: now,
};

// Mock Sports
export const mockSports: SportsScore[] = [
  {
    homeTeam: "SF",
    awayTeam: "LA",
    homeScore: 4,
    awayScore: 2,
    status: "F",
    isLive: false,
  },
  {
    homeTeam: "OAK",
    awayTeam: "SEA",
    homeScore: 3,
    awayScore: 5,
    status: "7th",
    isLive: true,
  },
];

// Mock Packages
export const mockPackages: Package[] = [
  {
    id: "pkg-1",
    carrier: "UPS",
    trackingNumber: "1Z999AA10123456784",
    description: "Amazon Order - Electronics",
    status: "Out for Delivery",
    expectedDelivery: today,
    trackingUrl: "https://ups.com/track/1Z999AA10123456784",
  },
  {
    id: "pkg-2",
    carrier: "FedEx",
    description: "Work Laptop",
    status: "In Transit",
    expectedDelivery: addDays(today, 2),
    trackingUrl: "https://fedex.com/track",
  },
];

// Mock Flights
export const mockFlights: Flight[] = [];

// Complete Mock Briefing
export const mockBriefing: DailyBriefing = {
  user: {
    name: "Aaron",
    email: "aaron@example.com",
  },
  generatedAt: now,
  greeting: "Good morning",
  date: today.toISOString().split("T")[0],
  score: mockPulseScore,
  streak: mockStreak,
  aiSummary:
    "You have a busy day with 4 meetings. Focus on responding to Jennifer's budget email first - she's been waiting 2 days. Your Pulse Score is strong at 78, but 3 emails need replies to maintain your streak.",
  topPriorities: [
    "Reply to Jennifer's Q1 Budget email",
    "Prepare for 1:1 with manager",
    "Complete PR review before standup",
  ],
  calendar: mockCalendarEvents,
  peopleWaiting: mockPeopleWaiting,
  emails: mockEmails,
  tasks: mockTasks,
  commitments: mockPeopleWaiting.filter((i) => i.type === "commitment"),
  health: mockHealthData,
  finance: mockFinance,
  relationshipsNeedingAttention: mockRelationshipsNeedingAttention,
  birthdays: mockBirthdays,
  vehicleAlerts: mockVehicleAlerts,
  expiringDocuments: mockExpiringDocuments,
  upcomingBills: mockFinance.upcomingBills,
  habitsToday: mockHabitsToday,
  weather: mockWeather,
  sports: mockSports,
  packages: mockPackages,
  flights: mockFlights,
  news: [],
};
