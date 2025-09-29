
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ResourceRepository() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Digital Resource Repository</CardTitle>
        <CardDescription>
          A centralized digital library for all teaching materials.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Resource Repository functionality will be implemented here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
