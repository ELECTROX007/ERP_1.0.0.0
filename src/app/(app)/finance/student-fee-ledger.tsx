
"use client";

import { useState, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Printer, Search, Send, Loader2 } from "lucide-react";
import Link from "next/link";
import { useApp } from '@/context/app-context';
import { Student } from '@/lib/placeholder-data';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const LedgerStatCard = ({ title, value, colorClass, isCurrency = true }: { title: string; value: number; colorClass: string; isCurrency?: boolean }) => (
    <div className="flex flex-col items-center justify-center rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className={`text-2xl font-bold ${colorClass}`}>
            {isCurrency ? `₹${value.toLocaleString('en-IN')}` : value}
        </p>
    </div>
);


export function StudentFeeLedger() {
    const { students, invoices, feePayments, loading } = useApp();
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const ledgerData = useMemo(() => {
        if (!selectedStudent || !invoices || !feePayments) return { summary: null, transactions: [] };

        const studentInvoices = invoices.filter(inv => inv.studentId === selectedStudent.id);
        const studentPayments = feePayments.filter(pay => pay.studentId === selectedStudent.id);

        const summary = {
            totalPayable: studentInvoices.reduce((acc, inv) => acc + inv.totalAmount, 0),
            totalPaid: studentPayments.reduce((acc, pay) => acc + pay.amount, 0),
            totalDiscounts: studentInvoices.reduce((acc, inv) => acc + (inv.items.reduce((itemAcc, item) => itemAcc + (item.discount || 0), 0)), 0),
        };
        const currentBalance = summary.totalPayable - summary.totalPaid - summary.totalDiscounts;

        const transactions = [
            ...studentInvoices.map(inv => ({
                date: inv.invoiceDate,
                particulars: `Invoice #${inv.invoiceNumber}`,
                invoice: inv.invoiceNumber,
                debit: inv.totalAmount,
                credit: null,
            })),
            ...studentPayments.map(pay => ({
                date: pay.paymentDate,
                particulars: `Payment Received (Receipt #${pay.receiptNumber})`,
                invoice: null,
                debit: null,
                credit: pay.amount,
            })),
        ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        
        let balance = 0;
        const transactionsWithBalance = transactions.map(t => {
            balance += (t.debit || 0) - (t.credit || 0);
            return { ...t, balance };
        });

        return { summary: {...summary, currentBalance }, transactions: transactionsWithBalance };

    }, [selectedStudent, invoices, feePayments]);

    const getInitials = (name: string = '') => {
        const names = name.split(' ');
        if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`;
        }
        return name.substring(0, 2);
    };
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>Student Fee Ledger</CardTitle>
                <CardDescription>Search for a student to view their complete financial history.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="mb-6">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant="outline"
                            role="combobox"
                            className={cn("w-full md:w-1/2 justify-between", !selectedStudent && "text-muted-foreground")}
                            >
                            {selectedStudent
                                ? `${selectedStudent.firstName} ${selectedStudent.lastName}`
                                : "Select a student..."}
                            <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-full md:w-[--radix-popover-trigger-width] p-0">
                            <Command>
                                <CommandInput placeholder="Search student..." />
                                <CommandEmpty>No student found.</CommandEmpty>
                                <CommandGroup>
                                {students.map((student) => (
                                    <CommandItem
                                    value={`${student.firstName} ${student.lastName}`}
                                    key={student.id}
                                    onSelect={() => setSelectedStudent(student)}
                                    >
                                    <Check
                                        className={cn("mr-2 h-4 w-4", selectedStudent?.id === student.id ? "opacity-100" : "opacity-0")}
                                    />
                                    {student.firstName} {student.lastName} (Grade {student.grade})
                                    </CommandItem>
                                ))}
                                </CommandGroup>
                            </Command>
                        </PopoverContent>
                    </Popover>
                </div>

                {loading.students || loading.invoices || loading.feePayments ? (
                    <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/></div>
                ) : selectedStudent ? (
                    <div className="mb-6 rounded-lg border p-6">
                        <div className="flex flex-wrap items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-16 w-16">
                                    <AvatarImage src={selectedStudent.avatar} />
                                    <AvatarFallback>{getInitials(`${selectedStudent.firstName} ${selectedStudent.lastName}`)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="text-xl font-semibold">{selectedStudent.firstName} {selectedStudent.lastName}</h3>
                                    <p className="text-sm text-muted-foreground">ID: {selectedStudent.id} | Class: {selectedStudent.grade} {selectedStudent.section}</p>
                                    <Link href="#" className="text-sm text-primary hover:underline">
                                        Fee Structure: {selectedStudent.feeStructureId || "Not Assigned"}
                                    </Link>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Button variant="outline"><Send className="mr-2 h-4 w-4"/> Send Reminder</Button>
                                <Button variant="outline"><Printer className="mr-2 h-4 w-4"/> Print Statement</Button>
                                <Button>Receive Payment</Button>
                            </div>
                        </div>

                        {ledgerData.summary && (
                             <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                                <LedgerStatCard title="Total Payable" value={ledgerData.summary.totalPayable} colorClass="text-foreground" />
                                <LedgerStatCard title="Total Paid" value={ledgerData.summary.totalPaid} colorClass="text-green-600" />
                                <LedgerStatCard title="Total Discounts" value={ledgerData.summary.totalDiscounts} colorClass="text-blue-600" />
                                <LedgerStatCard title="Current Balance" value={ledgerData.summary.currentBalance} colorClass="text-orange-600" />
                                <LedgerStatCard title="Overdue Amount" value={0} colorClass="text-destructive" />
                            </div>
                        )}
                       
                    </div>
                ) : null}

                {selectedStudent && (
                    <div className="overflow-x-auto rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Particulars</TableHead>
                                    <TableHead>Invoice #</TableHead>
                                    <TableHead className="text-right">Debit (₹)</TableHead>
                                    <TableHead className="text-right">Credit (₹)</TableHead>
                                    <TableHead className="text-right">Balance (₹)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ledgerData.transactions.length > 0 ? (
                                    ledgerData.transactions.map((item, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{item.date}</TableCell>
                                            <TableCell className="font-medium">{item.particulars}</TableCell>
                                            <TableCell>{item.invoice || '-'}</TableCell>
                                            <TableCell className="text-right">{item.debit ? item.debit.toLocaleString('en-IN') : '-'}</TableCell>
                                            <TableCell className="text-right text-green-600">{item.credit ? item.credit.toLocaleString('en-IN') : '-'}</TableCell>
                                            <TableCell className="text-right font-medium">{item.balance.toLocaleString('en-IN')}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6} className="h-24 text-center">
                                            No financial history found for this student.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
