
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Library, Loader2, PlusCircle, Trash2 } from "lucide-react";
import { SelectQuestionsDialog } from "./select-questions-dialog";
import { Question } from "@/lib/placeholder-data";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";

const quizSchema = z.object({
  title: z.string().min(3, "Quiz title must be at least 3 characters long."),
  instructions: z.string().optional(),
});

type QuizFormValues = z.infer<typeof quizSchema>;

export function CreateQuizDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isQuestionSelectorOpen, setIsQuestionSelectorOpen] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const { toast } = useToast();

  const form = useForm<QuizFormValues>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      title: "",
      instructions: "",
    },
  });

  const handleSaveQuestions = (questions: Question[]) => {
    setSelectedQuestions(questions);
    setIsQuestionSelectorOpen(false);
  };

  const removeQuestion = (questionId: string) => {
    setSelectedQuestions(prev => prev.filter(q => q.id !== questionId));
  };


  const onSubmit = async (data: QuizFormValues) => {
    // In a real app, you would save this data to your database.
    console.log({ ...data, questions: selectedQuestions });
    toast({
      title: "Quiz Saved!",
      description: `The quiz "${data.title}" has been created with ${selectedQuestions.length} questions.`,
    });
    setIsOpen(false);
    form.reset();
    setSelectedQuestions([]);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => {
          if (!open) {
            form.reset();
            setSelectedQuestions([]);
          }
          setIsOpen(open);
      }}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Quiz
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Quiz</DialogTitle>
            <DialogDescription>
              Use the Question Bank or create new questions for a quick quiz.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quiz Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Chapter 2 Pop Quiz" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="instructions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Instructions</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Instructions for students" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {selectedQuestions.length > 0 && (
                 <Collapsible className="space-y-2">
                    <div className="flex w-full justify-between items-center text-sm font-semibold">
                        <span>{selectedQuestions.length} questions added</span>
                        <CollapsibleTrigger asChild>
                           <div className="flex items-center gap-1 cursor-pointer group">
                                <span>View</span>
                                <ChevronRight className="h-4 w-4 transform transition-transform duration-200 group-data-[state=open]:rotate-90"/>
                           </div>
                        </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent>
                        <div className="space-y-2 rounded-md border p-2 max-h-40 overflow-y-auto">
                            {selectedQuestions.map(q => (
                                <div key={q.id} className="flex justify-between items-center text-sm p-2 bg-muted rounded-md">
                                    <span className="truncate pr-2">{q.questionText}</span>
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeQuestion(q.id)}>
                                        <Trash2 className="h-3 w-3 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CollapsibleContent>
                </Collapsible>
              )}

              <Button variant="outline" className="w-full" type="button" onClick={() => setIsQuestionSelectorOpen(true)}>
                  <Library className="mr-2 h-4 w-4" />
                  {selectedQuestions.length > 0 ? "Add / Edit Questions" : "Add questions from Question Bank"}
              </Button>

              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Quiz
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <SelectQuestionsDialog 
        isOpen={isQuestionSelectorOpen}
        onOpenChange={setIsQuestionSelectorOpen}
        onSave={handleSaveQuestions}
        initiallySelectedQuestions={selectedQuestions}
      />
    </>
  );
}
