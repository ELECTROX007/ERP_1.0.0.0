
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";

const assessmentItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Assessment name is required."),
});

const assessmentGroupSchema = z.object({
  id: z.string(),
  type: z.string().min(1, "Type is required."),
  list: z.array(assessmentItemSchema),
});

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
  holidays: z.coerce.number().min(0, "Holidays cannot be negative."),
  bufferDays: z.coerce.number().min(0, "Buffer days cannot be negative."),
  terms: z.array(termSchema),
  assessments: z.array(assessmentGroupSchema),
});

type StructureFormValues = z.infer<typeof structureSchema>;

type AcademicStructureDialogProps = {
  structure: AcademicStructure;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AcademicStructureDialog({ isOpen, onOpenChange, structure }: AcademicStructureDialogProps) {
    const { updateAcademicStructure } = useApp();
    const { toast } = useToast();

    const form = useForm<StructureFormValues>({
        resolver: zodResolver(structureSchema),
        defaultValues: {
            academicYear: structure.academicYear,
            holidays: structure.holidays,
            bufferDays: structure.bufferDays,
            terms: structure.terms,
            assessments: structure.assessments,
        }
    });
    
    const { fields: termFields, append: appendTerm, remove: removeTerm } = useFieldArray({
        control: form.control,
        name: "terms",
    });
    
    const { fields: assessmentFields, append: appendAssessment, remove: removeAssessment } = useFieldArray({
        control: form.control,
        name: "assessments",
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
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Define Academic Structure</DialogTitle>
                    <DialogDescription>Set the dates for your academic year and define the terms and assessments within it.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <ScrollArea className="h-[60vh]">
                            <Accordion type="multiple" defaultValue={['item-1']} className="w-full pr-6">
                                <AccordionItem value="item-1">
                                    <AccordionTrigger>Academic Year &amp; Calendar</AccordionTrigger>
                                    <AccordionContent className="p-4">
                                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                            <FormField control={form.control} name="academicYear.startDate" render={({ field }) => ( <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                            <FormField control={form.control} name="academicYear.endDate" render={({ field }) => ( <FormItem><FormLabel>End Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                            <FormField control={form.control} name="holidays" render={({ field }) => ( <FormItem><FormLabel>Holidays</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                            <FormField control={form.control} name="bufferDays" render={({ field }) => ( <FormItem><FormLabel>Buffer Days</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-2">
                                    <AccordionTrigger>Terms / Semesters</AccordionTrigger>
                                    <AccordionContent className="p-4 space-y-4">
                                        {termFields.map((field, index) => (
                                            <div key={field.id} className="grid grid-cols-10 gap-2 items-end">
                                                <div className="col-span-4"><FormField control={form.control} name={`terms.${index}.name`} render={({ field }) => ( <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} /></div>
                                                <div className="col-span-3"><FormField control={form.control} name={`terms.${index}.startDate`} render={({ field }) => ( <FormItem><FormLabel>Start</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} /></div>
                                                <div className="col-span-3"><FormField control={form.control} name={`terms.${index}.endDate`} render={({ field }) => ( <FormItem><FormLabel>End</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} /></div>
                                                <Button type="button" variant="ghost" size="icon" onClick={() => removeTerm(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                            </div>
                                        ))}
                                        <Button type="button" variant="outline" size="sm" onClick={() => appendTerm({ id: `term${Date.now()}`, name: '', startDate: '', endDate: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Term</Button>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item-3">
                                    <AccordionTrigger>Assessment Structure</AccordionTrigger>
                                    <AccordionContent className="p-4 space-y-4">
                                        {assessmentFields.map((field, groupIndex) => (
                                            <div key={field.id} className="p-4 border rounded-lg">
                                                <div className="flex justify-between items-center mb-4">
                                                    <FormField control={form.control} name={`assessments.${groupIndex}.type`} render={({ field }) => ( <FormItem className="flex-1 mr-4"><FormLabel>Assessment Type</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeAssessment(groupIndex)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                                                </div>
                                                <div className="space-y-2">
                                                    <AssessmentList control={form.control} groupIndex={groupIndex} />
                                                </div>
                                            </div>
                                        ))}
                                        <Button type="button" variant="outline" size="sm" onClick={() => appendAssessment({ id: `group${Date.now()}`, type: '', list: [] })}><PlusCircle className="mr-2 h-4 w-4" /> Add Assessment Type</Button>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </ScrollArea>
                        <DialogFooter className="pr-6">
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

function AssessmentList({ control, groupIndex }: { control: any, groupIndex: number }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `assessments.${groupIndex}.list`
  });

  return (
    <div className="pl-4">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center gap-2 mb-2">
          <FormField
            control={control}
            name={`assessments.${groupIndex}.list.${index}.name`}
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input {...field} placeholder="e.g. Weekly Test" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="mt-2"
        onClick={() => append({ id: `item${Date.now()}`, name: '' })}
      >
        <PlusCircle className="mr-2 h-4 w-4" /> Add Assessment
      </Button>
    </div>
  );
}
