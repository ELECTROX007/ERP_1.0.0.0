"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download } from "lucide-react";

const ledgerData = [
  { date: '2023-10-01', particulars: 'Opening Balance', debit: null, credit: null, balance: 50000 },
  { date: '2023-10-05', particulars: 'Fee Payment - INV-00124', debit: null, credit: 10000, balance: 40000 },
  { date: '2023-10-10', particulars: 'Cash Deposit', debit: null, credit: 25200, balance: 14800 },
  { date: '2023-10-15', particulars: 'Salary Disbursement - Oct', debit: 820000, credit: null, balance: -805200 },
];

export function LedgersAndTax() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <CardTitle>General Ledger (GL)</CardTitle>
                    <CardDescription>Detailed audit trail for any specific ledger account.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Select defaultValue="cash">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Account" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="cash">Cash Account</SelectItem>
                            <SelectItem value="tuition">Tuition Fees Income</SelectItem>
                            <SelectItem value="salaries">Salaries Expense</SelectItem>
                        </SelectContent>
                    </Select>
                    <Input type="date" defaultValue="2023-10-01" className="w-auto"/>
                    <Input type="date" defaultValue="2023-10-31" className="w-auto"/>
                    <Button>Generate</Button>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Particulars</TableHead>
                <TableHead className="text-right">Debit</TableHead>
                <TableHead className="text-right">Credit</TableHead>
                <TableHead className="text-right">Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ledgerData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.particulars}</TableCell>
                  <TableCell className="text-right text-destructive">{row.debit ? `₹${row.debit.toLocaleString('en-IN')}` : '-'}</TableCell>
                  <TableCell className="text-right text-green-600">{row.credit ? `₹${row.credit.toLocaleString('en-IN')}` : '-'}</TableCell>
                  <TableCell className="text-right font-medium">{`₹${row.balance.toLocaleString('en-IN')}`}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Tax & Compliance Reports</CardTitle>
          <CardDescription>Generate statutory reports for auditing and filing purposes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-between">
                GST / VAT Report
                <Download className="h-4 w-4" />
            </Button>
             <Button variant="outline" className="w-full justify-between">
                TDS Report
                <Download className="h-4 w-4" />
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
