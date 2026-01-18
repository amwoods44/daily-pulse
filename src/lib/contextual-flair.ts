// =============================================================================
// CONTEXTUAL FLAIR SYSTEM
// =============================================================================
// This is what makes Daily Pulse feel alive. Random delightful touches that
// reflect what's happening in your life, the season, the moment.
//
// The goal: Every time you open the app, there's a small chance something
// makes you smile because it *knows* you.

import type { DailyBriefing, SportsScore, WeatherData } from "@/types";

// =============================================================================
// TYPES
// =============================================================================

export interface ContextualFlair {
  // Visual embellishments
  headerAccent?: HeaderAccent;
  greetingEmoji?: string;
  backgroundAccent?: BackgroundAccent;

  // Micro-copy personality
  greeting?: string;
  subGreeting?: string;

  // Special occasions
  occasion?: SpecialOccasion;

  // Ambient details
  ambientIcons?: AmbientIcon[];
}

export interface HeaderAccent {
  type: "sports" | "weather" | "holiday" | "birthday" | "achievement" | "random";
  emoji?: string;
  image?: string;
  animation?: "bounce" | "wiggle" | "pulse" | "float" | "none";
  tooltip?: string;
}

export interface BackgroundAccent {
  type: "pattern" | "gradient" | "image";
  value: string;
  opacity: number;
}

export interface SpecialOccasion {
  name: string;
  emoji: string;
  message: string;
  color?: string;
}

export interface AmbientIcon {
  emoji: string;
  position: { x: string; y: string };
  size: "sm" | "md" | "lg";
  opacity: number;
  animation?: string;
}

// =============================================================================
// TEAM FLAIR DATABASE
// Add your teams here
// =============================================================================

interface TeamFlair {
  name: string;
  emoji: string;
  funEmoji: string; // More playful version
  colors: { primary: string; secondary: string };
  phrases: string[];
}

const TEAMS: Record<string, TeamFlair> = {
  // NFL
  "GB": {
    name: "Green Bay Packers",
    emoji: "🧀",
    funEmoji: "🧀",
    colors: { primary: "#203731", secondary: "#FFB612" },
    phrases: ["Go Pack Go!", "Cheesehead day!", "Title Town vibes"],
  },
  "CHI": {
    name: "Chicago Bears",
    emoji: "🐻",
    funEmoji: "🐻",
    colors: { primary: "#0B162A", secondary: "#C83803" },
    phrases: ["Bear down!", "Da Bears!"],
  },
  "SF": {
    name: "San Francisco 49ers",
    emoji: "⛏️",
    funEmoji: "🔴",
    colors: { primary: "#AA0000", secondary: "#B3995D" },
    phrases: ["Niners!", "Bang bang!"],
  },
  "KC": {
    name: "Kansas City Chiefs",
    emoji: "🏹",
    funEmoji: "🪶",
    colors: { primary: "#E31837", secondary: "#FFB81C" },
    phrases: ["Chiefs Kingdom!"],
  },

  // NBA
  "LAL": {
    name: "Los Angeles Lakers",
    emoji: "💜",
    funEmoji: "💛",
    colors: { primary: "#552583", secondary: "#FDB927" },
    phrases: ["Lake show!", "Showtime!"],
  },
  "GSW": {
    name: "Golden State Warriors",
    emoji: "🌉",
    funEmoji: "💙",
    colors: { primary: "#1D428A", secondary: "#FFC72C" },
    phrases: ["Dub Nation!", "Strength in numbers"],
  },
  "MIL": {
    name: "Milwaukee Bucks",
    emoji: "🦌",
    funEmoji: "🦌",
    colors: { primary: "#00471B", secondary: "#EEE1C6" },
    phrases: ["Fear the deer!"],
  },

  // MLB
  "MIL_MLB": {
    name: "Milwaukee Brewers",
    emoji: "🍺",
    funEmoji: "⚾",
    colors: { primary: "#12284B", secondary: "#B6922E" },
    phrases: ["Brew Crew!"],
  },

  // Add more teams as needed...
};

// User's followed teams (would come from settings)
const USER_TEAMS = ["GB", "MIL"]; // Packers and Bucks

// =============================================================================
// WEATHER FLAIR
// =============================================================================

