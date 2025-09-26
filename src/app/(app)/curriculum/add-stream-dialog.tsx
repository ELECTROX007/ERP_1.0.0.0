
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
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle } from "lucide-react";
import { Stream } from "@/lib/placeholder-data";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";

const streamSchema = z.object({
  name: z.string().min(2, "Stream name is required."),
  subjects: z.string().min(10, "Please list at least two subjects."),
});

type StreamFormValues = z.infer<typeof streamSchema>;

type AddStreamDialogProps = {
  onSave: (data: StreamFormValues) => Promise<void>;
  stream?: Stream;
  trigger?: React.ReactNode;
};

export function AddStreamDialog({ onSave, stream, trigger }: AddStreamDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { toast } = useToast();

    const form = useForm<StreamFormValues>({
        resolver: zodResolver(streamSchema),
        defaultValues: stream || {
            name: "",
            subjects: "",
        }
    });

    useEffect(() => {
        if (isOpen) {
            form.reset(stream || { name: "", subjects: "" });
        }
    }, [isOpen, stream, form]);

    const onSubmit = async (data: StreamFormValues) => {
        try {
            await onSave(data);
            toast({ title: "Success", description: `Stream has been ${stream ? 'updated' : 'added'}.` });
            setIsOpen(false);
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to save stream." });
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                {trigger ? (
                     <div className={cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "w-full")}>
                        {trigger}
                    </div>
                ) : (
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Add New Stream</Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{stream ? "Edit" : "Add New"} Stream</DialogTitle>
                    <DialogDescription>Define a subject stream for grades 11-12.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stream Name</FormLabel>
                                    <FormControl><Input placeholder="e.g., Science" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="subjects"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subject Combinations</FormLabel>
                                    <FormControl>
                                        <Textarea 
                                            placeholder="e.g., Physics, Chemistry, Mathematics, English, Computer Science" 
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
                                Save Stream
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
