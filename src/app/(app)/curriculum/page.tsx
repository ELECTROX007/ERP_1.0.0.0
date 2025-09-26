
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
import { Button } from "@/components/ui/button";
import { Calendar, Clock, BookOpen, PlusCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";


const plans = [
    { unit: "1. Chemical Reactions", hours: "12 hrs", timeline: "Apr 1 - Apr 15", progress: 100 },
    { unit: "2. Acids, Bases, Salts", hours: "15 hrs", timeline: "Apr 16 - May 5", progress: 75 },
    { unit: "3. Metals and Non-metals", hours: "18 hrs", timeline: "May 6 - May 25", progress: 40 },
];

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
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Working Days</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">220</div>
                  <p className="text-xs text-muted-foreground">For Academic Year 2024-2025</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Holidays & Events</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">45 Days</div>
                  <p className="text-xs text-muted-foreground">Integrated from calendar</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Buffer/Revision Days</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">15 Days</div>
                  <p className="text-xs text-muted-foreground">Allocated for catch-up and exams</p>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Scope & Sequence Planning</CardTitle>
                <CardDescription>
                  Break down the syllabus into units and map it to the academic calendar.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-6">
                    <span className="font-medium">Plan for:</span>
                    <Select defaultValue="10">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Class" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="10">Class 10</SelectItem>
                            <SelectItem value="9">Class 9</SelectItem>
                            <SelectItem value="11">Class 11</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select defaultValue="science">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Subject" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="science">Science</SelectItem>
                            <SelectItem value="maths">Maths</SelectItem>
                            <SelectItem value="english">English</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-1/3">Unit / Chapter</TableHead>
                            <TableHead>Allocated Hours</TableHead>
                            <TableHead>Timeline</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {plans.map((plan) => (
                            <TableRow key={plan.unit}>
                                <TableCell className="font-medium">{plan.unit}</TableCell>
                                <TableCell>{plan.hours}</TableCell>
                                <TableCell>{plan.timeline}</TableCell>
                                <TableCell><Progress value={plan.progress} className="w-[60%]" /></TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm">View Plan</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </CardContent>
              <CardFooter>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Unit Plan
                </Button>
              </CardFooter>
            </Card>
          </div>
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
