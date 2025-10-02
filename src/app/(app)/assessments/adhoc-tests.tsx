
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function AdhocTests() {
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
            <CardTitle>Ad-hoc & Class Tests</CardTitle>
            <CardDescription>
              A lightweight tool for creating and managing informal or surprise tests.
            </CardDescription>
        </div>
        <Button>Create Quick Test</Button>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Quick test creation and management will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
