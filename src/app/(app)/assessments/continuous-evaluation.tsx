
"use client";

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

const formativeAssessmentsData = [
  {
    student: {
      name: 'Priya Sharma',
      avatar: 'https://picsum.photos/seed/student1/100/100',
      initials: 'PS'
    },
    quiz: '8/10',
    project: 'A',
    observation: 'Good'
  },
  {
    student: {
      name: 'Amit Singh',
      avatar: 'https://picsum.photos/seed/student2/100/100',
      initials: 'AS'
    },
    quiz: '5/10',
    project: 'B',
    observation: 'Needs Focus'
  }
];

export function ContinuousEvaluation() {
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
            <h3 className="text-lg font-semibold">Formative Assessment Records</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Quiz (FA1)</TableHead>
                  <TableHead>Project (FA2)</TableHead>
                  <TableHead>Observation</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formativeAssessmentsData.map((data, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={data.student.avatar} />
                            <AvatarFallback>{data.student.initials}</AvatarFallback>
                        </Avatar>
                        {data.student.name}
                    </TableCell>
                    <TableCell>{data.quiz}</TableCell>
                    <TableCell>{data.project}</TableCell>
                    <TableCell>{data.observation}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>

        <StudentPortfolios />

      </CardContent>
      <CardFooter>
          <Button>View Full Analytics Dashboard</Button>
      </CardFooter>
    </Card>
  );
}
