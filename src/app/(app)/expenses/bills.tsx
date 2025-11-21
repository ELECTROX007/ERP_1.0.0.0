
"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { PlusCircle, Search, MoreHorizontal } from "lucide-react";
import { cn } from '@/lib/utils';
import { initialBills } from '@/lib/placeholder-data';
import { RecordBillDialog } from './record-bill-dialog';

export function Bills() {
  const [bills, setBills] = useState(initialBills || []);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBills = useMemo(() => {
    if (!bills) return [];
    return bills.filter(bill => 
      bill.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bill.billNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [bills, searchQuery]);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Bill Management</CardTitle>
                <CardDescription>Record, approve, and track all vendor bills and payments.</CardDescription>
            </div>
            <RecordBillDialog />
        </div>
        <div className="relative mt-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search by vendor or bill number..." 
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vendor</TableHead>
              <TableHead>Bill #</TableHead>
              <TableHead>Bill Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBills.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.vendor}</TableCell>
                <TableCell>{bill.billNumber}</TableCell>
                <TableCell>{bill.billDate}</TableCell>
                <TableCell>{bill.dueDate}</TableCell>
                <TableCell>₹{bill.amount.toLocaleString('en-IN')}</TableCell>
                <TableCell>
                  <Badge variant={
                      bill.status === 'Paid' ? 'secondary' : 
                      bill.status === 'Approved' ? 'default' : 
                      'outline'
                  } className={cn({
                      'bg-green-100 text-green-800': bill.status === 'Paid',
                      'bg-yellow-100 text-yellow-800': bill.status === 'Pending Approval',
                      'bg-blue-100 text-blue-800': bill.status === 'Approved',
                  })}>
                    {bill.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>View Bill</DropdownMenuItem>
                      <DropdownMenuItem>Approve</DropdownMenuItem>
                      <DropdownMenuItem>Mark as Paid</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
