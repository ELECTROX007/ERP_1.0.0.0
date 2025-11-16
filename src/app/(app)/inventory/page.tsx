
"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InventoryControl } from "./inventory-control";
import { ProcurementManagement } from "./procurement-management";

export default function InventoryPage() {
  return (
    <div>
      <PageHeader
        title="Inventory & Asset Management"
        description="Track and manage all school assets, from furniture to lab equipment."
      />
      <Tabs defaultValue="inventory">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="inventory">Inventory Control</TabsTrigger>
            <TabsTrigger value="procurement">Procurement & Asset Management</TabsTrigger>
        </TabsList>
        <TabsContent value="inventory" className="mt-6">
            <InventoryControl />
        </TabsContent>
        <TabsContent value="procurement" className="mt-6">
            <ProcurementManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
