
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StudentSupport } from "./student-support";
import { TeacherDevelopment } from "./teacher-development";
import { ParentConnection } from "./parent-connection";
import { SpecializedSupport } from "./specialized-support";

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
          <TabsTrigger value="parent-connection">Parent Connection</TabsTrigger>
          <TabsTrigger value="specialized-support">Specialized Support</TabsTrigger>
        </TabsList>
        <TabsContent value="student-support" className="mt-6">
          <StudentSupport />
        </TabsContent>
        <TabsContent value="teacher-development" className="mt-6">
          <TeacherDevelopment />
        </TabsContent>
        <TabsContent value="parent-connection" className="mt-6">
          <ParentConnection />
        </TabsContent>
        <TabsContent value="specialized-support" className="mt-6">
          <SpecializedSupport />
        </TabsContent>
      </Tabs>
    </div>
  );
}