interface WeatherFlair {
  emoji: string;
  greeting: string;
  ambientEmojis: string[];
}

const WEATHER_FLAIR: Record<string, WeatherFlair> = {
  "sunny": {
    emoji: "☀️",
    greeting: "Beautiful day ahead",
    ambientEmojis: ["☀️", "🌻", "😎"],
  },
  "cloudy": {
    emoji: "☁️",
    greeting: "Cozy cloud cover today",
    ambientEmojis: ["☁️", "🌤️"],
  },
  "rainy": {
    emoji: "🌧️",
    greeting: "Perfect day to stay focused",
    ambientEmojis: ["🌧️", "☔", "💧"],
  },
  "stormy": {
    emoji: "⛈️",
    greeting: "Storm's brewing outside",
    ambientEmojis: ["⛈️", "⚡", "🌩️"],
  },
  "snowy": {
    emoji: "❄️",
    greeting: "Winter wonderland out there",
    ambientEmojis: ["❄️", "⛄", "🌨️"],
  },
  "foggy": {
    emoji: "🌫️",
    greeting: "Mysterious morning",
    ambientEmojis: ["🌫️"],
  },
  "windy": {
    emoji: "💨",
    greeting: "Breezy day",
    ambientEmojis: ["💨", "🍃", "🌬️"],
  },
  "default": {
    emoji: "🌤️",
    greeting: "Another day",
    ambientEmojis: [],
  },
};

// =============================================================================
// SEASONAL FLAIR
// =============================================================================

interface SeasonalFlair {
  greetings: string[];
  ambientEmojis: string[];
  accentColor?: string;
}

function getCurrentSeason(): "spring" | "summer" | "fall" | "winter" {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "fall";
  return "winter";
}

const SEASONAL_FLAIR: Record<string, SeasonalFlair> = {
  spring: {
    greetings: ["Fresh start", "Spring energy", "New growth"],
    ambientEmojis: ["🌸", "🌷", "🐝", "🦋", "🌱"],
  },
  summer: {
    greetings: ["Summer vibes", "Long days ahead", "Sunshine mode"],
    ambientEmojis: ["☀️", "🌴", "🍦", "🌻", "🏖️"],
  },
  fall: {
    greetings: ["Cozy season", "Fall feels", "Harvest time"],
    ambientEmojis: ["🍂", "🎃", "🍁", "🌰", "☕"],
  },
  winter: {
    greetings: ["Winter mode", "Cozy vibes", "Warm inside"],
    ambientEmojis: ["❄️", "☕", "🧣", "🔥", "⛄"],
  },
};

// =============================================================================
// HOLIDAY FLAIR
// =============================================================================

interface Holiday {
  name: string;
  emoji: string;
  greetings: string[];
  ambientEmojis: string[];
  dateCheck: (date: Date) => boolean;
}

