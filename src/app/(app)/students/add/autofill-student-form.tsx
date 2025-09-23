"use client";

import { useState } from 'react';
import { autofillStudentForm } from '@/ai/flows/autofill-student-form';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';

type AutofillStudentFormProps = {
  onDataExtracted: (data: any) => void;
};

export function AutofillStudentForm({ onDataExtracted }: AutofillStudentFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAutofill = async () => {
    if (!description) {
      setError("Please provide a description of the student.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await autofillStudentForm({ description });
      onDataExtracted(result);
      setIsOpen(false);
      setDescription("");
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not extract student details.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Sparkles className="h-4 w-4" />
          Autofill with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Autofill with AI</DialogTitle>
          <DialogDescription>
            Describe the new student in the text area below. The AI will extract the details and fill out the form for you to review.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <Textarea
            placeholder="e.g., 'Enroll Priya Sharma, born on May 15, 2010. She is joining Grade 8. Her father, Rohan Sharma, is an engineer with phone 9876543210. Her mother is Sunita Sharma, a doctor, contact 9876543211. They live at 123 Blossom Avenue, Mumbai. Priya has a peanut allergy.'"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={8}
          />
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button onClick={handleAutofill} disabled={isLoading}>
            {isLoading ? (
              <>
                <Wand2 className="mr-2 h-4 w-4 animate-pulse" />
                Extracting...
              </>
            ) : (
              'Autofill Form'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
