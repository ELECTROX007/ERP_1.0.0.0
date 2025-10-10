
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Exam } from "@/lib/placeholder-data";

type ExamDetailsDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  exam: Exam;
};

export function ExamDetailsDialog({ isOpen, onOpenChange, exam }: ExamDetailsDialogProps) {
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Exam Details: {exam.name}</DialogTitle>
          <DialogDescription>
            Showing schedule for Grade {exam.grade} {exam.section}.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exam.subjects.map((subject, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{subject.subjectName}</TableCell>
                  <TableCell>{subject.date}</TableCell>
                  <TableCell>{subject.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
