
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardEcosystem } from "./dashboard-ecosystem";
import { IndividualStudentProfile } from "./individual-student-profile";
import { CohortAnalytics } from "./cohort-analytics";
import { ReportsGenerator } from "./reports-generator";


export default function ProgressAnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Student Progress & Analytics"
        description="The analytical brain of the school, transforming data into actionable insights."
      />
      <Tabs defaultValue="dashboards">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboards">Dashboards</TabsTrigger>
          <TabsTrigger value="student-profile">Individual Student Profile</TabsTrigger>
          <TabsTrigger value="cohort-analytics">Cohort Analytics</TabsTrigger>
          <TabsTrigger value="reports-generator">Reports Generator</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboards" className="mt-6">
          <DashboardEcosystem />
        </TabsContent>
        <TabsContent value="student-profile" className="mt-6">
          <IndividualStudentProfile />
        </TabsContent>
        <TabsContent value="cohort-analytics" className="mt-6">
            <CohortAnalytics />
        </TabsContent>
        <TabsContent value="reports-generator" className="mt-6">
            <ReportsGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
