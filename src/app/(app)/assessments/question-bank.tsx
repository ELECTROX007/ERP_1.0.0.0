
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, PlusCircle } from "lucide-react";
import { AddQuestionDialog } from "./add-question-dialog";
import { AiQuestionGeneratorDialog } from "./ai-question-generator-dialog";

export function QuestionBank() {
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
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Intelligent search and question table will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
