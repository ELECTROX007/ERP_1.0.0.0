
"use client";

import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { IssueBookDialog } from "./issue-book-dialog";
import { ReturnBookDialog } from "./return-book-dialog";
import { useApp } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";
import { isPast, parseISO } from "date-fns";

export function CirculationDesk() {
    const { bookIssuances, loading } = useApp();

    const sortedIssuances = useMemo(() => {
        return [...bookIssuances].sort((a, b) => {
            const aOverdue = isPast(parseISO(a.dueDate));
            const bOverdue = isPast(parseISO(b.dueDate));
            if (aOverdue && !bOverdue) return -1;
            if (!aOverdue && bOverdue) return 1;
            return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
        });
    }, [bookIssuances]);

    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-center">
                <div>
                <CardTitle>Issue & Return Desk</CardTitle>
                <CardDescription>
                    Manage daily book circulation activities.
                </CardDescription>
                </div>
                <div className="flex gap-2">
                <IssueBookDialog />
                <ReturnBookDialog />
                </div>
            </CardHeader>
            <CardContent>
                {loading.books || loading.issuances ? (
                    <div className="space-y-2">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Book ID</TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Issue Date</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedIssuances.map((book) => {
                                const isOverdue = isPast(parseISO(book.dueDate));
                                const status = isOverdue ? "Overdue" : "Issued";
                                return (
                                    <TableRow key={book.id}>
                                        <TableCell className="font-mono">{book.bookId}</TableCell>
                                        <TableCell className="font-medium">{book.bookTitle}</TableCell>
                                        <TableCell>{book.studentName}</TableCell>
                                        <TableCell>{book.issueDate}</TableCell>
                                        <TableCell>{book.dueDate}</TableCell>
                                        <TableCell>
                                        <Badge
                                            variant={status === "Overdue" ? "destructive" : "secondary"}
                                            className={cn({
                                                "bg-blue-100 text-blue-800": status === "Issued",
                                            })}
                                        >
                                            {status}
                                        </Badge>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
