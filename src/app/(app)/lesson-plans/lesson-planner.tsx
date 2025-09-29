
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LessonPlanner() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lesson Planner</CardTitle>
        <CardDescription>
          Create, manage, and track unit plans and their lessons.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Lesson Planner functionality will be implemented here.</p>
            <Button className="mt-4">Create New Unit Plan</Button>
        </div>
      </CardContent>
    </Card>
  );
}
