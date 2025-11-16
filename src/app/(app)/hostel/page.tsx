
"use client";

import { PageHeader } from "@/components/page-header";

export default function HostelPage() {
  return (
    <div>
      <PageHeader
        title="Hostel Management"
        description="Manage hostel allocation, attendance, and facilities."
      />
      <div className="text-center text-muted-foreground p-8 border rounded-lg">
        Hostel management features will be implemented here.
      </div>
    </div>
  );
}
