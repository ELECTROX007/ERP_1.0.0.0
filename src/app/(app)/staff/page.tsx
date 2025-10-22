
"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StaffDirectory } from "./staff-directory";
import { LeaveManagement } from "./leave/leave-management";
import { PerformanceManagement } from "./performance/performance-management";
import { StaffAttendanceLeave } from "./attendance-leave";

export default function StaffPage() {
  return (
    <div>
      <PageHeader
        title="Staff Management"
        description="Manage staff profiles, roles, and administrative operations."
      >
        <Button asChild>
          <Link href="/staff/add">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Staff Member
          </Link>
        </Button>
      </PageHeader>

      <Tabs defaultValue="database">
        <TabsList>
          <TabsTrigger value="database">Staff Database</TabsTrigger>
          <TabsTrigger value="attendance">Attendance &amp; Leave</TabsTrigger>
          <TabsTrigger value="performance">Performance Management</TabsTrigger>
        </TabsList>
        <TabsContent value="database" className="mt-6">
          <StaffDirectory />
        </TabsContent>
        <TabsContent value="attendance" className="mt-6">
          <StaffAttendanceLeave />
        </TabsContent>
        <TabsContent value="performance" className="mt-6">
          <PerformanceManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
