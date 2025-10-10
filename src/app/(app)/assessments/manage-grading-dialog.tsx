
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
import { Exam } from "@/lib/placeholder-data";

type ManageGradingDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  exam: Exam;
};

export function ManageGradingDialog({ isOpen, onOpenChange, exam }: ManageGradingDialogProps) {
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Grading for {exam.name}</DialogTitle>
          <DialogDescription>
            Input marks and manage grading for this examination.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-center text-muted-foreground">
            Grading management interface for Grade {exam.grade} {exam.section} will be implemented here.
          </p>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
