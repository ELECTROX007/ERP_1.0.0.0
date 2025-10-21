"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { feeLedgerData, studentForLedger } from "@/lib/placeholder-data";
import { Printer, Search, Send } from "lucide-react";
import Link from "next/link";

const LedgerStatCard = ({ title, value, colorClass, isCurrency = true }: { title: string; value: number; colorClass: string; isCurrency?: boolean }) => (
    <div className="flex flex-col items-center justify-center rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className={`text-2xl font-bold ${colorClass}`}>
            {isCurrency ? `₹${value.toLocaleString('en-IN')}` : value}
        </p>
    </div>
);


export function StudentFeeLedger() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Student Fee Ledger</CardTitle>
                <CardDescription>View a student's complete financial history.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="mb-6 flex flex-wrap items-center gap-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Search by Student Name, ID, Admission No..." className="pl-10" />
                    </div>
                    <Select>
                        <SelectTrigger className="w-full md:w-auto">
                            <SelectValue placeholder="Filter by..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="class">Class</SelectItem>
                            <SelectItem value="status">Status</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select>
                        <SelectTrigger className="w-full md:w-auto">
                            <SelectValue placeholder="Fee..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="overdue">Overdue</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button>Search</Button>
                </div>

                {/* Student Details & Actions */}
                <div className="mb-6 rounded-lg border p-6">
                    <div className="flex flex-wrap items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16">
                                <AvatarImage src={studentForLedger.avatar} />
                                <AvatarFallback>{studentForLedger.initials}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="text-xl font-semibold">{studentForLedger.name}</h3>
                                <p className="text-sm text-muted-foreground">ID: {studentForLedger.id} | Class: {studentForLedger.class}</p>
                                <Link href="#" className="text-sm text-primary hover:underline">
                                    Fee Structure: {studentForLedger.feeStructure}
                                </Link>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline"><Send className="mr-2 h-4 w-4"/> Send Reminder</Button>
                            <Button variant="outline"><Printer className="mr-2 h-4 w-4"/> Print Statement</Button>
                            <Button>Receive Payment</Button>
                        </div>
                    </div>

                    {/* Financial Summary */}
                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                        <LedgerStatCard title="Total Payable" value={45000} colorClass="text-foreground" />
                        <LedgerStatCard title="Total Paid" value={30000} colorClass="text-green-600" />
                        <LedgerStatCard title="Total Discounts" value={2500} colorClass="text-blue-600" />
                        <LedgerStatCard title="Current Balance" value={12500} colorClass="text-orange-600" />
                        <LedgerStatCard title="Overdue Amount" value={7500} colorClass="text-destructive" />
                    </div>
                </div>

                {/* Transaction Table */}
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
                            {feeLedgerData.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell className="font-medium">{item.particulars}</TableCell>
                                    <TableCell>{item.invoice || '-'}</TableCell>
                                    <TableCell className="text-right">{item.debit ? item.debit.toLocaleString('en-IN') : '-'}</TableCell>
                                    <TableCell className="text-right text-green-600">{item.credit ? item.credit.toLocaleString('en-IN') : '-'}</TableCell>
                                    <TableCell className="text-right font-medium">{item.balance.toLocaleString('en-IN')}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
