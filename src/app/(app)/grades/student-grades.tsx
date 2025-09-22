"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/context/auth-context";
import { subjects } from "@/lib/placeholder-data";
import { GradeGuidanceButton } from "./grade-guidance-button";
import { useStudents } from "@/context/student-context";

export function StudentGrades() {
  const { user } = useAuth();
  const { students } = useStudents();
  const student = students.find(s => s.email === user?.email);

  if (!student) {
    return <p>Student data not found.</p>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Academic Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Subject</TableHead>
              <TableHead>Grade</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subjects.map(subject => {
              const grade = student.grades[subject] || "N/A";
              return (
                <TableRow key={subject}>
                  <TableCell className="font-medium">{subject}</TableCell>
                  <TableCell>{grade}</TableCell>
                  <TableCell className="text-right">
                    {grade !== "N/A" && (
                        <GradeGuidanceButton
                            studentName={`${student.firstName} ${student.lastName}`}
                            subject={subject}
                            grade={grade}
                        />
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
