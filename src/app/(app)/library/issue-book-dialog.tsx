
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

const issueSchema = z.object({
  studentId: z.string().min(1, "Student ID is required."),
  bookId: z.string().min(1, "Book ID or ISBN is required."),
});

type IssueFormValues = z.infer<typeof issueSchema>;

export function IssueBookDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { issueBook, students, books } = useApp();

  const form = useForm<IssueFormValues>({
    resolver: zodResolver(issueSchema),
    defaultValues: {
      studentId: "",
      bookId: "",
    },
  });

  const onSubmit = async (data: IssueFormValues) => {
    try {
      const student = students.find(s => s.id === data.studentId);
      const book = books.find(b => b.id === data.bookId || b.isbn === data.bookId);

      if (!student) {
        form.setError("studentId", { type: "manual", message: "Student not found." });
        return;
      }
      if (!book) {
        form.setError("bookId", { type: "manual", message: "Book not found." });
        return;
      }
      
      await issueBook(data.studentId, data.bookId);

      toast({
        title: "Book Issued!",
        description: `The book "${book.title}" has been issued to ${student.firstName} ${student.lastName}.`,
      });
      setIsOpen(false);
      form.reset();
    } catch (error) {
        const err = error as Error;
        toast({
            variant: "destructive",
            title: "Error",
            description: err.message || "Could not issue book.",
        })
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Issue Book</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Issue Book</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
            <FormField
              control={form.control}
              name="studentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Student ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Scan or enter student ID..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                Confirm Issue
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
