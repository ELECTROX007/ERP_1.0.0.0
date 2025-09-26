
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { AcademicStructure } from "./academic-structure";
import { SubjectStreamManagement } from "./subject-stream-management";
import { CheckCircle } from "lucide-react";

export default function CurriculumPage() {
  return (
    <div>
      <PageHeader
        title="Curriculum Management"
        description="Design, manage, and track curriculum across all subjects and grades."
      />
      <Tabs defaultValue="framework">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="framework">Curriculum Framework</TabsTrigger>
          <TabsTrigger value="syllabus">Subject & Syllabus</TabsTrigger>
          <TabsTrigger value="sequence">Scope & Sequence</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Dashboard</TabsTrigger>
        </TabsList>
        <TabsContent value="framework">
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Framework</CardTitle>
              <CardDescription>
                Define the overall structure and educational goals of your
                curriculum.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <AcademicStructure />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="syllabus">
          <SubjectStreamManagement />
        </TabsContent>
        <TabsContent value="sequence">
          <Card>
            <CardHeader>
              <CardTitle>Scope & Sequence</CardTitle>
              <CardDescription>
                Outline the progression of topics and skills across different
                grade levels.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Academic Calendar Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 mr-3 text-green-500 flex-shrink-0 mt-1" />
                      <span>Map curriculum to working days and academic calendar</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 mr-3 text-green-500 flex-shrink-0 mt-1" />
                      <span>Holiday and event integration with curriculum planning</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 mr-3 text-green-500 flex-shrink-0 mt-1" />
                      <span>Buffer days allocation for revision and catch-up</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="compliance">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Dashboard</CardTitle>
              <CardDescription>
                Track curriculum adherence to national or state educational
                standards.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                This section will provide a dashboard to monitor compliance
                with educational standards.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
