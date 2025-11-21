"use client";

import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IncomeCollection } from "./income-collection";
import { ReceivablesAndOutstanding } from "./receivables-outstanding";
import { ExpenseAndProfitability } from "./expense-profitability";
import { LedgersAndTax } from "./ledgers-tax";


export default function FinancialReportsPage() {
  return (
    <div>
      <PageHeader
        title="Financial Reports & Analytics"
        description="The analytical brain of the school, transforming data into actionable insights."
      />
      <Tabs defaultValue="income">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="income">Income & Collection</TabsTrigger>
          <TabsTrigger value="receivables">Receivables & Outstanding</TabsTrigger>
          <TabsTrigger value="expense">Expense & Profitability</TabsTrigger>
          <TabsTrigger value="ledgers">Ledgers & Tax</TabsTrigger>
        </TabsList>
        <TabsContent value="income" className="mt-6">
          <IncomeCollection />
        </TabsContent>
        <TabsContent value="receivables" className="mt-6">
          <ReceivablesAndOutstanding />
        </TabsContent>
        <TabsContent value="expense" className="mt-6">
          <ExpenseAndProfitability />
        </TabsContent>
        <TabsContent value="ledgers" className="mt-6">
          <LedgersAndTax />
        </TabsContent>
      </Tabs>
    </div>
  );
}
