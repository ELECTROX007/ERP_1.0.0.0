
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Bot } from "lucide-react";
import { useApp } from "@/context/app-context";
import { generateQuestionPaper } from "@/ai/flows/generate-question-paper";
import { useAuth } from "@/context/auth-context";

const generatorSchema = z.object({
  subject: z.string().min(1, "Subject is required."),
  grade: z.coerce.number().min(1).max(12),
  topics: z.string().min(5, "Please specify at least one topic."),
  numQuestions: z.coerce.number().min(1, "Must be at least 1.").max(10, "Cannot exceed 10 for this demo."),
});

type GeneratorFormValues = z.infer<typeof generatorSchema>;

export function AiQuestionGeneratorDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const { subjects, bulkAddQuestions, questions } = useApp();
  const { user } = useAuth();

  const form = useForm<GeneratorFormValues>({
    resolver: zodResolver(generatorSchema),
    defaultValues: {
      subject: "",
      grade: 10,
      topics: "",
      numQuestions: 5,
    },
  });

  const onSubmit = async (data: GeneratorFormValues) => {
    if (!user) {
        toast({ variant: "destructive", title: "Error", description: "You must be logged in." });
        return;
    }
    
    toast({
      title: "Generating Questions...",
      description: `The AI is now creating ${data.numQuestions} questions for ${data.subject}. This may take a moment.`,
    });

    try {
        const existingQuestionIds = questions.map(q => q.questionId);
        const generatedQuestions = await generateQuestionPaper({ ...data, existingQuestionIds });

        if (!generatedQuestions || generatedQuestions.length === 0) {
            throw new Error("The AI did not return any questions. Please try again.");
        }
        
        const questionsWithAuthor = generatedQuestions.map(q => ({
            ...q,
            author: user.name,
        }));

        await bulkAddQuestions(questionsWithAuthor);

        toast({
            title: "Questions Generated!",
            description: `${generatedQuestions.length} new questions have been added to the bank.`,
        });

        setIsOpen(false);
        form.reset();

    } catch (error) {
        console.error("Failed to generate or save questions:", error);
        toast({
            variant: "destructive",
            title: "Generation Failed",
            description: (error as Error).message || "An unexpected error occurred while generating questions.",
        });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button><Bot className="mr-2 h-4 w-4"/> AI Question Paper Generator</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI Question Paper Generator</DialogTitle>
          <DialogDescription>
            Provide the details below and let AI create a question paper for you.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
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
             <FormField
              control={form.control}
              name="topics"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topics to Cover</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Chemical reactions, Acids and bases, Metals and non-metals" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="numQuestions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Questions</FormLabel>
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
                {form.formState.isSubmitting ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : "Generate"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
