
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const vendors = [
  { id: 'SUP001', name: 'Global Stationery Supplies', category: 'Stationery', status: 'Active' },
  { id: 'SUP002', name: 'Modern Tech Solutions', category: 'Electronics', status: 'Active' },
  { id: 'SUP003', name: 'Scholastic Books Inc.', category: 'Books', status: 'Active' },
];

const recurring = [
  { id: 'REC001', vendor: 'City Power & Light', category: 'Utilities', amount: '₹1,20,000', frequency: 'Monthly', nextDueDate: '2024-11-25' },
  { id: 'REC002', vendor: 'EduSoftware Inc.', category: 'Software', amount: '₹80,000', frequency: 'Annually', nextDueDate: '2025-01-15' },
  { id: 'REC003', vendor: 'Prime Properties', category: 'Rent', amount: '₹3,00,000', frequency: 'Monthly', nextDueDate: '2024-12-01' },
];

export function VendorsAndRecurring() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vendors & Recurring Expenses</CardTitle>
        <CardDescription>Manage your supplier database and set up automated templates for recurring bills.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="vendors">
          <TabsList>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="recurring">Recurring Expenses</TabsTrigger>
          </TabsList>
          <TabsContent value="vendors" className="mt-4">
            <Card>
                <CardHeader className="flex flex-row justify-between items-center">
                    <CardTitle className="text-lg">Vendor List</CardTitle>
                    <Button><PlusCircle className="mr-2 h-4 w-4"/> Create Vendor</Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vendor Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {vendors.map(v => (
                                <TableRow key={v.id}>
                                    <TableCell className="font-medium">{v.name}</TableCell>
                                    <TableCell>{v.category}</TableCell>
                                    <TableCell><Badge>{v.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal/></Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Edit</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="recurring" className="mt-4">
            <Card>
                <CardHeader className="flex flex-row justify-between items-center">
                    <CardTitle className="text-lg">Recurring Expense Templates</CardTitle>
                    <Button><PlusCircle className="mr-2 h-4 w-4"/> Create Template</Button>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vendor</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Frequency</TableHead>
                                <TableHead>Next Due Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recurring.map(r => (
                                <TableRow key={r.id}>
                                    <TableCell>{r.vendor}</TableCell>
                                    <TableCell>{r.category}</TableCell>
                                    <TableCell>{r.amount}</TableCell>
                                    <TableCell>{r.frequency}</TableCell>
                                    <TableCell>{r.nextDueDate}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal/></Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Edit</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
