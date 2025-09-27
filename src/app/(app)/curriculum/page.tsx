
"use client";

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
import { Calendar, Clock, BookOpen, MoreHorizontal, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { useApp } from "@/context/app-context";
import { useMemo, useState } from "react";
import { format, differenceInDays, eachDayOfInterval } from "date-fns";
import { UnitPlanDialog } from "./unit-plan-dialog";
import { UnitPlan } from "@/lib/placeholder-data";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

function ScopeAndSequence() {
    const { unitPlans, subjects, loading, deleteUnitPlan, academicStructure } = useApp();
    const [selectedClass, setSelectedClass] = useState('10');
    const [selectedSubject, setSelectedSubject] = useState('All');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<UnitPlan | undefined>(undefined);
    const { toast } = useToast();

    const filteredPlans = useMemo(() => {
        return unitPlans
            .filter(plan => plan.class === parseInt(selectedClass))
            .filter(plan => selectedSubject === 'All' || plan.subject === selectedSubject);
    }, [unitPlans, selectedClass, selectedSubject]);

    const handleEditPlan = (plan: UnitPlan) => {
        setSelectedPlan(plan);
        setIsDialogOpen(true);
    };

    const handleCreatePlan = () => {
        setSelectedPlan(undefined);
        setIsDialogOpen(true);
    };
    
    const handleDeletePlan = async (id: string) => {
        try {
            await deleteUnitPlan(id);
            toast({ title: "Success", description: "Unit plan has been deleted." });
        } catch (error) {
            toast({ variant: "destructive", title: "Error", description: "Failed to delete unit plan." });
        }
    };
    
    const calendarData = useMemo(() => {
        if (!academicStructure) return { totalWorkingDays: 0, holidays: 0, bufferDays: 0, academicYearString: "Not Set" };

        const { academicYear, holidays, bufferDays } = academicStructure;
        const startDate = new Date(academicYear.startDate);
        const endDate = new Date(academicYear.endDate);
        
        const academicYearString = `${format(startDate, "yyyy")}-${format(endDate, "yyyy")}`;
        
        const allDays = eachDayOfInterval({ start: startDate, end: endDate });
        const totalDays = allDays.length;
        
        const weekends = allDays.filter(day => day.getDay() === 0 || day.getDay() === 6).length;
        
        const totalWorkingDays = totalDays - weekends - holidays - bufferDays;

        return {
            totalWorkingDays,
            holidays,
            bufferDays,
            academicYearString,
        }

    }, [academicStructure]);

    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Working Days</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{calendarData.totalWorkingDays}</div>
                  <p className="text-xs text-muted-foreground">For Academic Year {calendarData.academicYearString}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Holidays & Events</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{calendarData.holidays} Days</div>
                  <p className="text-xs text-muted-foreground">Integrated from calendar</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Buffer/Revision Days</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{calendarData.bufferDays} Days</div>
                  <p className="text-xs text-muted-foreground">Allocated for catch-up and exams</p>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Scope &amp; Sequence Planning</CardTitle>
                <CardDescription>
                  Break down the syllabus into units and map it to the academic calendar.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-6">
                    <span className="font-medium">Plan for:</span>
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Class" />
                        </SelectTrigger>
                        <SelectContent>
                            {Array.from({length: 12}, (_, i) => i+1).map(grade => (
                                <SelectItem key={grade} value={String(grade)}>Class {grade}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                     <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Subject" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="All">All Subjects</SelectItem>
                            {subjects.map(subject => (
                                <SelectItem key={subject.id} value={subject.name}>{subject.name}</SelectItem>
                            ))}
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
                        {loading.unitPlans ? (
                            <TableRow><TableCell colSpan={5} className="h-24 text-center">Loading...</TableCell></TableRow>
                        ) : filteredPlans.map((plan) => (
                            <TableRow key={plan.id}>
                                <TableCell className="font-medium">{plan.unit}</TableCell>
                                <TableCell>{plan.hours} hrs</TableCell>
                                <TableCell>{format(new Date(plan.startDate), 'MMM d')} - {format(new Date(plan.endDate), 'MMM d')}</TableCell>
                                <TableCell><Progress value={plan.progress} className="w-[60%]" /></TableCell>
                                <TableCell className="text-right">
                                    <AlertDialog>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => handleEditPlan(plan)}>View / Edit Plan</DropdownMenuItem>
                                                <AlertDialogTrigger asChild>
                                                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                                                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                    </DropdownMenuItem>
                                                </AlertDialogTrigger>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>This will permanently delete the unit plan "{plan.unit}".</AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeletePlan(plan.id)} className={cn("bg-destructive text-destructive-foreground hover:bg-destructive/90")}>
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </CardContent>
              <CardFooter>
                 <Button onClick={handleCreatePlan}>
                    Create Unit Plan
                </Button>
              </CardFooter>
            </Card>

            <UnitPlanDialog
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                plan={selectedPlan}
                defaultClass={parseInt(selectedClass)}
                defaultSubject={selectedSubject === 'All' || !subjects.length ? '' : selectedSubject}
            />
        </div>
    );
}


export default function CurriculumPage() {
  return (
    <div>
      <PageHeader
        title="Curriculum Management"
        description="Design, manage, and track curriculum across all subjects and grades."
      />
      <Tabs defaultValue="framework">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="framework">Curriculum Framework</TabsTrigger>
          <TabsTrigger value="syllabus">Subject &amp; Syllabus</TabsTrigger>
          <TabsTrigger value="sequence">Scope &amp; Sequence</TabsTrigger>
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
          <ScopeAndSequence />
        </TabsContent>
      </Tabs>
    </div>
  );
}

    