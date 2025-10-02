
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
import { AdhocTests } from "./adhoc-tests";
import { AlternativeAssessments } from "./alternative-assessments";

export default function AssessmentsPage() {
  return (
    <div>
      <PageHeader
        title="Assessments Module"
        description="Manage every type of academic evaluation, from term-end exams to daily assessments."
      />
      <Tabs defaultValue="exam-center">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="exam-center">Exam Center</TabsTrigger>
          <TabsTrigger value="continuous-evaluation">Continuous Evaluation</TabsTrigger>
          <TabsTrigger value="question-bank">Question Bank</TabsTrigger>
          <TabsTrigger value="adhoc-tests">Ad-hoc & Class Tests</TabsTrigger>
          <TabsTrigger value="alternative-assessments">Alternative Assessments</TabsTrigger>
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
        <TabsContent value="adhoc-tests" className="mt-6">
            <AdhocTests />
        </TabsContent>
        <TabsContent value="alternative-assessments" className="mt-6">
            <AlternativeAssessments />
        </TabsContent>
      </Tabs>
    </div>
  );
}
