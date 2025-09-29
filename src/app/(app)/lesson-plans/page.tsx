
"use client";

import { PageHeader } from "@/components/page-header";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { LessonPlanner } from "./lesson-planner";
import { ResourceRepository } from "./resource-repository";
import { CollaborationHub } from "./collaboration-hub";
import { ApprovalWorkflow } from "./approval-workflow";

export default function LessonPlansPage() {
  return (
    <div>
      <PageHeader
        title="Lesson Plans"
        description="A powerful, integrated system to streamline curriculum delivery."
      />
      <Tabs defaultValue="planner">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="planner">Lesson Planner</TabsTrigger>
          <TabsTrigger value="repository">Digital Resource Repository</TabsTrigger>
          <TabsTrigger value="collaboration">Collaboration Hub</TabsTrigger>
          <TabsTrigger value="approval">Submission & Approval</TabsTrigger>
        </TabsList>
        <TabsContent value="planner" className="mt-6">
          <LessonPlanner />
        </TabsContent>
        <TabsContent value="repository" className="mt-6">
          <ResourceRepository />
        </TabsContent>
        <TabsContent value="collaboration" className="mt-6">
          <CollaborationHub />
        </TabsContent>
        <TabsContent value="approval" className="mt-6">
          <ApprovalWorkflow />
        </TabsContent>
      </Tabs>
    </div>
  );
}
