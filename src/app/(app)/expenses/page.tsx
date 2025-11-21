
"use client";

import { PageHeader } from "@/components/page-header";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ExpenseDashboard } from "./dashboard";
import { Bills } from "./bills";
import { VendorsAndRecurring } from "./vendors-recurring";
import { Payroll } from "./payroll";

export default function ExpensesPage() {
  return (
    <div>
      <PageHeader
        title="Expense Management"
        description="Track, manage, and control all outgoing school expenses, from vendor bills to staff payroll."
      />
      <Tabs defaultValue="dashboard">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="bills">Bills</TabsTrigger>
          <TabsTrigger value="vendors">Vendors &amp; Recurring</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboard" className="mt-6">
          <ExpenseDashboard />
        </TabsContent>
        <TabsContent value="bills" className="mt-6">
          <Bills />
        </TabsContent>
        <TabsContent value="vendors" className="mt-6">
          <VendorsAndRecurring />
        </TabsContent>
        <TabsContent value="payroll" className="mt-6">
          <Payroll />
        </TabsContent>
        <TabsContent value="reports" className="mt-6">
          <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed mt-4">
            <p className="text-muted-foreground">Reporting & Analytics Coming Soon</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
