
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { DollarSign, FileText, Clock, ShoppingCart } from "lucide-react";

const kpiData = [
    { title: "Total Expenses This Month", value: "₹5,70,000", description: "-2% from last month", icon: <DollarSign /> },
    { title: "Highest Expense Category", value: "Staff Payroll", description: "₹4,50,000", icon: <FileText /> },
    { title: "Pending Payments", value: "₹90,000", description: "2 pending bills", icon: <Clock />, isWarning: true },
    { title: "Total Transactions", value: "34", description: "This month", icon: <ShoppingCart /> },
];

const chartData = [
  { name: 'Payroll', value: 450000 },
  { name: 'Utilities', value: 55000 },
  { name: 'Academics', value: 35000 },
  { name: 'Transport', value: 20000 },
  { name: 'Maintenance', value: 10000 },
];

export function ExpenseDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((item) => (
          <Card key={item.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
              <div className="text-muted-foreground">{item.icon}</div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${item.isWarning ? 'text-yellow-600' : ''}`}>{item.value}</div>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Expense Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${Number(value) / 1000}k`}/>
                <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
