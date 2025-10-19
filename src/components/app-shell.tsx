
"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { MainNav } from "@/components/main-nav";
import { UserNav } from "@/components/user-nav";
import { Logo } from "@/components/logo";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function LoadingScreen() {
    return (
        <div className="flex min-h-screen">
            <div className="hidden md:block w-64 border-r p-4">
                <div className="mb-8">
                    <Skeleton className="h-8 w-32" />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                </div>
            </div>
            <div className="flex-1 p-8">
                 <Skeleton className="h-12 w-64 mb-8" />
                 <Skeleton className="h-96 w-full" />
            </div>
        </div>
    )
}

function MobileHeader() {
    return (
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:hidden">
            <SidebarTrigger />
            <div className="flex-1">
                {/* You can add a page title here if needed */}
            </div>
        </header>
    )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return <LoadingScreen />;
  }
  
  const isTeacher = user.role === 'teacher';
  const nonAcademicPaths = [
    "/students",
    "/staff",
    "/finance", // Example, assuming finance routes start with this
    "/communication",
  ];
  
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const isRestricted = isTeacher && nonAcademicPaths.some(path => currentPath.startsWith(path));

  return (
    <SidebarProvider>
        <div className="flex min-h-screen bg-background">
            <Sidebar collapsible="icon" className="border-r">
                <SidebarHeader className="p-4">
                    <Logo />
                </SidebarHeader>
                <SidebarContent>
                    <MainNav role={user.role} />
                </SidebarContent>
                <SidebarFooter>
                    <UserNav user={user} />
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <MobileHeader />
                <main className={cn("flex-1 p-4 sm:p-6 lg:p-8", isRestricted && "is-blurred")}>
                    {children}
                </main>
            </SidebarInset>
        </div>
    </SidebarProvider>
  );
}
