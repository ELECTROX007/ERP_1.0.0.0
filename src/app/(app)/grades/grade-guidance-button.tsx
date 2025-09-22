"use client";

import { useState } from 'react';
import { getGradeBasedGuidance } from '@/ai/flows/grade-based-guidance';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type GradeGuidanceButtonProps = {
  studentName: string;
  subject: string;
  grade: string;
};

export function GradeGuidanceButton({ studentName, subject, grade }: GradeGuidanceButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetGuidance = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);

    try {
      const result = await getGradeBasedGuidance({ studentName, subject, grade });
      if (result.suggestion) {
        setSuggestion(result.suggestion);
      } else {
        throw new Error("Failed to generate guidance.");
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch AI-powered guidance.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="gap-2">
            <Wand2 className="h-4 w-4" />
            Get Guidance
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI-Powered Guidance</DialogTitle>
          <DialogDescription>
            Personalized suggestion for {studentName} in {subject} based on the grade '{grade}'.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {!suggestion && !isLoading && !error && (
             <div className="text-center">
                <p className="mb-4">Click the button below to generate a personalized suggestion.</p>
                <Button onClick={handleGetGuidance}>
                    {isLoading ? 'Generating...' : 'Generate Suggestion'}
                </Button>
            </div>
          )}
          {isLoading && (
             <div className="flex items-center justify-center space-x-2">
                <Wand2 className="h-5 w-5 animate-pulse" />
                <p>Generating personalized feedback...</p>
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {suggestion && (
            <Alert>
                <Wand2 className="h-4 w-4" />
                <AlertTitle>Suggestion</AlertTitle>
                <AlertDescription>
                    {suggestion}
                </AlertDescription>
            </Alert>
          )}
        </div>
        <DialogFooter>
            <Button variant="secondary" onClick={() => setIsOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
