
"use client";

import { useMemo } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { isSameMonth, parseISO } from 'date-fns';

const StatCard = ({ title, value, subValue, colorClass, isCurrency = true }: { title: string; value: number; subValue?: string; colorClass?: string; isCurrency?: boolean }) => {
    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className={`text-2xl font-bold ${colorClass}`}>
                    {isCurrency ? formatCurrency(value) : value}
                </div>
                {subValue && <p className="text-xs text-muted-foreground">{subValue}</p>}
            </CardContent>
        </Card>
    )
};


export function FeeDashboard() {
    const { invoices, feePayments, students, loading } = useApp();

    const financialSummary = useMemo(() => {
        if (!invoices.length || !feePayments.length) {
            return { totalFeesMonth: 0, feesCollectedMonth: 0, outstandingDues: 0, concessionsAppliedMonth: 0, recentPayments: [] };
        }
        
        const now = new Date();

        const totalFeesMonth = invoices
            .filter(inv => isSameMonth(parseISO(inv.invoiceDate), now))
            .reduce((sum, inv) => sum + inv.totalAmount, 0);

        const feesCollectedMonth = feePayments
            .filter(p => isSameMonth(parseISO(p.paymentDate), now))
            .reduce((sum, p) => sum + p.amount, 0);

        const totalBilled = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
        const totalPaid = feePayments.reduce((sum, p) => sum + p.amount, 0);
        const totalDiscounts = invoices.reduce((sum, inv) => sum + inv.items.reduce((s, i) => s + (i.discount || 0), 0), 0);

        const outstandingDues = totalBilled - totalPaid - totalDiscounts;

        const concessionsAppliedMonth = invoices
            .filter(inv => isSameMonth(parseISO(inv.invoiceDate), now))
            .reduce((sum, inv) => sum + inv.items.reduce((s, i) => s + (i.discount || 0), 0), 0);
        
        const recentPayments = feePayments.slice(0, 5).map(payment => {
            const invoice = invoices.find(inv => inv.id === payment.invoiceId);
            const student = students.find(stu => stu.id === payment.studentId);
            const dueAmount = invoice ? invoice.totalAmount - payment.amount : 0;
            let status: 'Paid' | 'Partial' | 'Unpaid' = 'Paid';
            if (invoice) {
                if(dueAmount > 0) status = 'Partial';
                if(payment.amount === 0) status = 'Unpaid';
            }

            return {
                ...payment,
                invoiceId: invoice?.invoiceNumber || payment.invoiceId,
                studentName: student ? `${student.firstName} ${student.lastName}` : 'Unknown',
                class: student ? `${student.grade}${student.section}` : '-',
                totalAmount: invoice?.totalAmount || payment.amount,
                dueAmount: dueAmount,
                status
            }
        });

        return { totalFeesMonth, feesCollectedMonth, outstandingDues, concessionsAppliedMonth, recentPayments };

    }, [invoices, feePayments, students]);


    if (loading.invoices || loading.feePayments || loading.students) {
        return (
            <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}
                </div>
                <Skeleton className="h-96 w-full" />
            </div>
        )
    }

  return (
    <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Fees This Month" value={financialSummary.totalFeesMonth} subValue="+5% from last month" />
            <StatCard title="Fees Collected" value={financialSummary.feesCollectedMonth} subValue={`${((financialSummary.feesCollectedMonth / (financialSummary.totalFeesMonth || 1)) * 100).toFixed(1)}% collected`} colorClass="text-green-600" />
            <StatCard title="Outstanding Dues" value={financialSummary.outstandingDues} subValue="Across 45 students" colorClass="text-destructive" />
            <StatCard title="Concessions Applied" value={financialSummary.concessionsAppliedMonth} subValue="This month" />
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Recent Fee Payments</CardTitle>
                 <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by student or invoice..." className="pl-10" />
                    </div>
                    <Button variant="outline">Filter by Class</Button>
                    <Button variant="outline">Filter by Status</Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead>Total Amount</TableHead>
                            <TableHead>Amount Paid</TableHead>
                            <TableHead>Due Amount</TableHead>
                            <TableHead>Payment Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {financialSummary.recentPayments.map(p => (
                            <TableRow key={p.id}>
                                <TableCell className="font-mono">{p.invoiceId}</TableCell>
                                <TableCell>{p.studentName}</TableCell>
                                <TableCell>{p.class}</TableCell>
                                <TableCell>₹{p.totalAmount.toLocaleString('en-IN')}</TableCell>
                                <TableCell>₹{p.amount.toLocaleString('en-IN')}</TableCell>
                                <TableCell>₹{p.dueAmount.toLocaleString('en-IN')}</TableCell>
                                <TableCell>{p.paymentDate}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        p.status === 'Paid' ? 'secondary' :
                                        p.status === 'Partial' ? 'outline' : 'destructive'
                                    } className={cn({ 'bg-green-100 text-green-800': p.status === 'Paid' })}>{p.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem>View Receipt</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
