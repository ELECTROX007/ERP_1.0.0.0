
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ExamCenter() {
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
            <CardTitle>Exam Center (Summative Assessments)</CardTitle>
            <CardDescription>
              Command center for large-scale, formal examinations.
            </CardDescription>
        </div>
        <Button>Schedule Exam</Button>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Exam scheduling and management table will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
