

"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StaffAccessTab } from "./staff-access-tab";
import { StudentAccessTab } from "./student-access-tab";

export default function CommunicationPage() {
  return (
    <div>
      <PageHeader
        title="User Access Control"
        description="Manage permissions and login credentials for all users."
      />
      <Tabs defaultValue="staff">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="staff">Staff Access</TabsTrigger>
          <TabsTrigger value="students">Student Access</TabsTrigger>
        </TabsList>
        <TabsContent value="staff" className="mt-6">
          <StaffAccessTab />
        </TabsContent>
        <TabsContent value="students" className="mt-6">
          <StudentAccessTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
