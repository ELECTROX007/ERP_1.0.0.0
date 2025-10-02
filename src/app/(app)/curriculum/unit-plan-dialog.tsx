
"use client";

import { useEffect, useState } from "react";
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
import { Loader2, Link, Upload, File, Trash2 } from "lucide-react";
import { useApp } from "@/context/app-context";
import { UnitPlan, LinkedResource } from "@/lib/placeholder-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const linkedResourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
});

const planSchema = z.object({
  unit: z.string().min(3, "Unit name is required."),
  hours: z.coerce.number().min(1, "Hours must be at least 1."),
  startDate: z.string().min(1, "Start date is required."),
  endDate: z.string().min(1, "End date is required."),
  progress: z.number().min(0).max(100),
  class: z.coerce.number(),
  subject: z.string().min(1, "Subject is required."),
  status: z.enum(['Draft', 'In Review', 'Approved', 'Rejected']),
  linkedResources: z.array(linkedResourceSchema).optional(),
});

type PlanFormValues = z.infer<typeof planSchema>;

type UnitPlanDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  plan?: UnitPlan;
  defaultClass: number;
  defaultSubject: string;
};

export function UnitPlanDialog({ isOpen, onOpenChange, plan, defaultClass, defaultSubject }: UnitPlanDialogProps) {
  const { addUnitPlan, updateUnitPlan, subjects } = useApp();
  const { toast } = useToast();
  const [linkedResources, setLinkedResources] = useState<LinkedResource[]>([]);

  const form = useForm<PlanFormValues>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      class: defaultClass,
      subject: defaultSubject,
      progress: 0,
      hours: 1,
      status: 'Draft',
      linkedResources: [],
    }
  });

  useEffect(() => {
    if (isOpen) {
      if (plan) {
        form.reset({
          ...plan,
          linkedResources: plan.linkedResources || [],
        });
        setLinkedResources(plan.linkedResources || []);
      } else {
        form.reset({
          unit: "",
          hours: 1,
          startDate: "",
          endDate: "",
          progress: 0,
          class: defaultClass,
          subject: defaultSubject,
          status: 'Draft',
          linkedResources: [],
        });
        setLinkedResources([]);
      }
    }
  }, [isOpen, plan, defaultClass, defaultSubject, form]);

  const onSubmit = async (data: PlanFormValues) => {
    try {
      const finalData = { ...data, linkedResources };
      if (plan) {
        await updateUnitPlan(plan.id, finalData);
        toast({ title: "Success", description: "Unit plan has been updated." });
      } else {
        await addUnitPlan(finalData);
        toast({ title: "Success", description: "Unit plan has been created." });
      }
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to save unit plan." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{plan ? "Edit" : "Create"} Unit Plan</DialogTitle>
          <DialogDescription>
            Fill in the details for this unit in the syllabus.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="class"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Class</FormLabel>
                    <Select onValueChange={(v) => field.onChange(parseInt(v))} value={String(field.value)}>
                      <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>{Array.from({ length: 12 }, (_, i) => i + 1).map(grade => (<SelectItem key={grade} value={String(grade)}>Class {grade}</SelectItem>))}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                     <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a subject"/></SelectTrigger></FormControl>
                        <SelectContent>{subjects.map(s => (<SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>))}</SelectContent>
                     </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="unit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unit / Chapter Name</FormLabel>
                  <FormControl><Input placeholder="e.g., 1. Chemical Reactions" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Date</FormLabel>
                    <FormControl><Input type="date" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Date</FormLabel>
                    <FormControl><Input type="date" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="hours"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Allocated Hours</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="progress"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Progress ({field.value}%)</FormLabel>
                            <FormControl>
                                <Slider
                                    defaultValue={[field.value]}
                                    max={100}
                                    step={1}
                                    onValueChange={(value) => field.onChange(value[0])}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
             <div>
                <FormLabel>Linked Resources</FormLabel>
                <div className="mt-2 space-y-2 rounded-lg border p-4">
                    {linkedResources.length > 0 ? (
                        <div className="space-y-2">
                            {linkedResources.map(res => (
                                <div key={res.id} className="flex items-center justify-between text-sm p-2 bg-muted rounded-md">
                                    <div className="flex items-center gap-2">
                                        <File className="h-4 w-4 text-muted-foreground" />
                                        <span>{res.name} ({res.type})</span>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setLinkedResources(prev => prev.filter(r => r.id !== res.id))}>
                                        <Trash2 className="h-3 w-3 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center">No resources linked yet.</p>
                    )}
                    <div className="flex gap-2 mt-4">
                        <Button type="button" variant="outline" className="w-full">
                            <Link className="mr-2 h-4 w-4" /> Link from Repository
                        </Button>
                         <Button type="button" variant="outline" className="w-full">
                            <Upload className="mr-2 h-4 w-4" /> Upload New
                        </Button>
                    </div>
                </div>
            </div>

            {plan && (
                 <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Status</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="Draft">Draft</SelectItem>
                                    <SelectItem value="In Review">In Review</SelectItem>
                                    <SelectItem value="Approved">Approved</SelectItem>
                                    <SelectItem value="Rejected">Rejected</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            )}
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Plan
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
