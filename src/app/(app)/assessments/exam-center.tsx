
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
import { useApp } from "@/context/app-context";
import { ScheduleExamDialog } from "./schedule-exam-dialog";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { SeatingPlanDialog } from "./seating-plan-dialog";
import Link from "next/link";
import { GradingPoliciesDialog } from "./grading-policies-dialog";
import { Exam } from "@/lib/placeholder-data";
import { ExamDetailsDialog } from "./exam-details-dialog";
import { ManageGradingDialog } from "./manage-grading-dialog";

export function ExamCenter() {
  const { exams, loading, addExam, updateExam } = useApp();
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isGradingOpen, setIsGradingOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  const sortedExams = useMemo(() => {
    if (!exams) return [];
    return [...exams].sort((a, b) => {
        if (a.status === 'Upcoming' && b.status !== 'Upcoming') return -1;
        if (a.status !== 'Upcoming' && b.status === 'Upcoming') return 1;
        return 0;
    });
  }, [exams]);

  const getPrimarySubject = (exam: any) => {
    if (!exam.subjects || exam.subjects.length === 0) {
      return { date: 'N/A', time: 'N/A' };
    }
    // This is a simplification. A real app might show a date range.
    return exam.subjects[0];
  }

  const handleOpenDialog = (exam: Exam, dialog: 'details' | 'grading' | 'schedule') => {
    setSelectedExam(exam);
    if (dialog === 'details') {
      setIsDetailsOpen(true);
    } else if (dialog === 'grading') {
      setIsGradingOpen(true);
    } else {
      setIsDetailsOpen(false); // Close details when opening schedule
      setIsScheduleOpen(true);
    }
  };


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
          <ScheduleExamDialog onSave={addExam} />
        </CardHeader>
        <CardContent>
          {loading.exams ? (
            <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
          ) : (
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
                {sortedExams.map((exam) => {
                  const primarySubject = getPrimarySubject(exam);
                  return (
                    <TableRow key={exam.id}>
                      <TableCell className="font-medium">{exam.name}</TableCell>
                      <TableCell>{exam.grade} {exam.section}</TableCell>
                      <TableCell>{primarySubject.date}</TableCell>
                      <TableCell>{primarySubject.time}</TableCell>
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
                            <DropdownMenuItem onClick={() => handleOpenDialog(exam, 'details')}>
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleOpenDialog(exam, 'grading')}>
                              Manage Grading
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Seating Arrangement</CardTitle>
            </CardHeader>
            <CardFooter>
                <SeatingPlanDialog />
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Grading & Weightage</CardTitle>
            </CardHeader>
            <CardFooter>
              <GradingPoliciesDialog />
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Report Card Generation</CardTitle>
            </CardHeader>
            <CardFooter>
              <Button className="w-full" asChild>
                  <Link href="/assessments/report-cards">Generate & Distribute Report Cards</Link>
              </Button>
            </CardFooter>
        </Card>
      </div>

       {selectedExam && (
        <>
          <ExamDetailsDialog
            isOpen={isDetailsOpen}
            onOpenChange={setIsDetailsOpen}
            exam={selectedExam}
            onEdit={() => handleOpenDialog(selectedExam, 'schedule')}
          />
          <ManageGradingDialog
            isOpen={isGradingOpen}
            onOpenChange={setIsGradingOpen}
            exam={selectedExam}
          />
          <ScheduleExamDialog
            isOpen={isScheduleOpen}
            onOpenChange={setIsScheduleOpen}
            exam={selectedExam}
            onSave={(data) => updateExam(selectedExam.id, data)}
            isEditMode
          />
        </>
      )}
    </div>
  );
}
