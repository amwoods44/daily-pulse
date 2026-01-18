import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Header } from "@/components/layout/header";
import Link from "next/link";

const settingsNav = [
  { name: "General", href: "/settings" },
  { name: "Connections", href: "/settings/connections" },
  { name: "Notifications", href: "/settings/notifications" },
  { name: "Pulse Score", href: "/settings/pulse-score" },
  { name: "Relationships", href: "/settings/relationships" },
  { name: "Vehicles", href: "/settings/vehicles" },
  { name: "Documents", href: "/settings/documents" },
  { name: "Habits", href: "/settings/habits" },
];

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header user={session.user} />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-[var(--color-text-secondary)]">
            Configure your Daily Pulse experience
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Settings Navigation */}
          <nav className="lg:w-56 shrink-0">
            <div className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
              {settingsNav.map((item) => (
                <SettingsNavLink key={item.href} href={item.href}>
                  {item.name}
                </SettingsNavLink>
              ))}
            </div>
          </nav>

          {/* Settings Content */}
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </main>
    </div>
  );
}

function SettingsNavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
    >
      {children}
    </Link>
  );
}
