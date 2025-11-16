
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StudentSupport } from "./student-support";
import { TeacherDevelopment } from "./teacher-development";

export default function SupportPage() {
  return (
    <div>
      <PageHeader
        title="Support & Development"
        description="A proactive ecosystem for academic intervention, career counseling, and holistic student wellness."
      />
      <Tabs defaultValue="student-support">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="student-support">Student Support</TabsTrigger>
          <TabsTrigger value="teacher-development">Teacher Development</TabsTrigger>
          <TabsTrigger value="parent-connection" disabled>Parent Connection</TabsTrigger>
          <TabsTrigger value="specialized-support" disabled>Specialized Support</TabsTrigger>
        </TabsList>
        <TabsContent value="student-support" className="mt-6">
          <StudentSupport />
        </TabsContent>
        <TabsContent value="teacher-development" className="mt-6">
          <TeacherDevelopment />
        </TabsContent>
      </Tabs>
    </div>
  );
}
