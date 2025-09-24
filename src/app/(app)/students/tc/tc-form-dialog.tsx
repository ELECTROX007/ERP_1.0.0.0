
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
import { PlusCircle } from "lucide-react";
import { useStudents } from "@/context/student-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TCRequest } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";

const tcSchema = z.object({
  studentId: z.string().min(1, "Student is required."),
  graduationYear: z.coerce.number().min(2000, "Invalid year."),
  reason: z.string().min(1, "Reason is required."),
});

type TCFormValues = z.infer<typeof tcSchema>;

type TCFormDialogProps = {
  request?: TCRequest;
  onSave: (data: any) => void;
  trigger?: React.ReactNode;
};

export function TCFormDialog({ request, onSave, trigger }: TCFormDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { students } = useStudents();
  
  const form = useForm<TCFormValues>({
    resolver: zodResolver(tcSchema),
    defaultValues: request ? {
        studentId: request.studentId,
        graduationYear: request.graduationYear,
        reason: request.reason,
    } : {
        studentId: "",
        graduationYear: new Date().getFullYear(),
        reason: "",
    },
  });
  
  React.useEffect(() => {
    if (isOpen) {
        form.reset(request ? {
            studentId: request.studentId,
            graduationYear: request.graduationYear,
            reason: request.reason,
        } : {
            studentId: "",
            graduationYear: new Date().getFullYear(),
            reason: "",
        });
    }
  }, [request, form, isOpen]);

  const handleSubmit = (values: TCFormValues) => {
    const selectedStudent = students.find(s => s.id === values.studentId);
    if (!selectedStudent) return;
    
    const saveData = {
        ...values,
        studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
    };
    onSave(saveData);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger ? <div className={cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "w-full")}>{trigger}</div> :
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Initiate TC Request
          </Button>
        }
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{request ? "Edit" : "Initiate"} TC Request</DialogTitle>
          <DialogDescription>
            Start the clearance process for a student who is leaving.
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
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!!request}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a student" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {students.filter(s => s.status !== 'Graduated').map(s => (
                        <SelectItem key={s.id} value={s.id}>{s.firstName} {s.lastName} (Grade {s.grade})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="graduationYear" render={({ field }) => ( <FormItem><FormLabel>Graduation/Leaving Year</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="reason" render={({ field }) => ( <FormItem><FormLabel>Reason for Leaving</FormLabel><FormControl><Textarea placeholder="e.g., Relocating to another city" {...field} /></FormControl><FormMessage /></FormItem> )} />
            
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
