
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle } from "lucide-react";
import { useStudents } from "@/context/student-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LeaveRequest } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

const leaveSchema = z.object({
  studentId: z.string().min(1, "Student is required."),
  dateFrom: z.string().min(1, "Start date is required."),
  dateTo: z.string().min(1, "End date is required."),
  reason: z.string().min(5, "Reason must be at least 5 characters long."),
});

type LeaveFormValues = z.infer<typeof leaveSchema>;

type LeaveFormDialogProps = {
  request?: LeaveRequest;
  onSave: (data: any) => void;
  trigger?: React.ReactNode;
};

export function LeaveFormDialog({ request, onSave, trigger }: LeaveFormDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { students } = useStudents();
  
  const form = useForm<LeaveFormValues>({
    resolver: zodResolver(leaveSchema),
    defaultValues: request ? {
        studentId: request.studentId,
        dateFrom: request.dateFrom,
        dateTo: request.dateTo,
        reason: request.reason,
    } : {
        studentId: "",
        dateFrom: "",
        dateTo: "",
        reason: "",
    },
  });
  
  React.useEffect(() => {
    if (request) {
        form.reset({
            studentId: request.studentId,
            dateFrom: request.dateFrom,
            dateTo: request.dateTo,
            reason: request.reason,
        });
    } else {
        form.reset({ studentId: "", dateFrom: "", dateTo: "", reason: "" });
    }
  }, [request, form, isOpen]);

  const handleSubmit = (values: LeaveFormValues) => {
    const selectedStudent = students.find(s => s.id === values.studentId);
    if (!selectedStudent) return;
    
    const saveData = {
        ...values,
        studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
        grade: selectedStudent.grade,
        status: request?.status || 'Pending Approval'
    };
    onSave(saveData);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger ? <div className={cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "w-full")}>{trigger}</div> :
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Request
          </Button>
        }
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{request ? "Edit" : "Add"} Leave Request</DialogTitle>
          <DialogDescription>
            Fill in the details for the student's leave of absence.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="studentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Student</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a student" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {students.map(s => (
                        <SelectItem key={s.id} value={s.id}>{s.firstName} {s.lastName} (Grade {s.grade})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="dateFrom" render={({ field }) => ( <FormItem><FormLabel>From</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="dateTo" render={({ field }) => ( <FormItem><FormLabel>To</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
            </div>
            <FormField control={form.control} name="reason" render={({ field }) => ( <FormItem><FormLabel>Reason</FormLabel><FormControl><Textarea placeholder="e.g., Family function" {...field} /></FormControl><FormMessage /></FormItem> )} />
            
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
              <Button type="submit">Save Request</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
