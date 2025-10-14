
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
import { MoreHorizontal, Search } from "lucide-react";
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

export function QuestionBank() {
  const { questions, loading } = useApp();
  const [searchQuery, setSearchQuery] = useState("");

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
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem>View/Edit</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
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
