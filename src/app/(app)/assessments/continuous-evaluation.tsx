
"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CreateQuizDialog } from "./create-quiz-dialog";
import { CreatePortfolioDialog } from "./create-portfolio-dialog";
import { StudentPortfolios } from "./student-portfolios";
import { useApp } from "@/context/app-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormativeAssessment } from "@/lib/placeholder-data";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";


export function ContinuousEvaluation() {
    const { students, formativeAssessments, subjects, loading, updateFormativeAssessment, addFormativeAssessment } = useApp();
    const [selectedClass, setSelectedClass] = useState("10");
    const [selectedSubject, setSelectedSubject] = useState("Science");
    const [savingStates, setSavingStates] = useState<{ [key: string]: boolean }>({});

    const { toast } = useToast();

    const quizProjectOptions = ['A', 'B', 'C', 'D', 'F'];
    const observationOptions = ['Excellent', 'Good', 'Fair', 'Poor'];

    const filteredStudents = useMemo(() => {
        return students.filter(s => String(s.grade) === selectedClass && s.status === 'Active');
    }, [students, selectedClass]);
    
    const assessmentData = useMemo(() => {
        return filteredStudents.map(student => {
            const assessment = formativeAssessments.find(a => a.studentId === student.id && a.subject === selectedSubject);
            return {
                studentId: student.id,
                studentName: `${student.firstName} ${student.lastName}`,
                assessmentId: assessment?.id,
                quiz: assessment?.quiz || '-',
                project: assessment?.project || '-',
                observation: assessment?.observation || '-',
            };
        });
    }, [filteredStudents, formativeAssessments, selectedSubject]);


    const handleUpdate = async (studentId: string, field: keyof Omit<FormativeAssessment, 'id' | 'studentId' | 'studentName' | 'grade' | 'section' | 'subject'>, value: string) => {
        setSavingStates(prev => ({ ...prev, [`${studentId}-${String(field)}`]: true }));
        try {
            const existingRecord = assessmentData.find(d => d.studentId === studentId);
            
            if (existingRecord?.assessmentId) {
                await updateFormativeAssessment(existingRecord.assessmentId, { [field]: value });
            } else {
                const student = filteredStudents.find(s => s.id === studentId);
                if (student) {
                    const newRecord: Omit<FormativeAssessment, 'id'> = {
                        studentId: student.id,
                        studentName: `${student.firstName} ${student.lastName}`,
                        grade: student.grade,
                        section: student.section,
                        subject: selectedSubject,
                        quiz: '-',
                        project: '-',
                        observation: '-',
                        ...{ [field]: value }
                    };
                    await addFormativeAssessment(newRecord);
                }
            }
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to save change." });
        } finally {
            setSavingStates(prev => ({ ...prev, [`${studentId}-${String(field)}`]: false }));
        }
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Formative Assessments & Portfolios</CardTitle>
        <CardDescription>
          Create, manage, and analyze various formative assessments to track student progress.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CreateQuizDialog />
            <CreatePortfolioDialog />
        </div>
        
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger>
                     <h3 className="text-lg font-semibold">Formative Assessment Records</h3>
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                             <div className="flex flex-wrap items-center gap-2">
                                 <Select value={selectedClass} onValueChange={setSelectedClass}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Filter by Class" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Array.from({length: 12}, (_, i) => i + 1).map(g => (
                                            <SelectItem key={g} value={String(g)}>Grade {g}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                 <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Filter by Subject" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {subjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        {loading.formativeAssessments || loading.students ? <Skeleton className="h-48 w-full" /> : (
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Student</TableHead>
                                <TableHead>Quiz</TableHead>
                                <TableHead>Project</TableHead>
                                <TableHead>Observation</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {assessmentData.map((record) => {
                                const isSavingQuiz = savingStates[`${record.studentId}-quiz`];
                                const isSavingProject = savingStates[`${record.studentId}-project`];
                                const isSavingObservation = savingStates[`${record.studentId}-observation`];

                                const getCellBg = (value: string) => {
                                    if (value === 'A' || value === 'Excellent') return 'bg-green-100 dark:bg-green-900/50';
                                    if (value === 'B' || value === 'Good') return 'bg-blue-100 dark:bg-blue-900/50';
                                    if (value === 'C' || value === 'Fair') return 'bg-yellow-100 dark:bg-yellow-900/50';
                                    if (value === 'D' || value === 'Poor') return 'bg-orange-100 dark:bg-orange-900/50';
                                    if (value === 'F') return 'bg-red-100 dark:bg-red-900/50';
                                    return '';
                                }

                                return (
                                    <TableRow key={record.studentId}>
                                        <TableCell className="font-medium flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={`https://picsum.photos/seed/${record.studentId}/100/100`} />
                                                <AvatarFallback>{record.studentName.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            {record.studentName}
                                        </TableCell>
                                        <TableCell className={cn("w-36", getCellBg(record.quiz))}>
                                            {isSavingQuiz ? <Loader2 className="h-4 w-4 animate-spin"/> : (
                                                <Select value={record.quiz} onValueChange={(value) => handleUpdate(record.studentId, 'quiz', value)}>
                                                    <SelectTrigger className="border-0 focus:ring-0 focus:ring-offset-0 bg-transparent"><SelectValue /></SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="-">-</SelectItem>
                                                        {quizProjectOptions.map(o => <SelectItem key={`q-${o}`} value={o}>{o}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        </TableCell>
                                        <TableCell className={cn("w-36", getCellBg(record.project))}>
                                            {isSavingProject ? <Loader2 className="h-4 w-4 animate-spin"/> : (
                                                <Select value={record.project} onValueChange={(value) => handleUpdate(record.studentId, 'project', value)}>
                                                    <SelectTrigger className="border-0 focus:ring-0 focus:ring-offset-0 bg-transparent"><SelectValue /></SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="-">-</SelectItem>
                                                        {quizProjectOptions.map(o => <SelectItem key={`p-${o}`} value={o}>{o}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        </TableCell>
                                        <TableCell className={cn("w-40", getCellBg(record.observation))}>
                                            {isSavingObservation ? <Loader2 className="h-4 w-4 animate-spin"/> : (
                                                <Select value={record.observation} onValueChange={(value) => handleUpdate(record.studentId, 'observation', value)}>
                                                    <SelectTrigger className="border-0 focus:ring-0 focus:ring-offset-0 bg-transparent"><SelectValue /></SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="-">-</SelectItem>
                                                        {observationOptions.map(o => <SelectItem key={`o-${o}`} value={o}>{o}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                )
                              })}
                            </TableBody>
                          </Table>
                        )}
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>

        <StudentPortfolios />

      </CardContent>
    </Card>
  );
}
