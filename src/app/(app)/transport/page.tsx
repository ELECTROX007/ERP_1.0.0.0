"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FleetManagement } from "./fleet-management";
import { OperationsSafety } from "./operations-safety";

export default function TransportPage() {
  return (
    <div>
      <PageHeader
        title="Transport Management"
        description="Oversee the school's transportation network for safety and efficiency."
      />
      <Tabs defaultValue="fleet">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="fleet">Fleet Management</TabsTrigger>
          <TabsTrigger value="operations">Operations & Safety</TabsTrigger>
        </TabsList>
        <TabsContent value="fleet" className="mt-6">
          <FleetManagement />
        </TabsContent>
        <TabsContent value="operations" className="mt-6">
          <OperationsSafety />
        </TabsContent>
      </Tabs>
    </div>
  );
}
