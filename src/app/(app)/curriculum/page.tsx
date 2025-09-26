
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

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
              <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Academic Structure</CardTitle>
                    <CardDescription>Define terms, grades, and period structures.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">No academic structure defined yet.</p>
                </CardContent>
                 <CardFooter>
                    <Button variant="outline">Define Structure</Button>
                </CardFooter>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="syllabus">
          <Card>
            <CardHeader>
              <CardTitle>Subject & Syllabus</CardTitle>
              <CardDescription>
                Manage subjects offered, and detail the syllabus for each grade
                level.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                This section will allow for detailed syllabus creation and
                management for each subject.
              </p>
            </CardContent>
          </Card>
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
            <CardContent className="space-y-2">
              <p>
                This section will feature tools for planning the long-term
                scope and sequence of learning.
              </p>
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
