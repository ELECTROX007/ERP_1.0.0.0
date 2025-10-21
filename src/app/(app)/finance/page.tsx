"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { CircleDollarSign, Receipt } from "lucide-react";
import { StudentFeeLedger } from "./student-fee-ledger";
import { FeeDashboard } from "./fee-dashboard";
import { CreateInvoice } from "./create-invoice";
import { FeeStructures } from "./fee-structures";
import { ManageReceipts } from "./manage-receipts";

export default function FinancePage() {
  return (
    <div>
      <PageHeader
        title="Fee Collection"
        description="Manage the entire lifecycle of student fees—from structures and invoices to payments and tracking."
      >
        <Button>
          <Receipt className="mr-2 h-4 w-4" /> Collect Fee
        </Button>
      </PageHeader>
      <Tabs defaultValue="student-ledger">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="student-ledger">Student Ledger</TabsTrigger>
          <TabsTrigger value="create-invoice">Create Invoice</TabsTrigger>
          <TabsTrigger value="manage-receipts">Manage Receipts</TabsTrigger>
          <TabsTrigger value="fee-structures">Fee Structures</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboard" className="mt-6">
          <FeeDashboard />
        </TabsContent>
        <TabsContent value="student-ledger" className="mt-6">
          <StudentFeeLedger />
        </TabsContent>
        <TabsContent value="create-invoice" className="mt-6">
            <CreateInvoice />
        </TabsContent>
        <TabsContent value="manage-receipts" className="mt-6">
            <ManageReceipts />
        </TabsContent>
        <TabsContent value="fee-structures" className="mt-6">
            <FeeStructures />
        </TabsContent>
      </Tabs>
    </div>
  );
}
