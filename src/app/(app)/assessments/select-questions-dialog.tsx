
"use client";

import { useMemo, useState, useEffect } from 'react';
import { useApp } from '@/context/app-context';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Question } from '@/lib/placeholder-data';
import { Checkbox } from '@/components/ui/checkbox';

type SelectQuestionsDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (questions: Question[]) => void;
  initiallySelectedQuestions: Question[];
};

export function SelectQuestionsDialog({ isOpen, onOpenChange, onSave, initiallySelectedQuestions }: SelectQuestionsDialogProps) {
  const { questions, loading } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<Record<string, Question>>({});

  useEffect(() => {
    if (isOpen) {
        const initialSelection = initiallySelectedQuestions.reduce((acc, q) => {
            acc[q.id] = q;
            return acc;
        }, {} as Record<string, Question>);
        setSelected(initialSelection);
    }
  }, [isOpen, initiallySelectedQuestions]);


  const filteredQuestions = useMemo(() => {
    if (!searchQuery) {
      return questions;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return questions.filter(
      (q) =>
        q.questionId.toLowerCase().includes(lowercasedQuery) ||
        q.topic.toLowerCase().includes(lowercasedQuery) ||
        q.questionText.toLowerCase().includes(lowercasedQuery) ||
        q.author.toLowerCase().includes(lowercasedQuery)
    );
  }, [questions, searchQuery]);

  const handleSelect = (question: Question, checked: boolean | 'indeterminate') => {
    setSelected(prev => {
        const newSelected = {...prev};
        if (checked) {
            newSelected[question.id] = question;
        } else {
            delete newSelected[question.id];
        }
        return newSelected;
    });
  };
  
  const handleSelectAll = (checked: boolean | 'indeterminate') => {
      if(checked) {
          const newSelected = filteredQuestions.reduce((acc, q) => {
              acc[q.id] = q;
              return acc;
          }, {} as Record<string, Question>);
          setSelected(newSelected);
      } else {
          setSelected({});
      }
  }
  
  const handleConfirm = () => {
    onSave(Object.values(selected));
  }
  
  const isAllSelected = filteredQuestions.length > 0 && filteredQuestions.every(q => selected[q.id]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Select Questions from Bank</DialogTitle>
          <DialogDescription>
            Search, filter, and select the questions you want to add to this quiz.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2 mb-4">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Search questions..." 
                    className="pl-10" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>

        <div className="border rounded-lg max-h-[50vh] overflow-y-auto">
            <Table>
                <TableHeader className="sticky top-0 bg-background">
                    <TableRow>
                        <TableHead className="w-12">
                           <Checkbox
                             checked={isAllSelected}
                             onCheckedChange={handleSelectAll}
                           />
                        </TableHead>
                        <TableHead className="w-1/3">Question</TableHead>
                        <TableHead>Topic</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Difficulty</TableHead>
                        <TableHead>Marks</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loading.questions ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                               <Skeleton className="w-full h-10" />
                            </TableCell>
                        </TableRow>
                    ) : filteredQuestions.map((question) => (
                        <TableRow key={question.id}>
                            <TableCell>
                                <Checkbox
                                    checked={!!selected[question.id]}
                                    onCheckedChange={(checked) => handleSelect(question, checked)}
                                />
                            </TableCell>
                            <TableCell className="font-medium truncate">{question.questionText}</TableCell>
                            <TableCell>{question.topic}</TableCell>
                            <TableCell>{question.type}</TableCell>
                            <TableCell>{question.difficulty}</TableCell>
                            <TableCell>{question.marks}</TableCell>
                        </TableRow>
                    ))}
                    {!loading.questions && filteredQuestions.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                No questions found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
        <DialogFooter>
            <Button variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleConfirm}>Add {Object.keys(selected).length} Questions</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
