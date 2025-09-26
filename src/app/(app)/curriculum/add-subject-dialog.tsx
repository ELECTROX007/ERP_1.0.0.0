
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Subject } from "@/lib/placeholder-data";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const subjectSchema = z.object({
  code: z.string().min(2, "Code is required.").max(10, "Code is too long."),
  name: z.string().min(2, "Subject name is required."),
  type: z.enum(['Core', 'Skill-based', 'Co-Scholastic', 'Language'], {
    required_error: "Subject type is required.",
  }),
});

type SubjectFormValues = z.infer<typeof subjectSchema>;

type AddSubjectDialogProps = {
  onSave: (data: SubjectFormValues) => Promise<void>;
  subject?: Subject;
  trigger?: React.ReactNode;
};

export function AddSubjectDialog({ onSave, subject, trigger }: AddSubjectDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { toast } = useToast();

    const form = useForm<SubjectFormValues>({
        resolver: zodResolver(subjectSchema),
        defaultValues: subject || {
            code: "",
            name: "",
            type: undefined,
        }
    });

    useEffect(() => {
        if (isOpen) {
            form.reset(subject || { code: "", name: "", type: undefined });
        }
    }, [isOpen, subject, form]);

    const onSubmit = async (data: SubjectFormValues) => {
        try {
            await onSave(data);
            toast({ title: "Success", description: `Subject has been ${subject ? 'updated' : 'added'}.` });
            setIsOpen(false);
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to save subject." });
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
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Add New Subject</Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{subject ? "Edit" : "Add New"} Subject</DialogTitle>
                    <DialogDescription>Fill in the details for the new subject.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="code"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subject Code</FormLabel>
                                    <FormControl><Input placeholder="e.g., MATH" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subject Name</FormLabel>
                                    <FormControl><Input placeholder="e.g., Mathematics" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subject Type</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Core">Core</SelectItem>
                                            <SelectItem value="Skill-based">Skill-based</SelectItem>
                                            <SelectItem value="Co-Scholastic">Co-Scholastic</SelectItem>
                                            <SelectItem value="Language">Language</SelectItem>
                                        </SelectContent>
                                    </Select>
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
                                Save Subject
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
