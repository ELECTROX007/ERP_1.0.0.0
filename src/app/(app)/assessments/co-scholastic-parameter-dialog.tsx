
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
import { CoScholasticParameter } from "@/lib/placeholder-data";
import { Loader2 } from "lucide-react";

const parameterSchema = z.object({
  parameter: z.string().min(2, "Parameter name is required."),
  gradingSystem: z.string().min(3, "Grading system description is required."),
});

type ParameterFormValues = z.infer<typeof parameterSchema>;

type CoScholasticParameterDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: ParameterFormValues) => Promise<void>;
  parameter?: CoScholasticParameter;
};

export function CoScholasticParameterDialog({
  isOpen,
  onOpenChange,
  onSave,
  parameter,
}: CoScholasticParameterDialogProps) {
  const form = useForm<ParameterFormValues>({
    resolver: zodResolver(parameterSchema),
    defaultValues: parameter || {
      parameter: "",
      gradingSystem: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset(parameter || { parameter: "", gradingSystem: "" });
    }
  }, [isOpen, parameter, form]);

  const onSubmit = async (data: ParameterFormValues) => {
    await onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{parameter ? "Edit" : "Add"} Co-Scholastic Parameter</DialogTitle>
          <DialogDescription>
            Define a parameter and its grading system for non-academic evaluations.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="parameter"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parameter</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Discipline" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gradingSystem"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Grading System</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 5-Point Scale (A-E)" {...field} />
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
                Save Parameter
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
