"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";
import { BarChart, Bar, XAxis, YAxis } from "recharts";

const expenseData = [
  { group: 'Payroll', value: 850000, fill: 'var(--color-payroll)' },
  { group: 'Academics', value: 150000, fill: 'var(--color-academics)' },
  { group: 'Utilities', value: 75000, fill: 'var(--color-utilities)' },
  { group: 'Infrastructure', value: 180000, fill: 'var(--color-infra)' },
  { group: 'Transport', value: 95000, fill: 'var(--color-transport)' },
  { group: 'Other', value: 50000, fill: 'var(--color-other)' },
];

const budgetData = [
    { name: 'Salaries', budget: 850000, actual: 850000 },
    { name: 'Infrastructure', budget: 150000, actual: 180000 },
    { name: 'Utilities', budget: 80000, actual: 75000 },
];

const expenseChartConfig = {
  value: { label: "Amount" },
  payroll: { label: "Payroll", color: "hsl(var(--chart-1))" },
  academics: { label: "Academics", color: "hsl(var(--chart-2))" },
  utilities: { label: "Utilities", color: "hsl(var(--chart-3))" },
  infra: { label: "Infrastructure", color: "hsl(var(--chart-4))" },
  transport: { label: "Transport", color: "hsl(var(--chart-5))" },
  other: { label: "Other", color: "hsl(var(--muted))" },
};


export function ExpenseAndProfitability() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Expense Group Report</CardTitle>
          <CardDescription>Visualize the composition of the school's expenses.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={expenseChartConfig} className="mx-auto aspect-square h-[300px]">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
              <Pie data={expenseData} dataKey="value" nameKey="group" cx="50%" cy="50%" outerRadius={120} label>
                 {expenseData.map((entry) => (
                  <Cell key={`cell-${entry.group}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Budget vs. Actual Report</CardTitle>
          <CardDescription>Compare budgeted amounts with actual spending for key categories.</CardDescription>
        </CardHeader>
        <CardContent>
           <ChartContainer config={{}} className="h-[300px] w-full">
                <BarChart data={budgetData} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" tickLine={false} axisLine={false} />
                    <YAxis tickFormatter={(value) => `₹${Number(value)/1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="budget" fill="hsl(var(--chart-2))" radius={4} name="Budget" />
                    <Bar dataKey="actual" fill="hsl(var(--chart-1))" radius={4} name="Actual" />
                </BarChart>
            </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
