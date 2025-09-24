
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle } from "lucide-react";
import { Student } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

const alumniSchema = z.object({
  firstName: z.string().min(2, "First name is required."),
  lastName: z.string().min(2, "Last name is required."),
  email: z.string().email("A valid email is required."),
  graduationYear: z.coerce.number().min(2000, "Invalid year."),
  alumniStatus: z.enum(['Alumni Network Joined', 'Profile Update Pending', 'Not Joined']),
});

type AlumniFormValues = z.infer<typeof alumniSchema>;

type AlumniFormDialogProps = {
  alumnus?: Student;
  onSave: (data: any) => void;
  trigger?: React.ReactNode;
};

export function AlumniFormDialog({ alumnus, onSave, trigger }: AlumniFormDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  
  const form = useForm<AlumniFormValues>({
    resolver: zodResolver(alumniSchema),
    defaultValues: alumnus ? {
        firstName: alumnus.firstName,
        lastName: alumnus.lastName,
        email: alumnus.email,
        graduationYear: alumnus.graduationYear,
        alumniStatus: alumnus.alumniStatus || 'Not Joined',
    } : {
        firstName: "",
        lastName: "",
        email: "",
        graduationYear: new Date().getFullYear(),
        alumniStatus: 'Not Joined',
    },
  });
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(alumnus ? {
          firstName: alumnus.firstName,
          lastName: alumnus.lastName,
          email: alumnus.email,
          graduationYear: alumnus.graduationYear,
          alumniStatus: alumnus.alumniStatus || 'Not Joined',
      } : {
          firstName: "",
          lastName: "",
          email: "",
          graduationYear: new Date().getFullYear(),
          alumniStatus: 'Not Joined',
      });
    }
  }, [alumnus, form, isOpen]);

  const handleSubmit = (values: AlumniFormValues) => {
    // Merge with existing data if editing, to preserve other fields
    const saveData = alumnus ? { ...alumnus, ...values } : values;
    onSave(saveData);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger ? <div className={cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "w-full")}>{trigger}</div> :
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Alumnus
          </Button>
        }
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{alumnus ? "Edit" : "Add"} Alumnus</DialogTitle>
          <DialogDescription>
            Manage the record for a graduated student.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
            </div>
            <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="graduationYear" render={({ field }) => ( <FormItem><FormLabel>Graduation Year</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField
              control={form.control}
              name="alumniStatus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Network Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="Alumni Network Joined">Joined Network</SelectItem>
                      <SelectItem value="Profile Update Pending">Update Pending</SelectItem>
                      <SelectItem value="Not Joined">Not Joined</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
