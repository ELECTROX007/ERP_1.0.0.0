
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
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useApp } from "@/context/app-context";
import { AcademicStructure } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";

const termSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Term name is required."),
  startDate: z.string().min(1, "Start date is required."),
  endDate: z.string().min(1, "End date is required."),
});

const structureSchema = z.object({
  academicYear: z.object({
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string().min(1, "End date is required."),
  }),
  terms: z.array(termSchema),
});

type StructureFormValues = z.infer<typeof structureSchema>;

type AcademicStructureDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  structure: AcademicStructure;
};

export function AcademicStructureDialog({ isOpen, onOpenChange, structure }: AcademicStructureDialogProps) {
    const { updateAcademicStructure } = useApp();
    const { toast } = useToast();

    const form = useForm<StructureFormValues>({
        resolver: zodResolver(structureSchema),
        defaultValues: {
            academicYear: structure.academicYear,
            terms: structure.terms,
        }
    });
    
    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "terms",
    });

    const onSubmit = async (data: StructureFormValues) => {
        try {
            await updateAcademicStructure(data);
            toast({ title: "Success", description: "Academic structure has been updated." });
            onOpenChange(false);
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to update academic structure." });
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Define Academic Structure</DialogTitle>
                    <DialogDescription>Set the dates for your academic year and define the terms within it.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-4">
                            <h4 className="font-medium">Academic Year</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="academicYear.startDate" render={({ field }) => ( <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                <FormField control={form.control} name="academicYear.endDate" render={({ field }) => ( <FormItem><FormLabel>End Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                            </div>
                        </div>

                        <div className="space-y-4">
                             <h4 className="font-medium">Terms / Semesters</h4>
                             {fields.map((field, index) => (
                                <div key={field.id} className="grid grid-cols-10 gap-2 items-end">
                                    <div className="col-span-4"><FormField control={form.control} name={`terms.${index}.name`} render={({ field }) => ( <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} /></div>
                                    <div className="col-span-3"><FormField control={form.control} name={`terms.${index}.startDate`} render={({ field }) => ( <FormItem><FormLabel>Start</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} /></div>
                                    <div className="col-span-3"><FormField control={form.control} name={`terms.${index}.endDate`} render={({ field }) => ( <FormItem><FormLabel>End</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} /></div>
                                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                </div>
                             ))}
                             <Button type="button" variant="outline" size="sm" onClick={() => append({ id: `term${Date.now()}`, name: '', startDate: '', endDate: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Term</Button>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
