
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useApp } from "@/context/app-context";
import { isPast, parseISO } from "date-fns";

const returnSchema = z.object({
  bookId: z.string().min(1, "Book ID or ISBN is required."),
});

type ReturnFormValues = z.infer<typeof returnSchema>;

export function ReturnBookDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { returnBook, bookIssuances, books } = useApp();

  const form = useForm<ReturnFormValues>({
    resolver: zodResolver(returnSchema),
    defaultValues: {
      bookId: "",
    },
  });

  const onSubmit = async (data: ReturnFormValues) => {
    try {
      const book = books.find(b => b.id === data.bookId || b.isbn === data.bookId);
      if (!book) {
        form.setError("bookId", { type: "manual", message: "Book not found in catalog." });
        return;
      }
        
      const issuance = bookIssuances.find(i => i.bookId === book.id);
      if (!issuance) {
        form.setError("bookId", { type: "manual", message: "This book is not currently issued." });
        return;
      }
      
      await returnBook(issuance.id);
      
      const isOverdue = isPast(parseISO(issuance.dueDate));
      
      toast({
        title: "Book Returned!",
        description: `The book "${book.title}" has been returned. ${isOverdue ? 'Note: The book was overdue.' : ''}`,
      });

      setIsOpen(false);
      form.reset();
    } catch (error) {
       const err = error as Error;
       toast({
         variant: "destructive",
         title: "Error",
         description: err.message || "Could not return book.",
       });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Return Book</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Return Book</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="bookId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Book ID / ISBN</FormLabel>
                  <FormControl>
                    <Input placeholder="Scan or enter book ID..." {...field} />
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
                Confirm Return
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
