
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
import { useApp } from "@/context/app-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StaffLeaveRequest } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

const leaveSchema = z.object({
  staffId: z.string().min(1, "Staff member is required."),
  dateFrom: z.string().min(1, "Start date is required."),
  dateTo: z.string().min(1, "End date is required."),
  reason: z.string().min(5, "Reason must be at least 5 characters long."),
});

type LeaveFormValues = z.infer<typeof leaveSchema>;

type LeaveFormDialogProps = {
  request?: StaffLeaveRequest;
  onSave: (data: any) => void;
  trigger?: React.ReactNode;
};

export function LeaveFormDialog({ request, onSave, trigger }: LeaveFormDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { staff } = useApp();
  
  const form = useForm<LeaveFormValues>({
    resolver: zodResolver(leaveSchema),
    defaultValues: request ? {
        staffId: request.staffId,
        dateFrom: request.dateFrom,
        dateTo: request.dateTo,
        reason: request.reason,
    } : {
        staffId: "",
        dateFrom: "",
        dateTo: "",
        reason: "",
    },
  });
  
  React.useEffect(() => {
    if (isOpen) {
        if (request) {
            form.reset({
                staffId: request.staffId,
                dateFrom: request.dateFrom,
                dateTo: request.dateTo,
                reason: request.reason,
            });
        } else {
            form.reset({ staffId: "", dateFrom: "", dateTo: "", reason: "" });
        }
    }
  }, [request, form, isOpen]);

  const handleSubmit = (values: LeaveFormValues) => {
    const selectedStaff = staff.find(s => s.id === values.staffId);
    if (!selectedStaff) return;
    
    const saveData = {
        ...values,
        name: selectedStaff.name,
        department: selectedStaff.department,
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
          <DialogTitle>{request ? "Edit" : "Add"} Staff Leave Request</DialogTitle>
          <DialogDescription>
            Fill in the details for the staff member's leave of absence.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="staffId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Staff Member</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a staff member" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {staff.map(s => (
                        <SelectItem key={s.id} value={s.id}>{s.name} ({s.department})</SelectItem>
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
            <FormField control={form.control} name="reason" render={({ field }) => ( <FormItem><FormLabel>Reason</FormLabel><FormControl><Textarea placeholder="e.g., Personal Leave" {...field} /></FormControl><FormMessage /></FormItem> )} />
            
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
