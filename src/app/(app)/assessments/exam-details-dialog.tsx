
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
import { Edit } from "lucide-react";

type ExamDetailsDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  exam: Exam;
  onEdit: () => void;
};

export function ExamDetailsDialog({ isOpen, onOpenChange, exam, onEdit }: ExamDetailsDialogProps) {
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
            <Button variant="outline" onClick={onEdit}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Details
            </Button>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
