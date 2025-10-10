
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
import { useEffect, useState } from "react";
import { Exam } from "@/lib/placeholder-data";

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

type ScheduleExamDialogProps = {
    isOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    exam?: Exam;
    onSave: (data: any) => Promise<void>;
    isEditMode?: boolean;
};

export function ScheduleExamDialog({ isOpen: controlledIsOpen, onOpenChange: controlledOnOpenChange, exam, onSave, isEditMode = false }: ScheduleExamDialogProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const { toast } = useToast();
  const { subjects: availableSubjects } = useApp();

  const isOpen = controlledIsOpen ?? internalIsOpen;
  const onOpenChange = controlledOnOpenChange ?? setInternalIsOpen;

  const form = useForm<ExamFormValues>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      name: "",
      grade: "",
      section: "",
      subjects: [{ subjectName: "", date: "", time: "" }],
    },
  });

  useEffect(() => {
    if (isOpen && exam) {
        form.reset({
            name: exam.name,
            grade: exam.grade,
            section: exam.section,
            subjects: exam.subjects,
        });
    } else if (isOpen && !isEditMode) {
        form.reset({
            name: "",
            grade: "",
            section: "",
            subjects: [{ subjectName: "", date: "", time: "" }],
        });
    }
  }, [isOpen, exam, form, isEditMode]);


  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "subjects",
  });

  const onSubmit = async (data: ExamFormValues) => {
    try {
      await onSave(data);
      toast({ title: "Success", description: `Exam has been ${isEditMode ? 'updated' : 'scheduled'}.` });
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: `Failed to ${isEditMode ? 'update' : 'schedule'} exam.` });
    }
  };

  const dialogTitle = isEditMode ? "Edit Examination Schedule" : "Schedule New Examination";
  const dialogDescription = isEditMode ? "Update the details for this exam schedule." : "Fill in the details to create a new exam schedule.";
  const buttonText = isEditMode ? "Save Changes" : "Save Schedule";

  const dialogContent = (
    <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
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
              <div className="max-h-60 overflow-y-auto pr-2 space-y-4">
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
              </div>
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
                {buttonText}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      {!isEditMode && (
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Schedule Exam
            </Button>
          </DialogTrigger>
      )}
      {dialogContent}
    </Dialog>
  );
}
