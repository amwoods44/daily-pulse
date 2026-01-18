// =============================================================================
// DAILY PULSE THEME SYSTEM
// =============================================================================
// Themes aren't just colors — they're moods. Each theme tells a different story
// about who you are on a given day.

export type ThemeId =
  | "analog-journal"    // Default: warm, tactile, handcrafted
  | "midnight-focus"    // Dark, minimal, deep work mode
  | "morning-light"     // Bright, energizing, fresh start
  | "forest-retreat"    // Earthy greens, grounding, calm

export interface Theme {
  id: ThemeId;
  name: string;
  description: string;

  // Core palette
  colors: {
    // Backgrounds
    bgPrimary: string;
    bgSecondary: string;
    bgTertiary: string;
    bgCard: string;
    bgCardHover: string;

    // Text
    textPrimary: string;
    textSecondary: string;
    textTertiary: string;
    textMuted: string;

    // Borders
    border: string;
    borderSubtle: string;

    // Accent (signature color)
    accent: string;
    accentHover: string;
    accentSubtle: string;
    accentGlow: string;

    // Status
    success: string;
    successSubtle: string;
    warning: string;
    warningSubtle: string;
    danger: string;
    dangerSubtle: string;
    info: string;
    infoSubtle: string;

    // Special
    highlight: string;
    highlightText: string;
    ink: string; // For handwritten/drawn elements
  };

  // Typography
  typography: {
    fontHeading: string;
    fontBody: string;
    fontMono: string;
    fontHandwritten?: string; // Optional handwritten font
  };

  // Visual texture
  texture: {
    paperTexture?: string; // CSS for paper effect
    cardStyle: "flat" | "paper" | "elevated" | "glass";
    borderRadius: "sharp" | "soft" | "rounded";
    shadowStyle: "none" | "subtle" | "medium" | "dramatic";
  };

  // Iconography style
  icons: {
    style: "geometric" | "organic" | "hand-drawn" | "minimal";
    strokeWidth: number;
  };

  // Animation personality
  animation: {
    style: "none" | "subtle" | "playful" | "dramatic";
    speed: "slow" | "normal" | "fast";
  };
}

// =============================================================================
// ANALOG JOURNAL THEME
// The default. Like opening a well-loved Moleskine on a Sunday morning.
// =============================================================================
export const analogJournal: Theme = {
  id: "analog-journal",
  name: "Analog Journal",
  description: "Warm, tactile, and handcrafted. Like your favorite notebook.",

  colors: {
    // Warm cream backgrounds — not sterile white
    bgPrimary: "#faf8f5",
    bgSecondary: "#f5f2ed",
    bgTertiary: "#ebe7e0",
    bgCard: "#fffefa",
    bgCardHover: "#fdfbf7",

    // Warm, ink-like text
    textPrimary: "#2c2a26",
    textSecondary: "#5c5850",
    textTertiary: "#8c8678",
    textMuted: "#b0a99a",

    // Soft, aged borders
    border: "rgba(60, 55, 45, 0.12)",
    borderSubtle: "rgba(60, 55, 45, 0.06)",

    // Warm terracotta accent
    accent: "#c75d38",
    accentHover: "#b54d2a",
    accentSubtle: "rgba(199, 93, 56, 0.12)",
    accentGlow: "rgba(199, 93, 56, 0.3)",

    // Naturalistic status colors
    success: "#5a8f5a",
    successSubtle: "rgba(90, 143, 90, 0.12)",
    warning: "#c4943d",
    warningSubtle: "rgba(196, 148, 61, 0.12)",
    danger: "#b85450",
    dangerSubtle: "rgba(184, 84, 80, 0.12)",
    info: "#5a7a9f",
    infoSubtle: "rgba(90, 122, 159, 0.12)",

    // For highlights and special moments
    highlight: "#fef3c7",
    highlightText: "#92400e",
    ink: "#2c2a26",
  },

  typography: {
    // Elegant serif for headings — like a book title
    fontHeading: '"Lora", "Georgia", "Times New Roman", serif',
    // Clean sans for body — readable but warm
    fontBody: '"Source Sans 3", "Segoe UI", system-ui, sans-serif',
    fontMono: '"JetBrains Mono", "SF Mono", monospace',
    // For handwritten accents
    fontHandwritten: '"Caveat", cursive',
  },

  texture: {
    // Subtle paper texture
    paperTexture: `
      background-image:
        url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-blend-mode: soft-light;
      background-size: 200px;
    `,
    cardStyle: "paper",
    borderRadius: "soft",
    shadowStyle: "subtle",
  },

  icons: {
    style: "organic",
    strokeWidth: 1.75,
  },

  animation: {
    style: "subtle",
    speed: "slow",
  },
};