const HOLIDAYS: Holiday[] = [
  {
    name: "New Year's Day",
    emoji: "🎊",
    greetings: ["Happy New Year!", "Fresh start", "New year, new wins"],
    ambientEmojis: ["🎊", "🎉", "✨", "🥂"],
    dateCheck: (d) => d.getMonth() === 0 && d.getDate() === 1,
  },
  {
    name: "Valentine's Day",
    emoji: "❤️",
    greetings: ["Spread the love", "Valentine vibes"],
    ambientEmojis: ["❤️", "💕", "🌹", "💝"],
    dateCheck: (d) => d.getMonth() === 1 && d.getDate() === 14,
  },
  {
    name: "St. Patrick's Day",
    emoji: "☘️",
    greetings: ["Feeling lucky", "Green vibes"],
    ambientEmojis: ["☘️", "🍀", "💚", "🌈"],
    dateCheck: (d) => d.getMonth() === 2 && d.getDate() === 17,
  },
  {
    name: "Independence Day",
    emoji: "🎆",
    greetings: ["Happy 4th!", "Freedom vibes"],
    ambientEmojis: ["🎆", "🇺🇸", "🎇", "🗽"],
    dateCheck: (d) => d.getMonth() === 6 && d.getDate() === 4,
  },
  {
    name: "Halloween",
    emoji: "🎃",
    greetings: ["Spooky season", "Boo!", "Trick or treat"],
    ambientEmojis: ["🎃", "👻", "🦇", "🕷️", "🍬"],
    dateCheck: (d) => d.getMonth() === 9 && d.getDate() === 31,
  },
  {
    name: "Thanksgiving",
    emoji: "🦃",
    greetings: ["Gratitude mode", "Thankful today"],
    ambientEmojis: ["🦃", "🍂", "🥧", "🌽"],
    // Fourth Thursday in November
    dateCheck: (d) => {
      if (d.getMonth() !== 10) return false;
      const first = new Date(d.getFullYear(), 10, 1);
      const dayOfWeek = first.getDay();
      const thanksgiving = 22 + ((11 - dayOfWeek) % 7);
      return d.getDate() === thanksgiving;
    },
  },
  {
    name: "Christmas",
    emoji: "🎄",
    greetings: ["Merry Christmas!", "Holiday magic", "'Tis the season"],
    ambientEmojis: ["🎄", "🎁", "⭐", "🎅", "❄️"],
    dateCheck: (d) => d.getMonth() === 11 && d.getDate() === 25,
  },
  {
    name: "Christmas Eve",
    emoji: "🎄",
    greetings: ["Christmas Eve magic", "Almost time"],
    ambientEmojis: ["🎄", "✨", "🌙", "🎁"],
    dateCheck: (d) => d.getMonth() === 11 && d.getDate() === 24,
  },
  {
    name: "New Year's Eve",
    emoji: "🥳",
    greetings: ["Last day of the year", "Countdown begins"],
    ambientEmojis: ["🥳", "🎊", "🍾", "✨"],
    dateCheck: (d) => d.getMonth() === 11 && d.getDate() === 31,
  },
];

// =============================================================================
// ACHIEVEMENT FLAIR
// =============================================================================

function getAchievementFlair(briefing: DailyBriefing): HeaderAccent | null {
  // Streak milestones
  if (briefing.streak.currentStreak === 7) {
    return {
      type: "achievement",
      emoji: "🔥",
      animation: "pulse",
      tooltip: "One week streak! Keep it going!",
    };
  }
  if (briefing.streak.currentStreak === 30) {
    return {
      type: "achievement",
      emoji: "🏆",
      animation: "bounce",
      tooltip: "30 day streak! You're incredible!",
    };
  }
  if (briefing.streak.currentStreak === 100) {
    return {
      type: "achievement",
      emoji: "💯",
      animation: "wiggle",
      tooltip: "100 DAYS! Legend status achieved!",
    };
  }

  // Perfect score
  if (briefing.score.total === 100) {
    return {
      type: "achievement",
      emoji: "✨",
      animation: "pulse",
      tooltip: "Perfect score! Flawless!",
    };
  }

  // New personal best
  if (briefing.streak.currentStreak === briefing.streak.longestStreak && briefing.streak.currentStreak > 7) {
    return {
      type: "achievement",
      emoji: "🎯",
      animation: "bounce",
      tooltip: "New personal best streak!",
    };
  }

  return null;
}

// =============================================================================
// SPORTS FLAIR
// =============================================================================

function getSportsFlair(sports: SportsScore[]): HeaderAccent | null {
  // Find if any of user's teams are playing
  for (const game of sports) {
    const userTeamCode = USER_TEAMS.find(
      (code) => game.homeTeam === code || game.awayTeam === code
    );

    if (userTeamCode) {
      const team = TEAMS[userTeamCode];
      if (!team) continue;

      const isHome = game.homeTeam === userTeamCode;
      const teamScore = isHome ? game.homeScore : game.awayScore;
      const opponentScore = isHome ? game.awayScore : game.homeScore;
      const isWinning = teamScore > opponentScore;

      if (game.isLive) {
        return {
          type: "sports",
          emoji: team.funEmoji,
          animation: isWinning ? "bounce" : "pulse",
          tooltip: `${team.name} ${isWinning ? "winning" : "playing"} ${teamScore}-${opponentScore}!`,
        };
      }

      // Game finished today
      if (game.status === "F" || game.status === "Final") {
        if (isWinning) {
          return {
            type: "sports",
            emoji: team.funEmoji,
            animation: "wiggle",
            tooltip: `${team.name} won ${teamScore}-${opponentScore}! ${team.phrases[0]}`,
          };
        }
      }
    }
  }

  return null;
}

