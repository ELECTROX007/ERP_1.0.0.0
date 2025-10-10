
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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

const issuedBooks = [
  {
    id: "B-00123",
    title: "To Kill a Mockingbird",
    student: "Priya Sharma",
    issueDate: "2023-11-15",
    dueDate: "2023-11-29",
    status: "Issued",
  },
  {
    id: "B-00120",
    title: "Pride and Prejudice",
    student: "Amit Singh",
    issueDate: "2023-11-10",
    dueDate: "2023-11-24",
    status: "Overdue",
  },
];

export function CirculationDesk() {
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
            {issuedBooks.map((book) => (
              <TableRow key={book.id}>
                <TableCell className="font-mono">{book.id}</TableCell>
                <TableCell className="font-medium">{book.title}</TableCell>
                <TableCell>{book.student}</TableCell>
                <TableCell>{book.issueDate}</TableCell>
                <TableCell>{book.dueDate}</TableCell>
                <TableCell>
                  <Badge
                    variant={book.status === "Overdue" ? "destructive" : "secondary"}
                    className={cn({
                        "bg-blue-100 text-blue-800": book.status === "Issued",
                    })}
                  >
                    {book.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
