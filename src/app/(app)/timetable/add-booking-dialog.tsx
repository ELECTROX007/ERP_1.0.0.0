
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
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useApp } from "@/context/app-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const bookingSchema = z.object({
  resourceId: z.string().min(1, "Please select a resource."),
  date: z.string().min(1, "Date is required."),
  duration: z.string().min(3, "Duration is required."),
  description: z.string().min(10, "Description must be at least 10 characters."),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

type AddBookingDialogProps = {
  onSave: (data: BookingFormValues) => Promise<void>;
  defaultDate?: string;
};

export function AddBookingDialog({ onSave, defaultDate }: AddBookingDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { toast } = useToast();
    const { resources } = useApp();

    const form = useForm<BookingFormValues>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            resourceId: "",
            date: defaultDate || "",
            duration: "",
            description: "",
        }
    });

    useEffect(() => {
        if (isOpen) {
            form.reset({
                resourceId: "",
                date: defaultDate || "",
                duration: "",
                description: "",
            });
        }
    }, [isOpen, defaultDate, form]);

    const onSubmit = async (data: BookingFormValues) => {
        try {
            await onSave(data);
            toast({ title: "Success", description: "Booking has been created." });
            setIsOpen(false);
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to create booking." });
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button className="w-full">Create New Booking</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Create New Booking</DialogTitle>
                    <DialogDescription>Book a resource for a special event or class.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="resourceId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Resource</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a resource" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {resources.map(r => (
                                                <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="duration"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Duration</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 2:00 PM - 4:00 PM" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Booking Description</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                            placeholder="e.g., Debate Club Practice" 
                                            {...field}
                                        />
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
                                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Booking
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
