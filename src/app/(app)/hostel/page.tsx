
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HostelInfrastructure } from "./hostel-infrastructure";
import { ResidentLife } from "./resident-life";

export default function HostelPage() {
  return (
    <div>
      <PageHeader
        title="Hostel Management"
        description="Manage hostel allocation, attendance, and facilities."
      />
      <Tabs defaultValue="infrastructure">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="infrastructure">Hostel Infrastructure Mgmt</TabsTrigger>
          <TabsTrigger value="resident-life">Resident Life Mgmt</TabsTrigger>
        </TabsList>
        <TabsContent value="infrastructure" className="mt-6">
          <HostelInfrastructure />
        </TabsContent>
        <TabsContent value="resident-life" className="mt-6">
          <ResidentLife />
        </TabsContent>
      </Tabs>
    </div>
  );
}