// =============================================================================
// MAIN FLAIR GENERATOR
// =============================================================================

export function generateContextualFlair(briefing: DailyBriefing): ContextualFlair {
  const flair: ContextualFlair = {};
  const now = new Date();
  const season = getCurrentSeason();
  const seasonFlair = SEASONAL_FLAIR[season];

  // 1. Check for holidays first (highest priority)
  const holiday = HOLIDAYS.find((h) => h.dateCheck(now));
  if (holiday) {
    flair.occasion = {
      name: holiday.name,
      emoji: holiday.emoji,
      message: holiday.greetings[Math.floor(Math.random() * holiday.greetings.length)],
    };
    flair.greetingEmoji = holiday.emoji;
    flair.ambientIcons = generateAmbientIcons(holiday.ambientEmojis, 3);
  }

  // 2. Check for achievements
  const achievementFlair = getAchievementFlair(briefing);
  if (achievementFlair) {
    flair.headerAccent = achievementFlair;
  }

  // 3. Check for sports (if no achievement)
  if (!flair.headerAccent && briefing.sports && briefing.sports.length > 0) {
    const sportsFlair = getSportsFlair(briefing.sports);
    if (sportsFlair) {
      flair.headerAccent = sportsFlair;
    }
  }

  // 4. Check for birthdays
  if (briefing.birthdays && briefing.birthdays.length > 0) {
    flair.subGreeting = `🎂 ${briefing.birthdays[0].name}'s birthday today!`;
  }

  // 5. Weather-based greeting
  if (briefing.weather) {
    const weatherType = getWeatherType(briefing.weather);
    const weather = WEATHER_FLAIR[weatherType];
    if (!flair.greetingEmoji) {
      flair.greetingEmoji = weather.emoji;
    }
    if (!flair.greeting) {
      flair.greeting = weather.greeting;
    }
  }

  // 6. Seasonal ambient icons (if not already set by holiday)
  if (!flair.ambientIcons && Math.random() > 0.5) {
    flair.ambientIcons = generateAmbientIcons(seasonFlair.ambientEmojis, 2);
  }

  // 7. Random delight (1 in 10 chance)
  if (Math.random() < 0.1) {
    const randomDelights = [
      { emoji: "🌟", tooltip: "You're doing great!" },
      { emoji: "💫", tooltip: "Keep shining!" },
      { emoji: "🎵", tooltip: "You've got rhythm today!" },
      { emoji: "🚀", tooltip: "Ready for liftoff!" },
    ];
    const delight = randomDelights[Math.floor(Math.random() * randomDelights.length)];
    if (!flair.headerAccent) {
      flair.headerAccent = {
        type: "random",
        emoji: delight.emoji,
        animation: "float",
        tooltip: delight.tooltip,
      };
    }
  }

  return flair;
}

// =============================================================================
// HELPERS
// =============================================================================

function getWeatherType(weather: WeatherData): string {
  const condition = weather.condition.toLowerCase();
  if (condition.includes("sun") || condition.includes("clear")) return "sunny";
  if (condition.includes("cloud") || condition.includes("overcast")) return "cloudy";
  if (condition.includes("rain") || condition.includes("drizzle")) return "rainy";
  if (condition.includes("storm") || condition.includes("thunder")) return "stormy";
  if (condition.includes("snow") || condition.includes("flurr")) return "snowy";
  if (condition.includes("fog") || condition.includes("mist")) return "foggy";
  if (condition.includes("wind")) return "windy";
  return "default";
}

function generateAmbientIcons(emojis: string[], count: number): AmbientIcon[] {
  const positions = [
    { x: "5%", y: "15%" },
    { x: "92%", y: "25%" },
    { x: "8%", y: "75%" },
    { x: "88%", y: "85%" },
    { x: "50%", y: "10%" },
  ];

  return emojis
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
    .map((emoji, i) => ({
      emoji,
      position: positions[i % positions.length],
      size: "sm" as const,
      opacity: 0.15 + Math.random() * 0.1,
      animation: Math.random() > 0.5 ? "float" : undefined,
    }));
}

// =============================================================================
// EXPORTS FOR COMPONENTS
// =============================================================================

export { USER_TEAMS, TEAMS };
