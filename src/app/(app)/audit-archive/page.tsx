
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RecyclingBin } from "./recycling-bin";
import { AuditTrail } from "./audit-trail";

export default function AuditArchivePage() {
  return (
    <div>
      <PageHeader
        title="Audit, Archive & Recycling Bin"
        description="Ensure accountability, traceability, and recoverability for all financial records."
      />
      <Tabs defaultValue="recycling-bin">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recycling-bin">Recycling Bin</TabsTrigger>
          <TabsTrigger value="audit-trail">Audit Trail</TabsTrigger>
        </TabsList>
        <TabsContent value="recycling-bin" className="mt-6">
          <RecyclingBin />
        </TabsContent>
        <TabsContent value="audit-trail" className="mt-6">
          <AuditTrail />
        </TabsContent>
      </Tabs>
    </div>
  );
}
