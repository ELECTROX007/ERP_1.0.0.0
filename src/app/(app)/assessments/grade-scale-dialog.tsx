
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
  DialogClose
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import { useApp } from "@/context/app-context";

const gradeScaleItemSchema = z.object({
    grade: z.string().min(1, "Grade is required."),
    marksRange: z.string().min(1, "Range is required."),
    gradePoints: z.coerce.number().min(0, "Points must be positive."),
});

const scaleSchema = z.object({
  name: z.string().min(3, "Scale name is required."),
  scale: z.array(gradeScaleItemSchema).min(1, "At least one grade item is required."),
});

type ScaleFormValues = z.infer<typeof scaleSchema>;

type GradeScaleDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function GradeScaleDialog({ isOpen, onOpenChange }: GradeScaleDialogProps) {
  const { toast } = useToast();
  const { addGradingScale } = useApp();

  const form = useForm<ScaleFormValues>({
    resolver: zodResolver(scaleSchema),
    defaultValues: {
      name: "",
      scale: [
        { grade: "A1", marksRange: "91-100", gradePoints: 10.0 },
        { grade: "A2", marksRange: "81-90", gradePoints: 9.0 },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "scale",
  });

  const onSubmit = async (data: ScaleFormValues) => {
    try {
      await addGradingScale(data);
      toast({ title: "Success", description: "New grading scale created." });
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to create grading scale." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Create New Grading Scale</DialogTitle>
          <DialogDescription>
            Define a new scale with its grades, mark ranges, and points.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scale Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 5-Point Scale" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <FormLabel>Grade Entries</FormLabel>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {fields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-3">
                      <FormField control={form.control} name={`scale.${index}.grade`} render={({ field }) => ( <FormItem><FormControl><Input placeholder="Grade" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                    <div className="col-span-4">
                      <FormField control={form.control} name={`scale.${index}.marksRange`} render={({ field }) => ( <FormItem><FormControl><Input placeholder="Marks Range" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                    <div className="col-span-4">
                      <FormField control={form.control} name={`scale.${index}.gradePoints`} render={({ field }) => ( <FormItem><FormControl><Input type="number" placeholder="Points" {...field} /></FormControl><FormMessage /></FormItem> )} />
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
                onClick={() => append({ grade: "", marksRange: "", gradePoints: 0 })}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Grade
              </Button>
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Scale
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
