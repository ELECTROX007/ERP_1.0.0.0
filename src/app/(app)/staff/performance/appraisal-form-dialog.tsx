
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
import { useApp } from "@/context/app-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PerformanceAppraisal } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

const appraisalSchema = z.object({
  employeeId: z.string().min(1, "Employee is required."),
  dueDate: z.date({ required_error: "Due date is required." }),
  appraisalStatus: z.enum(['Self-Appraisal Pending', 'Manager Review', 'Completed']),
});

type AppraisalFormValues = z.infer<typeof appraisalSchema>;

type AppraisalFormDialogProps = {
  appraisal?: PerformanceAppraisal;
  onSave: (data: any) => void;
  trigger?: React.ReactNode;
};

export function AppraisalFormDialog({ appraisal, onSave, trigger }: AppraisalFormDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { staff } = useApp();
  
  const form = useForm<AppraisalFormValues>({
    resolver: zodResolver(appraisalSchema),
    defaultValues: appraisal ? {
        employeeId: appraisal.employeeId,
        dueDate: new Date(appraisal.dueDate),
        appraisalStatus: appraisal.appraisalStatus,
    } : {
        employeeId: "",
        appraisalStatus: 'Self-Appraisal Pending',
    },
  });
  
  React.useEffect(() => {
    if (isOpen) {
        form.reset(appraisal ? {
            employeeId: appraisal.employeeId,
            dueDate: new Date(appraisal.dueDate),
            appraisalStatus: appraisal.appraisalStatus,
        } : {
            employeeId: "",
            dueDate: undefined,
            appraisalStatus: 'Self-Appraisal Pending',
        });
    }
  }, [appraisal, form, isOpen]);

  const handleSubmit = (values: AppraisalFormValues) => {
    const selectedStaff = staff.find(s => s.id === values.employeeId);
    if (!selectedStaff) return;
    
    const saveData = {
        ...values,
        employeeName: selectedStaff.name,
        role: selectedStaff.role,
        dueDate: values.dueDate.toISOString().split('T')[0],
    };
    onSave(saveData);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger ? <div className={cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "w-full")}>{trigger}</div> :
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Start New Appraisal
          </Button>
        }
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{appraisal ? "Edit" : "Start New"} Appraisal</DialogTitle>
          <DialogDescription>
            Fill in the details to begin a new performance review cycle.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="employeeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Employee</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an employee" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {staff.map(s => (
                        <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dueDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Due Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="appraisalStatus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Self-Appraisal Pending">Self-Appraisal Pending</SelectItem>
                      <SelectItem value="Manager Review">Manager Review</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
