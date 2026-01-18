"use client";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { Bell, Settings, Sparkles } from "lucide-react";

interface HeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 glass border-b border-[var(--glass-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="icon-badge">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-semibold text-lg hidden sm:inline gradient-text">
            Daily Pulse
          </span>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-[var(--theme-bg-tertiary)]/50 rounded-full p-1">
          <NavLink href="/dashboard" active>
            Today
          </NavLink>
          <NavLink href="/dashboard/history">History</NavLink>
          <NavLink href="/dashboard/relationships">Relationships</NavLink>
          <NavLink href="/dashboard/habits">Habits</NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher */}
          <ThemeSwitcher />

          {/* Notifications */}
          <Button variant="ghost" size="icon-sm" className="relative">
            <Bell className="h-5 w-5" />
            {/* Notification dot with glow */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--theme-danger)] rounded-full shadow-[0_0_8px_var(--theme-danger)]" />
          </Button>

          {/* Settings */}
          <Link href="/settings">
            <Button variant="ghost" size="icon-sm">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>

          {/* User Menu */}
          <div className="relative group">
            <div className="rounded-full p-[2px] gradient-brand cursor-pointer">
              <div className="rounded-full bg-[var(--theme-bg-primary)] p-[2px]">
                <Avatar
                  src={user?.image}
                  name={user?.name || "User"}
                  size="sm"
                />
              </div>
            </div>

            {/* Dropdown */}
            <div className="absolute right-0 top-full mt-3 w-56 py-2 glass rounded-xl shadow-[var(--shadow-lg)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              <div className="px-4 py-3 border-b border-[var(--theme-border)]">
                <div className="font-medium text-sm">{user?.name}</div>
                <div className="text-xs text-[var(--theme-text-tertiary)] mt-0.5">
                  {user?.email}
                </div>
              </div>
              <div className="py-1">
                <DropdownLink href="/settings">Settings</DropdownLink>
                <DropdownLink href="/settings/connections">Connections</DropdownLink>
              </div>
              <div className="border-t border-[var(--theme-border)] pt-1">
                <button
                  onClick={() => signOut()}
                  className="w-full text-left px-4 py-2 text-sm text-[var(--theme-danger)] hover:bg-[var(--theme-danger-subtle)] transition-colors rounded-lg mx-1"
                  style={{ width: "calc(100% - 8px)" }}
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
        active
          ? "bg-[var(--theme-bg-primary)] text-[var(--theme-text-primary)] shadow-[var(--shadow-sm)]"
          : "text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)]"
      }`}
    >
      {children}
    </Link>
  );
}

function DropdownLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block px-4 py-2 text-sm text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)] hover:bg-[var(--theme-bg-secondary)] transition-colors mx-1 rounded-lg"
      style={{ width: "calc(100% - 8px)" }}
    >
      {children}
    </Link>
  );
}
