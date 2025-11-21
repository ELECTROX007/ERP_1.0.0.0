
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PlusCircle, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const salaryStructures = [
    { id: 'ss1', name: 'PGT Teacher', basic: '50%', hra: '20%', allowances: '10%', deductions: '10%' },
    { id: 'ss2', name: 'Accountant', basic: '45%', hra: '25%', allowances: '15%', deductions: '15%' },
    { id: 'ss3', name: 'Support Staff', basic: '60%', hra: '15%', allowances: '5%', deductions: '10%' },
];

const payrollRegister = [
    { id: 'STF003', name: 'Ms. Maria Garcia', gross: '₹75,000', deductions: '₹7,500', net: '₹67,500', status: 'Paid' },
    { id: 'STF005', name: 'Anjali Gupta', gross: '₹72,000', deductions: '₹7,200', net: '₹64,800', status: 'Paid' },
    { id: 'STF008', name: 'A. Kaur', gross: '₹70,000', deductions: '₹7,000', net: '₹63,000', status: 'Paid' },
];

export function Payroll() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payroll Management</CardTitle>
        <CardDescription>Manage salary structures, run monthly payroll, and distribute payslips.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="run">
            <TabsList>
                <TabsTrigger value="run">Run Payroll</TabsTrigger>
                <TabsTrigger value="structures">Salary Structures</TabsTrigger>
                <TabsTrigger value="payslips">Employee Payslips</TabsTrigger>
            </TabsList>
            <TabsContent value="run" className="mt-4">
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                        <CardTitle className="text-lg">Payroll Register - November 2023</CardTitle>
                        <Button>Run Payroll for November</Button>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader><TableRow><TableHead>Employee</TableHead><TableHead>Gross</TableHead><TableHead>Deductions</TableHead><TableHead>Net Pay</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {payrollRegister.map(p => (
                                    <TableRow key={p.id}>
                                        <TableCell>{p.name}</TableCell>
                                        <TableCell>{p.gross}</TableCell>
                                        <TableCell>{p.deductions}</TableCell>
                                        <TableCell className="font-semibold">{p.net}</TableCell>
                                        <TableCell><Badge variant="secondary" className="bg-green-100 text-green-800">{p.status}</Badge></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="structures" className="mt-4">
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                        <CardTitle className="text-lg">Salary Structures</CardTitle>
                        <Button><PlusCircle className="mr-2"/> Create Structure</Button>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader><TableRow><TableHead>Structure Name</TableHead><TableHead>Basic</TableHead><TableHead>HRA</TableHead><TableHead>Allowances</TableHead><TableHead>Deductions</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {salaryStructures.map(s => (
                                    <TableRow key={s.id}>
                                        <TableCell className="font-semibold">{s.name}</TableCell><TableCell>{s.basic}</TableCell><TableCell>{s.hra}</TableCell><TableCell>{s.allowances}</TableCell><TableCell>{s.deductions}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
             <TabsContent value="payslips" className="mt-4">
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center">
                        <CardTitle className="text-lg">Generated Payslips</CardTitle>
                        <Button><Send className="mr-2"/> Email All Payslips</Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-center py-8">Payslips for the selected month will be displayed here once payroll is run.</p>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
