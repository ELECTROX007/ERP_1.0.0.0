"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";
import { PieChart, Pie, Cell } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const pnlData = [
    { particular: 'Operating Income', isHeader: true },
    { particular: 'Tuition Fees', current: 1500000, previous: 1450000, change: 3.45 },
    { particular: 'Operating Expenses', isHeader: true, isExpense: true },
    { particular: 'Salaries', current: 850000, previous: 820000, change: 3.66, isExpense: true },
    { particular: 'Rent', current: 200000, previous: 200000, change: 0, isExpense: true },
    { particular: 'Net Operating Income', isHeader: true, current: 450000, previous: 430000, change: 4.65 },
];

const incomeGroupData = [
  { group: 'Tuition Fees', value: 1500000, fill: 'var(--color-tuition)' },
  { group: 'Transport Fees', value: 250000, fill: 'var(--color-transport)' },
  { group: 'Hostel Fees', value: 350000, fill: 'var(--color-hostel)' },
  { group: 'Other Income', value: 100000, fill: 'var(--color-other)' },
];

const chartConfig = {
  value: { label: "Amount" },
  tuition: { label: "Tuition Fees", color: "hsl(var(--chart-1))" },
  transport: { label: "Transport Fees", color: "hsl(var(--chart-2))" },
  hostel: { label: "Hostel Fees", color: "hsl(var(--chart-3))" },
  other: { label: "Other Income", color: "hsl(var(--chart-4))" },
};


export function IncomeCollection() {

  const formatCurrency = (value?: number) => {
    if (value === undefined) return '-';
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const formatChange = (value?: number) => {
    if (value === undefined) return '-';
    const sign = value > 0 ? '+' : '';
    const color = value > 0 ? 'text-green-600' : value < 0 ? 'text-destructive' : 'text-muted-foreground';
    return <span className={color}>{`${sign}${value.toFixed(2)}%`}</span>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle>Income Statement (Profit & Loss)</CardTitle>
                <CardDescription>View financial performance with multi-period comparison.</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="this-quarter">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Date Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-quarter">This Quarter</SelectItem>
                    <SelectItem value="last-quarter">Last Quarter</SelectItem>
                    <SelectItem value="this-year">This Fiscal Year</SelectItem>
                  </SelectContent>
                </Select>
                <Button>Generate</Button>
                <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/2">Particulars</TableHead>
                  <TableHead className="text-right">Current Period</TableHead>
                  <TableHead className="text-right">Previous Period</TableHead>
                  <TableHead className="text-right">Change (%)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pnlData.map((row) => (
                  <TableRow key={row.particular} className={row.isHeader ? "font-bold bg-muted/50" : ""}>
                    <TableCell className={row.isExpense ? "pl-10" : ""}>{row.particular}</TableCell>
                    <TableCell className="text-right">{formatCurrency(row.current)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(row.previous)}</TableCell>
                    <TableCell className="text-right">{formatChange(row.change)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Income Group Report</CardTitle>
                <CardDescription>Visualize the composition of the school's revenue streams.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[300px]">
                <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                    <Pie data={incomeGroupData} dataKey="value" nameKey="group" cx="50%" cy="50%" outerRadius={120} label>
                        {incomeGroupData.map((entry) => (
                            <Cell key={`cell-${entry.group}`} fill={entry.fill} />
                        ))}
                    </Pie>
                </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-1">
        <Card>
            <CardHeader>
                <CardTitle>Daily Collection Summary</CardTitle>
                <CardDescription>End-of-day reconciliation report for the finance office.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-around gap-4 text-center">
                    <div>
                        <p className="text-muted-foreground">Total Cash</p>
                        <p className="text-2xl font-bold">₹55,200</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Total Online</p>
                        <p className="text-2xl font-bold">₹1,25,000</p>
                    </div>
                </div>
                <Button className="w-full">Close Day & Finalize Transactions</Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
