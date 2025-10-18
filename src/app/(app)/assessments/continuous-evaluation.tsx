
"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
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
import { EditableTableCell } from "./editable-table-cell";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function ContinuousEvaluation() {
    const { formativeAssessments, subjects, loading, updateFormativeAssessment } = useApp();
    const [selectedClass, setSelectedClass] = useState("10");
    const [selectedSubject, setSelectedSubject] = useState("All");
    const [editedAssessments, setEditedAssessments] = useState<{[id: string]: Partial<FormativeAssessment>}>({});
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    const filteredAssessments = useMemo(() => {
        return formativeAssessments
            .filter(a => String(a.grade) === selectedClass)
            .filter(a => selectedSubject === "All" || a.subject === selectedSubject);
    }, [formativeAssessments, selectedClass, selectedSubject]);

    const handleUpdate = (id: string, field: keyof FormativeAssessment, value: string | number) => {
        setEditedAssessments(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: value
            }
        }));
    };

    const handleSaveChanges = async () => {
        setIsSaving(true);
        try {
            const updates = Object.entries(editedAssessments).map(([id, data]) => 
                updateFormativeAssessment(id, data)
            );
            await Promise.all(updates);
            setEditedAssessments({});
            toast({ title: "Success", description: "Formative assessment records updated." });
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Error", description: "Failed to save changes." });
        } finally {
            setIsSaving(false);
        }
    };
    
    const handleDiscardChanges = () => {
        setEditedAssessments({});
    };
    
    const isDirty = Object.keys(editedAssessments).length > 0;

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
        
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="text-lg font-semibold">Formative Assessment Records</h3>
                 <div className="flex flex-wrap items-center gap-2">
                     <Select value={selectedClass} onValueChange={setSelectedClass}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Class" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Classes</SelectItem>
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
                            <SelectItem value="All">All Subjects</SelectItem>
                            {subjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            {loading.formativeAssessments ? <Skeleton className="h-48 w-full" /> : (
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
                  {filteredAssessments.map((assessment) => {
                    const editedData = editedAssessments[assessment.id] || {};
                    return (
                        <TableRow key={assessment.id}>
                            <TableCell className="font-medium flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={`https://picsum.photos/seed/${assessment.studentId}/100/100`} />
                                    <AvatarFallback>{assessment.studentName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {assessment.studentName}
                            </TableCell>
                            <TableCell>
                                <EditableTableCell 
                                    value={editedData.quiz ?? assessment.quiz}
                                    onSave={(value) => handleUpdate(assessment.id, 'quiz', value)}
                                />
                            </TableCell>
                            <TableCell>
                                <EditableTableCell 
                                    value={editedData.project ?? assessment.project}
                                    onSave={(value) => handleUpdate(assessment.id, 'project', value)}
                                />
                            </TableCell>
                            <TableCell>
                                <EditableTableCell 
                                    value={editedData.observation ?? assessment.observation}
                                    onSave={(value) => handleUpdate(assessment.id, 'observation', value)}
                                    inputType="textarea"
                                />
                            </TableCell>
                        </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            )}
            {isDirty && (
                <div className="flex justify-end gap-2 mt-4">
                    <Button variant="ghost" onClick={handleDiscardChanges}>Discard</Button>
                    <Button onClick={handleSaveChanges} disabled={isSaving}>
                        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                        Save Changes
                    </Button>
                </div>
            )}
        </div>

        <StudentPortfolios />

      </CardContent>
    </Card>
  );
}

    