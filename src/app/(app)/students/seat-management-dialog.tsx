
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { SeatManagementData } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';

const seatSchema = z.object({
  totalCapacity: z.coerce.number().min(0, "Capacity cannot be negative."),
  reservedSeats: z.coerce.number().min(0, "Reserved seats cannot be negative."),
});

type SeatFormValues = z.infer<typeof seatSchema>;

type SeatManagementDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  gradeData: Omit<SeatManagementData, 'id'> & { seatsFilled: number; waitlisted: number; };
  onSave: (data: SeatFormValues) => Promise<void>;
  grade: number;
};

export function SeatManagementDialog({ isOpen, onOpenChange, gradeData, onSave, grade }: SeatManagementDialogProps) {
  const { toast } = useToast();
  const form = useForm<SeatFormValues>({
    resolver: zodResolver(seatSchema),
    defaultValues: {
      totalCapacity: gradeData.totalCapacity,
      reservedSeats: gradeData.reservedSeats,
    },
  });

  useEffect(() => {
    if (gradeData) {
      form.reset({
        totalCapacity: gradeData.totalCapacity,
        reservedSeats: gradeData.reservedSeats,
      });
    }
  }, [gradeData, form]);

  const handleSubmit = async (values: SeatFormValues) => {
    try {
      await onSave(values);
      toast({
        title: "Success",
        description: `Seat capacities for Grade ${grade} have been updated.`,
      });
      onOpenChange(false);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update seat capacities.",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Seat Capacity for Grade {grade}</DialogTitle>
          <DialogDescription>
            Adjust the total capacity and reserved seats for this grade.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="totalCapacity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Capacity</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reservedSeats"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reserved Seats (RTE)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
