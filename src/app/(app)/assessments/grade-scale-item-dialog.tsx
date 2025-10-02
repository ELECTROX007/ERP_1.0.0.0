
"use client";

import { useEffect } from "react";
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
  DialogClose,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { GradingScaleItem } from "@/lib/placeholder-data";

const itemSchema = z.object({
  grade: z.string().min(1, "Grade is required."),
  marksRange: z.string().min(3, "Marks range is required."),
  gradePoints: z.coerce.number().min(0, "Grade points cannot be negative."),
});

type ItemFormValues = z.infer<typeof itemSchema>;

type GradeScaleItemDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: ItemFormValues) => Promise<void>;
  item: GradingScaleItem;
};

export function GradeScaleItemDialog({
  isOpen,
  onOpenChange,
  onSave,
  item,
}: GradeScaleItemDialogProps) {
  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
  });

  useEffect(() => {
    if (isOpen && item) {
      form.reset({
        grade: item.grade,
        marksRange: item.marksRange,
        gradePoints: item.gradePoints,
      });
    }
  }, [isOpen, item, form]);

  const onSubmit = async (data: ItemFormValues) => {
    await onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Grade Item</DialogTitle>
          <DialogDescription>
            Adjust the details for this grade entry.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="grade"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Grade</FormLabel>
                  <FormControl>
                    <Input {...field} disabled />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="marksRange"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Marks Range</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 91-100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="gradePoints"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Grade Points</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
