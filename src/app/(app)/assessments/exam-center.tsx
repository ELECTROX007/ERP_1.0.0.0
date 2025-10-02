
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const exams = [
  {
    name: "Mid-Term Examination",
    class: "10 A",
    date: "2023-11-15",
    time: "09:00 AM - 12:00 PM",
    status: "Completed",
  },
  {
    name: "Unit Test 2",
    class: "9 B",
    date: "2023-11-20",
    time: "10:00 AM - 11:00 AM",
    status: "Completed",
  },
  {
    name: "Half-Yearly Examination",
    class: "12 A",
    date: "2023-12-01",
    time: "09:00 AM - 12:00 PM",
    status: "Upcoming",
  },
];

export function ExamCenter() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
          <div>
            <CardTitle>Summative Assessments</CardTitle>
            <CardDescription>
              Manage term-wise examinations, scheduling, and report card
              generation.
            </CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Schedule Exam
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exam Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exams.map((exam) => (
                <TableRow key={exam.name}>
                  <TableCell className="font-medium">{exam.name}</TableCell>
                  <TableCell>{exam.class}</TableCell>
                  <TableCell>{exam.date}</TableCell>
                  <TableCell>{exam.time}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        exam.status === "Completed" ? "secondary" : "default"
                      }
                      className={cn({
                        "bg-blue-100 text-blue-800": exam.status === "Completed",
                        "bg-yellow-100 text-yellow-800": exam.status === "Upcoming",
                      })}
                    >
                      {exam.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Manage Grading</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Seating Arrangement</CardTitle>
            </CardHeader>
            <CardFooter>
                <Button className="w-full">Launch Seating Plan Generator</Button>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Grading & Weightage</CardTitle>
            </CardHeader>
            <CardFooter>
                <Button className="w-full">Configure Grading Policies</Button>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Report Card Generation</CardTitle>
            </CardHeader>
            <CardFooter>
                <Button className="w-full">Generate & Distribute Report Cards</Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
