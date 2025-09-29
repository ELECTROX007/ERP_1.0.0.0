
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ApprovalWorkflow() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Submission & Approval Workflow</CardTitle>
        <CardDescription>
          Manage the review and approval process for all lesson plans.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Approval Workflow functionality will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
