
import { AppShell } from "@/components/app-shell";
import { StudentProvider } from "@/context/student-context";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StudentProvider>
      <AppShell>{children}</AppShell>
    </StudentProvider>
  );
}
