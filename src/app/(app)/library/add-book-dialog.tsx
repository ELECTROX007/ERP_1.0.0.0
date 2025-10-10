
"use client";

import { useState } from "react";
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
  DialogClose,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Sparkles } from "lucide-react";
import { generateRandomBook } from "@/ai/flows/generate-book";
import { useApp } from "@/context/app-context";

const bookSchema = z.object({
  id: z.string().min(1, "Book ID is required."),
  title: z.string().min(1, "Title is required."),
  author: z.string().min(1, "Author is required."),
  isbn: z.string().min(10, "A valid ISBN is required."),
  subject: z.string().min(1, "Subject is required."),
  totalCopies: z.coerce.number().min(1, "At least one copy is required."),
});

type BookFormValues = z.infer<typeof bookSchema>;

type AddBookDialogProps = {
  onSave: (data: BookFormValues) => Promise<void>;
};

export function AddBookDialog({ onSave }: AddBookDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const { books } = useApp();

  const form = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      id: "",
      title: "",
      author: "",
      isbn: "",
      subject: "",
      totalCopies: 1,
    },
  });

  const handleAutofill = async () => {
    setIsGenerating(true);
    try {
        const existingBooks = books.map(b => ({ id: b.id, isbn: b.isbn }));
        const bookData = await generateRandomBook({ existingBooks });
        form.reset(bookData);
        toast({
            title: "Form Autofilled",
            description: "Review the generated details and save.",
        });
    } catch (error) {
        console.error("Failed to generate book data:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not generate book details. Please try again.",
        });
    } finally {
        setIsGenerating(false);
    }
  };

  const onSubmit = async (data: BookFormValues) => {
    try {
      await onSave(data);
      toast({ title: "Success", description: "New book has been added to the catalog." });
      setIsOpen(false);
      form.reset();
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to add book." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Book
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Book</DialogTitle>
          <DialogDescription className="flex justify-between items-center">
            <span>Enter the details of the new book to add it to the inventory.</span>
            <Button variant="outline" size="sm" onClick={handleAutofill} disabled={isGenerating}>
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Autofill
            </Button>
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="id" render={({ field }) => ( <FormItem><FormLabel>Book ID</FormLabel><FormControl><Input placeholder="B-00125" {...field} /></FormControl><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="isbn" render={({ field }) => ( <FormItem><FormLabel>ISBN</FormLabel><FormControl><Input placeholder="978-..." {...field} /></FormControl><FormMessage /></FormItem> )}/>
            </div>
            <FormField control={form.control} name="title" render={({ field }) => ( <FormItem><FormLabel>Title</FormLabel><FormControl><Input placeholder="The Great Gatsby" {...field} /></FormControl><FormMessage /></FormItem> )}/>
            <FormField control={form.control} name="author" render={({ field }) => ( <FormItem><FormLabel>Author</FormLabel><FormControl><Input placeholder="F. Scott Fitzgerald" {...field} /></FormControl><FormMessage /></FormItem> )}/>
            <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="subject" render={({ field }) => ( <FormItem><FormLabel>Subject</FormLabel><FormControl><Input placeholder="Fiction" {...field} /></FormControl><FormMessage /></FormItem> )}/>
                <FormField control={form.control} name="totalCopies" render={({ field }) => ( <FormItem><FormLabel>Total Copies</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )}/>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Add Book
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
