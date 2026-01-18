import { redirect } from "next/navigation";

export default async function Home() {
  // In dev mode, skip auth and go straight to dashboard with mock data
  redirect("/dashboard");
}
