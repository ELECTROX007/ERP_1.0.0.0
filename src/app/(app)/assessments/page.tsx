
"use client";

import { PageHeader } from "@/components/page-header";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ExamCenter } from "./exam-center";
import { ContinuousEvaluation } from "./continuous-evaluation";
import { QuestionBank } from "./question-bank";

export default function AssessmentsPage() {
  return (
    <div>
      <PageHeader
        title="Assessments Module"
        description="Manage every type of academic evaluation, from term-end exams to daily assessments."
      />
      <Tabs defaultValue="exam-center">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="exam-center">Exam Center</TabsTrigger>
          <TabsTrigger value="continuous-evaluation">Continuous Evaluation</TabsTrigger>
          <TabsTrigger value="question-bank">Question Bank</TabsTrigger>
        </TabsList>
        <TabsContent value="exam-center" className="mt-6">
          <ExamCenter />
        </TabsContent>
        <TabsContent value="continuous-evaluation" className="mt-6">
            <ContinuousEvaluation />
        </TabsContent>
        <TabsContent value="question-bank" className="mt-6">
            <QuestionBank />
        </TabsContent>
      </Tabs>
    </div>
  );
}