// =============================================================================
// MIDNIGHT FOCUS THEME
// For deep work. No distractions. Just you and the task.
// =============================================================================
export const midnightFocus: Theme = {
  id: "midnight-focus",
  name: "Midnight Focus",
  description: "Dark and focused. For when you mean business.",

  colors: {
    bgPrimary: "#0f0f11",
    bgSecondary: "#161619",
    bgTertiary: "#1e1e22",
    bgCard: "#1a1a1e",
    bgCardHover: "#222226",

    textPrimary: "#e8e6e3",
    textSecondary: "#a09d98",
    textTertiary: "#6b6862",
    textMuted: "#4a4845",

    border: "rgba(255, 255, 255, 0.08)",
    borderSubtle: "rgba(255, 255, 255, 0.04)",

    accent: "#6b8afd",
    accentHover: "#8ba2ff",
    accentSubtle: "rgba(107, 138, 253, 0.15)",
    accentGlow: "rgba(107, 138, 253, 0.4)",

    success: "#4ade80",
    successSubtle: "rgba(74, 222, 128, 0.15)",
    warning: "#fbbf24",
    warningSubtle: "rgba(251, 191, 36, 0.15)",
    danger: "#f87171",
    dangerSubtle: "rgba(248, 113, 113, 0.15)",
    info: "#60a5fa",
    infoSubtle: "rgba(96, 165, 250, 0.15)",

    highlight: "rgba(107, 138, 253, 0.2)",
    highlightText: "#a5b4fc",
    ink: "#e8e6e3",
  },

  typography: {
    fontHeading: '"Inter", "SF Pro Display", system-ui, sans-serif',
    fontBody: '"Inter", "SF Pro Text", system-ui, sans-serif',
    fontMono: '"JetBrains Mono", "SF Mono", monospace',
  },

  texture: {
    cardStyle: "elevated",
    borderRadius: "rounded",
    shadowStyle: "medium",
  },

  icons: {
    style: "minimal",
    strokeWidth: 1.5,
  },

  animation: {
    style: "subtle",
    speed: "fast",
  },
};

// =============================================================================
// MORNING LIGHT THEME
// Fresh, bright, optimistic. A new day.
// =============================================================================
export const morningLight: Theme = {
  id: "morning-light",
  name: "Morning Light",
  description: "Fresh and bright. A new day, a fresh start.",

  colors: {
    bgPrimary: "#ffffff",
    bgSecondary: "#f7f9fc",
    bgTertiary: "#eef2f7",
    bgCard: "#ffffff",
    bgCardHover: "#fafbfd",

    textPrimary: "#1a1d23",
    textSecondary: "#4b5563",
    textTertiary: "#9ca3af",
    textMuted: "#d1d5db",

    border: "rgba(0, 0, 0, 0.08)",
    borderSubtle: "rgba(0, 0, 0, 0.04)",

    accent: "#3b82f6",
    accentHover: "#2563eb",
    accentSubtle: "rgba(59, 130, 246, 0.1)",
    accentGlow: "rgba(59, 130, 246, 0.3)",

    success: "#10b981",
    successSubtle: "rgba(16, 185, 129, 0.1)",
    warning: "#f59e0b",
    warningSubtle: "rgba(245, 158, 11, 0.1)",
    danger: "#ef4444",
    dangerSubtle: "rgba(239, 68, 68, 0.1)",
    info: "#3b82f6",
    infoSubtle: "rgba(59, 130, 246, 0.1)",

    highlight: "#fef3c7",
    highlightText: "#92400e",
    ink: "#1a1d23",
  },

  typography: {
    fontHeading: '"Inter", system-ui, sans-serif',
    fontBody: '"Inter", system-ui, sans-serif',
    fontMono: '"JetBrains Mono", monospace',
  },

  texture: {
    cardStyle: "elevated",
    borderRadius: "rounded",
    shadowStyle: "subtle",
  },

  icons: {
    style: "geometric",
    strokeWidth: 2,
  },

  animation: {
    style: "playful",
    speed: "normal",
  },
};

// =============================================================================
// FOREST RETREAT THEME
// Earthy, grounding, calm. For when you need to breathe.
// =============================================================================
export const forestRetreat: Theme = {
  id: "forest-retreat",
  name: "Forest Retreat",
  description: "Earthy and grounding. Find your calm.",

  colors: {
    bgPrimary: "#f5f7f4",
    bgSecondary: "#eef1eb",
    bgTertiary: "#e4e9df",
    bgCard: "#fafcf9",
    bgCardHover: "#f7faf5",

    textPrimary: "#2d3a2e",
    textSecondary: "#536454",
    textTertiary: "#7d8c7e",
    textMuted: "#a8b5a9",

    border: "rgba(45, 58, 46, 0.1)",
    borderSubtle: "rgba(45, 58, 46, 0.05)",

    accent: "#4a7c59",
    accentHover: "#3d6649",
    accentSubtle: "rgba(74, 124, 89, 0.12)",
    accentGlow: "rgba(74, 124, 89, 0.3)",

    success: "#4a7c59",
    successSubtle: "rgba(74, 124, 89, 0.12)",
    warning: "#b8860b",
    warningSubtle: "rgba(184, 134, 11, 0.12)",
    danger: "#a65d57",
    dangerSubtle: "rgba(166, 93, 87, 0.12)",
    info: "#5a7a8f",
    infoSubtle: "rgba(90, 122, 143, 0.12)",

    highlight: "#e8f0e4",
    highlightText: "#2d3a2e",
    ink: "#2d3a2e",
  },

  typography: {
    fontHeading: '"Lora", Georgia, serif',
    fontBody: '"Source Sans 3", system-ui, sans-serif',
    fontMono: '"JetBrains Mono", monospace',
  },

  texture: {
    cardStyle: "paper",
    borderRadius: "soft",
    shadowStyle: "subtle",
  },

  icons: {
    style: "organic",
    strokeWidth: 1.75,
  },

  animation: {
    style: "subtle",
    speed: "slow",
  },
};

// =============================================================================
// THEME REGISTRY
// =============================================================================
export const themes: Record<ThemeId, Theme> = {
  "analog-journal": analogJournal,
  "midnight-focus": midnightFocus,
  "morning-light": morningLight,
  "forest-retreat": forestRetreat,
};

export const defaultTheme: ThemeId = "analog-journal";

// =============================================================================
// THEME UTILS
// =============================================================================
export function getTheme(id: ThemeId): Theme {
  return themes[id] || themes[defaultTheme];
}

export function getThemeList(): Theme[] {
  return Object.values(themes);
}
