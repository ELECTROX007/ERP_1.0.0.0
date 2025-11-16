
"use client";

import { PageHeader } from "@/components/page-header";

export default function InventoryPage() {
  return (
    <div>
      <PageHeader
        title="Inventory & Asset Management"
        description="Track and manage all school assets, from furniture to lab equipment."
      />
      <div className="text-center text-muted-foreground p-8 border rounded-lg">
        Inventory and asset management features will be implemented here.
      </div>
    </div>
  );
}
