
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CreateQuizDialog } from "./create-quiz-dialog";
import { CreatePortfolioDialog } from "./create-portfolio-dialog";
import { StudentPortfolios } from "./student-portfolios";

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
        
        <StudentPortfolios />

      </CardContent>
    </Card>
  );
}
