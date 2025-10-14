
"use client";

import { useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search, Trash2 } from "lucide-react";
import { AddQuestionDialog } from "./add-question-dialog";
import { AiQuestionGeneratorDialog } from "./ai-question-generator-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/app-context';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Question } from '@/lib/placeholder-data';


export function QuestionBank() {
  const { questions, loading, deleteQuestion } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const filteredQuestions = useMemo(() => {
    if (!searchQuery) {
      return questions;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return questions.filter(
      (q) =>
        q.questionId.toLowerCase().includes(lowercasedQuery) ||
        q.topic.toLowerCase().includes(lowercasedQuery) ||
        q.type.toLowerCase().includes(lowercasedQuery) ||
        q.author.toLowerCase().includes(lowercasedQuery)
    );
  }, [questions, searchQuery]);

  const handleDelete = async (question: Question) => {
    try {
      await deleteQuestion(question.id);
      toast({ title: "Question Deleted", description: `Question "${question.questionId}" has been removed.` });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to delete question." });
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
            <CardTitle>Question Bank</CardTitle>
            <CardDescription>
              A centralized repository for all assessment questions.
            </CardDescription>
        </div>
         <div className="flex gap-2">
            <AddQuestionDialog />
            <AiQuestionGeneratorDialog />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 mb-6">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Search questions with natural language or advanced operators..." 
                    className="pl-10" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <Button>Search</Button>
        </div>

        <div className="border rounded-lg">
            <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Question ID</TableHead>
                    <TableHead>Topic</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Difficulty</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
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
                        <TableCell className="font-mono">{question.questionId}</TableCell>
                        <TableCell>{question.topic}</TableCell>
                        <TableCell>{question.type}</TableCell>
                        <TableCell>{question.difficulty}</TableCell>
                        <TableCell>{question.author}</TableCell>
                        <TableCell className="text-right">
                            <AlertDialog>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <AddQuestionDialog question={question}>
                                            <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">View/Edit</div>
                                        </AddQuestionDialog>
                                        <AlertDialogTrigger asChild>
                                            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                               <Trash2 className="mr-2 h-4 w-4" /> Delete
                                            </DropdownMenuItem>
                                        </AlertDialogTrigger>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete the question "{question.questionId}".
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(question)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </TableCell>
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
      </CardContent>
    </Card>
  );
}
