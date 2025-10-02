
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, PlusCircle } from "lucide-react";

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
            <Button variant="outline"><PlusCircle className="mr-2 h-4 w-4"/> Add New Question</Button>
            <Button><Bot className="mr-2 h-4 w-4"/> AI Question Paper Generator</Button>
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
