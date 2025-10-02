
"use client";

import { useForm, useFieldArray } from "react-hook-form";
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
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import { useApp } from "@/context/app-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

const examSubjectSchema = z.object({
    subjectName: z.string().min(1, "Subject is required."),
    date: z.string().min(1, "Date is required."),
    time: z.string().min(1, "Time is required."),
});

const examSchema = z.object({
  name: z.string().min(3, "Exam name is required."),
  grade: z.string().min(1, "Grade is required."),
  section: z.string().min(1, "Section is required."),
  subjects: z.array(examSubjectSchema).min(1, "At least one subject is required."),
});

type ExamFormValues = z.infer<typeof examSchema>;

export function ScheduleExamDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { subjects: availableSubjects, addExam } = useApp();

  const form = useForm<ExamFormValues>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      name: "",
      grade: "",
      section: "",
      subjects: [{ subjectName: "", date: "", time: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "subjects",
  });

  const onSubmit = async (data: ExamFormValues) => {
    try {
      await addExam(data);
      toast({ title: "Success", description: "Exam has been scheduled." });
      setIsOpen(false);
      form.reset({
        name: "",
        grade: "",
        section: "",
        subjects: [{ subjectName: "", date: "", time: "" }],
      });
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to schedule exam." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Schedule Exam
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Schedule New Examination</DialogTitle>
          <DialogDescription>
            Fill in the details to create a new exam schedule.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => ( <FormItem><FormLabel>Exam Name</FormLabel><FormControl><Input placeholder="e.g., Mid-Term Examination" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="grade" render={({ field }) => ( <FormItem><FormLabel>Grade</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select Grade" /></SelectTrigger></FormControl><SelectContent>{Array.from({length:12}, (_,i) => String(i+1)).map(g => (<SelectItem key={g} value={g}>Grade {g}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="section" render={({ field }) => ( <FormItem><FormLabel>Section</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select Section" /></SelectTrigger></FormControl><SelectContent><SelectItem value="A">A</SelectItem><SelectItem value="B">B</SelectItem><SelectItem value="C">C</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                </div>
            </div>

            <div className="space-y-4">
              <FormLabel>Subjects & Schedule</FormLabel>
              {fields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-10 items-end gap-2 p-4 border rounded-lg">
                  <div className="col-span-4">
                    <FormField control={form.control} name={`subjects.${index}.subjectName`} render={({ field }) => ( <FormItem><FormLabel className="text-xs">Subject</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select Subject" /></SelectTrigger></FormControl><SelectContent>{availableSubjects.map(s => (<SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>))}</SelectContent></Select><FormMessage/></FormItem> )}/>
                  </div>
                  <div className="col-span-3">
                     <FormField control={form.control} name={`subjects.${index}.date`} render={({ field }) => ( <FormItem><FormLabel className="text-xs">Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )}/>
                  </div>
                  <div className="col-span-2">
                     <FormField control={form.control} name={`subjects.${index}.time`} render={({ field }) => ( <FormItem><FormLabel className="text-xs">Time</FormLabel><FormControl><Input placeholder="09:00 - 12:00" {...field} /></FormControl><FormMessage /></FormItem> )}/>
                  </div>
                  <div className="col-span-1">
                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({ subjectName: "", date: "", time: "" })}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Subject
              </Button>
            </div>
            
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Schedule
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
