
"use client";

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
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const policySchema = z.object({
  maxPeriodsWeek: z.coerce.number().min(1, "Required").max(40, "Must be 40 or less."),
  maxPeriodsDay: z.coerce.number().min(1, "Required").max(10, "Must be 10 or less."),
  minFreePeriods: z.coerce.number().min(0, "Cannot be negative."),
  nonTeachingAllocation: z.string().optional(),
});

type PolicyFormValues = z.infer<typeof policySchema>;

type WorkloadPolicyDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: PolicyFormValues) => Promise<void>;
  // You can pass existing policies as a prop later
  // existingPolicies?: Partial<PolicyFormValues>;
};

export function WorkloadPolicyDialog({ isOpen, onOpenChange, onSave }: WorkloadPolicyDialogProps) {
  const { toast } = useToast();

  const form = useForm<PolicyFormValues>({
    resolver: zodResolver(policySchema),
    defaultValues: {
      maxPeriodsWeek: 24,
      maxPeriodsDay: 5,
      minFreePeriods: 5,
      nonTeachingAllocation: "",
    },
  });

  const onSubmit = async (data: PolicyFormValues) => {
    try {
      await onSave(data);
      toast({ title: "Success", description: "Workload policies have been updated." });
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to save policies." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Manage Workload Policies</DialogTitle>
          <DialogDescription>
            Set school-wide rules for teacher workload distribution.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="maxPeriodsWeek"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Max Periods per Week</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="maxPeriodsDay"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Max Periods per Day</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="minFreePeriods"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Min Free Periods per Week</FormLabel>
                            <FormControl><Input type="number" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="nonTeachingAllocation"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Non-Teaching Allocation</FormLabel>
                            <FormControl><Input placeholder="e.g., 2 periods for correction" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Policies
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
