
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Send, Download, BarChart as BarChartIcon } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const balanceData = [
  { student: 'Priya Sharma', parent: 'Rohan Sharma', contact: '9876543210', amountDue: 5000, overdueDays: 15 },
  { student: 'Amit Singh', parent: 'Vijay Singh', contact: '9876543212', amountDue: 2500, overdueDays: 32 },
  { student: 'Alok Nath', parent: 'Sanjay Nath', contact: '9876543220', amountDue: 12500, overdueDays: 95 },
];

const agedData = [
  { range: 'Current', amount: 50000 },
  { range: '1-30 Days', amount: 25000 },
  { range: '31-60 Days', amount: 15000 },
  { range: '61-90 Days', amount: 5000 },
  { range: '>90 Days', amount: 12500 },
];

export function ReceivablesAndOutstanding() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <CardTitle>Balance Fees Statement</CardTitle>
                    <CardDescription>Master report for all outstanding student dues.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Select defaultValue="9">
                        <SelectTrigger className="w-[120px]"><SelectValue placeholder="Class"/></SelectTrigger>
                        <SelectContent><SelectItem value="9">Class 9</SelectItem></SelectContent>
                    </Select>
                    <Select defaultValue="tuition">
                        <SelectTrigger className="w-[180px]"><SelectValue placeholder="Fee Type"/></SelectTrigger>
                        <SelectContent><SelectItem value="tuition">Tuition Fee</SelectItem></SelectContent>
                    </Select>
                    <Button variant="outline"><Send className="mr-2 h-4 w-4"/> Send Reminders</Button>
                    <Button variant="outline"><Download className="mr-2 h-4 w-4"/> Export</Button>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead>Parent Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Amount Due</TableHead>
                <TableHead>Overdue By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {balanceData.map((row) => (
                <TableRow key={row.student}>
                  <TableCell>{row.student}</TableCell>
                  <TableCell>{row.parent}</TableCell>
                  <TableCell>{row.contact}</TableCell>
                  <TableCell>₹{row.amountDue.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge variant={row.overdueDays > 60 ? "destructive" : "secondary"}>
                      {row.overdueDays} days
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Aged Debtors Analysis</CardTitle>
          <CardDescription>Breakdown of outstanding dues by aging buckets.</CardDescription>
        </CardHeader>
        <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={agedData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                    <XAxis type="number" tickFormatter={(value) => `₹${Number(value)/1000}k`} />
                    <YAxis type="category" dataKey="range" width={80} />
                    <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                    <Bar dataKey="amount" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
