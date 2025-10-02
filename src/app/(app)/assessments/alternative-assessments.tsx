
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AlternativeAssessments() {
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
            <CardTitle>Alternative Assessments (SEN)</CardTitle>
            <CardDescription>
              Specialized module to cater to students with special educational needs.
            </CardDescription>
        </div>
         <div className="flex gap-2">
            <Button variant="outline">Manage IEP Assessments</Button>
            <Button>Create Competency-Based Assessment</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">IEP and competency-based assessment tools will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
