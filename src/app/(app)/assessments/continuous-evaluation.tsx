
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ContinuousEvaluation() {
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
            <CardTitle>Continuous Evaluation (Formative Assessments)</CardTitle>
            <CardDescription>
              Track smaller, ongoing assessments to monitor student progress.
            </CardDescription>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">Create Quiz</Button>
            <Button variant="outline">Create Project Rubric</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Formative assessment tracking table will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
