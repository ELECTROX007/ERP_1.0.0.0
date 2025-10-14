
"use client";

import { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle } from "lucide-react";
import { useApp } from "@/context/app-context";
import { useAuth } from "@/context/auth-context";
import { Question } from "@/lib/placeholder-data";

const questionSchema = z.object({
  questionId: z.string().min(5, "Question ID must be at least 5 characters."),
  questionText: z.string().min(10, "Question must be at least 10 characters long."),
  subject: z.string().min(1, "Subject is required."),
  grade: z.coerce.number().min(1).max(12),
  topic: z.string().min(2, "Topic is required."),
  type: z.enum(["MCQ", "Descriptive", "Short Answer", "Long Answer"]),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  marks: z.coerce.number().min(1, "Marks must be at least 1."),
  author: z.string().optional(),
});

type QuestionFormValues = z.infer<typeof questionSchema>;

type AddQuestionDialogProps = {
  question?: Question;
  onSave?: (data: any) => void;
  children?: React.ReactNode;
};

export function AddQuestionDialog({ question, onSave, children }: AddQuestionDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { subjects, addQuestion, updateQuestion } = useApp();
  const { user } = useAuth();
  const isEditMode = !!question;

  const form = useForm<QuestionFormValues>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      questionId: "",
      questionText: "",
      subject: "",
      grade: 10,
      topic: "",
      type: "Short Answer",
      difficulty: "Medium",
      marks: 1,
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (isEditMode) {
        form.reset(question);
      } else {
        form.reset({
          questionId: "",
          questionText: "",
          subject: "",
          grade: 10,
          topic: "",
          type: "Short Answer",
          difficulty: "Medium",
          marks: 1,
        });
      }
    }
  }, [isOpen, isEditMode, question, form]);

  const onSubmit = async (data: QuestionFormValues) => {
    if (!user) {
        toast({ variant: "destructive", title: "Error", description: "You must be logged in to add a question." });
        return;
    }
    try {
        if (isEditMode) {
            await updateQuestion(question.id, data);
            toast({ title: "Question Updated!", description: "The question has been updated successfully."});
        } else {
            await addQuestion({ ...data, author: user.name });
            toast({ title: "Question Saved!", description: `The new question has been added to the question bank.` });
        }
        setIsOpen(false);
        form.reset();
    } catch(e) {
        toast({
            variant: "destructive",
            title: "Error saving question",
            description: "There was an issue saving the question. Please try again.",
        });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children || <Button variant="outline"><PlusCircle className="mr-2 h-4 w-4"/> Add New Question</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Question' : 'Add New Question'}</DialogTitle>
          <DialogDescription>
            {isEditMode ? 'Update the details for this question.' : 'Enter the details of the new question to add it to the repository.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="questionId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question ID</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Q-PHY-11-001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="questionText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter the full question text here..." {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select Subject" /></SelectTrigger></FormControl>
                        <SelectContent>{subjects.map(s => (<SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>))}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="grade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Grade</FormLabel>
                    <Select onValueChange={(v) => field.onChange(Number(v))} value={String(field.value)}>
                        <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                        <SelectContent>{Array.from({length: 12}, (_,i)=>i+1).map(g => (<SelectItem key={g} value={String(g)}>Grade {g}</SelectItem>))}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Chemical Bonding" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Question Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="MCQ">MCQ</SelectItem>
                            <SelectItem value="Descriptive">Descriptive</SelectItem>
                            <SelectItem value="Short Answer">Short Answer</SelectItem>
                            <SelectItem value="Long Answer">Long Answer</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="difficulty"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Difficulty</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Easy">Easy</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="Hard">Hard</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="marks"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Marks</FormLabel>
                        <FormControl>
                        <Input type="number" min="1" {...field} />
                        </FormControl>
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
                {isEditMode ? 'Save Changes' : 'Save Question'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
