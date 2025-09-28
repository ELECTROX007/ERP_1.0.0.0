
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

const bookingSchema = z.object({
  resourceId: z.string().min(1, "Please select a resource."),
  date: z.string().min(1, "Date is required."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  startHour: z.string().min(1, "Required"),
  startMinute: z.string().min(1, "Required"),
  startPeriod: z.string().min(1, "Required"),
  endHour: z.string().min(1, "Required"),
  endMinute: z.string().min(1, "Required"),
  endPeriod: z.string().min(1, "Required"),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

type AddBookingDialogProps = {
  onSave: (data: Omit<BookingFormValues, 'startHour' | 'startMinute' | 'startPeriod' | 'endHour' | 'endMinute' | 'endPeriod'> & { duration: string }) => Promise<void>;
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
            description: "",
            startHour: "09",
            startMinute: "00",
            startPeriod: "AM",
            endHour: "10",
            endMinute: "00",
            endPeriod: "AM",
        }
    });

    useEffect(() => {
        if (isOpen) {
            form.reset({
                resourceId: "",
                date: defaultDate || "",
                description: "",
                startHour: "09",
                startMinute: "00",
                startPeriod: "AM",
                endHour: "10",
                endMinute: "00",
                endPeriod: "AM",
            });
        }
    }, [isOpen, defaultDate, form]);

    const onSubmit = async (data: BookingFormValues) => {
        try {
            const duration = `${data.startHour}:${data.startMinute} ${data.startPeriod} - ${data.endHour}:${data.endMinute} ${data.endPeriod}`;
            const { startHour, startMinute, startPeriod, endHour, endMinute, endPeriod, ...rest } = data;
            
            await onSave({ ...rest, duration });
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
            <DialogContent className="sm:max-w-lg">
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
                         <div>
                            <FormLabel>Duration</FormLabel>
                            <div className="grid grid-cols-2 gap-4 mt-2">
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Start Time</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        <FormField control={form.control} name="startHour" render={({ field }) => ( <FormItem><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent>{Array.from({length:12},(_,i)=>String(i+1).padStart(2,'0')).map(h=><SelectItem key={`sh${h}`} value={h}>{h}</SelectItem>)}</SelectContent></Select><FormMessage/></FormItem> )} />
                                        <FormField control={form.control} name="startMinute" render={({ field }) => ( <FormItem><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent>{Array.from({length:60},(_,i)=>String(i).padStart(2,'0')).map(m=><SelectItem key={`sm${m}`} value={m}>{m}</SelectItem>)}</SelectContent></Select><FormMessage/></FormItem> )} />
                                        <FormField control={form.control} name="startPeriod" render={({ field }) => ( <FormItem><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="AM">AM</SelectItem><SelectItem value="PM">PM</SelectItem></SelectContent></Select><FormMessage/></FormItem> )} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">End Time</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        <FormField control={form.control} name="endHour" render={({ field }) => ( <FormItem><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent>{Array.from({length:12},(_,i)=>String(i+1).padStart(2,'0')).map(h=><SelectItem key={`eh${h}`} value={h}>{h}</SelectItem>)}</SelectContent></Select><FormMessage/></FormItem> )} />
                                        <FormField control={form.control} name="endMinute" render={({ field }) => ( <FormItem><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent>{Array.from({length:60},(_,i)=>String(i).padStart(2,'0')).map(m=><SelectItem key={`em${m}`} value={m}>{m}</SelectItem>)}</SelectContent></Select><FormMessage/></FormItem> )} />
                                        <FormField control={form.control} name="endPeriod" render={({ field }) => ( <FormItem><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="AM">AM</SelectItem><SelectItem value="PM">PM</SelectItem></SelectContent></Select><FormMessage/></FormItem> )} />
                                    </div>
                                </div>
                            </div>
                         </div>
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
