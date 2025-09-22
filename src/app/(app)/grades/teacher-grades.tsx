"use client";

import { useState } from "react";
import { subjects } from "@/lib/placeholder-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { GradeGuidanceButton } from "./grade-guidance-button";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useStudents } from "@/context/student-context";

export function TeacherGrades() {
  const { students } = useStudents();
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [studentGrades, setStudentGrades] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleStudentChange = (studentId: string) => {
    setSelectedStudentId(studentId);
    const student = students.find(s => s.id === studentId);
    setStudentGrades(student?.grades || {});
  };

  const handleGradeChange = (subject: string, grade: string) => {
    setStudentGrades(prev => ({ ...prev, [subject]: grade }));
  };

  const handleSaveChanges = () => {
    if (!selectedStudentId) return;
    // Here you would typically make an API call to save the grades
    console.log("Saving grades for student", selectedStudentId, studentGrades);
    toast({
        title: "Grades Saved",
        description: "The student's grades have been updated.",
    })
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
            <CardTitle>Select Student</CardTitle>
            <CardDescription>Choose a student to view or manage their grades.</CardDescription>
        </CardHeader>
        <CardContent>
            <Select onValueChange={handleStudentChange}>
                <SelectTrigger className="w-full md:w-1/2">
                    <SelectValue placeholder="Select a student" />
                </SelectTrigger>
                <SelectContent>
                    {students.map(student => (
                    <SelectItem key={student.id} value={student.id}>
                        {student.firstName} {student.lastName} (Grade {student.grade})
                    </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </CardContent>
      </Card>

      {selectedStudent && (
        <Card>
          <CardHeader>
            <CardTitle>Manage Grades for {selectedStudent.firstName} {selectedStudent.lastName}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Subject</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead className="text-right">AI Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjects.map(subject => (
                  <TableRow key={subject}>
                    <TableCell className="font-medium">{subject}</TableCell>
                    <TableCell>
                      <Input
                        className="w-24"
                        value={studentGrades[subject] || ""}
                        onChange={e => handleGradeChange(subject, e.target.value)}
                        placeholder="e.g. A+"
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      {studentGrades[subject] && (
                        <GradeGuidanceButton
                          studentName={`${selectedStudent.firstName} ${selectedStudent.lastName}`}
                          subject={subject}
                          grade={studentGrades[subject]}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-6 flex justify-end">
                <Button onClick={handleSaveChanges}>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
