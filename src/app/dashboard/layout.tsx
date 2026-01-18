import { Header } from "@/components/layout/header";

// Mock user for dev mode
const mockUser = {
  id: "user-1",
  name: "Aaron",
  email: "aaron@example.com",
  image: null,
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Use mock user in dev mode - no auth check needed
  const user = mockUser;

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header user={user} />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
}
