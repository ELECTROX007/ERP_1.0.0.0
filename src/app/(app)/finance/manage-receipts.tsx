"use client";

import { useMemo, useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export function ManageReceipts() {
  const { feePayments, loading } = useApp();
  const [paymentModeFilter, setPaymentModeFilter] = useState('All');
  
  const filteredReceipts = useMemo(() => {
    return feePayments.filter(receipt => {
        const paymentModeMatch = paymentModeFilter === 'All' || receipt.mode === paymentModeFilter;
        // Add more filters here (date range, receiver) as needed
        return paymentModeMatch;
    });
  }, [feePayments, paymentModeFilter]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Receipt Register</CardTitle>
        <CardDescription>
          View, manage, and void all issued payment receipts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-4 mb-6">
            <Input type="text" placeholder="Date Range" className="w-auto" />
            <Select value={paymentModeFilter} onValueChange={setPaymentModeFilter}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Payment Mode" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="All">All Modes</SelectItem>
                    <SelectItem value="Online">Online</SelectItem>
                    <SelectItem value="Cash">Cash</SelectItem>
                    <SelectItem value="Cheque">Cheque</SelectItem>
                    <SelectItem value="Card">Card</SelectItem>
                </SelectContent>
            </Select>
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Receiver" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Receivers</SelectItem>
                    {/* Add receiver options here if available */}
                </SelectContent>
            </Select>
            <Button>Filter</Button>
        </div>

        {loading.feePayments ? (
            <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        ) : (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Receipt #</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Payment Mode</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredReceipts.map(receipt => (
                        <TableRow key={receipt.id}>
                            <TableCell className="font-mono">{receipt.receiptNumber}</TableCell>
                            <TableCell>{receipt.paymentDate}</TableCell>
                            <TableCell>{/* Logic to get student name from ID needed */}</TableCell>
                            <TableCell>{formatCurrency(receipt.amount)}</TableCell>
                            <TableCell>{receipt.mode}</TableCell>
                            <TableCell>
                                <Badge variant={receipt.status === 'Voided' ? 'destructive' : 'default'} className={cn({ 'bg-blue-100 text-blue-800': receipt.status !== 'Voided' })}>
                                    {receipt.status || 'Valid'}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4"/>
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <DropdownMenuItem>View/Print</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
                                            Void Receipt
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        )}
      </CardContent>
    </Card>
  );
}
