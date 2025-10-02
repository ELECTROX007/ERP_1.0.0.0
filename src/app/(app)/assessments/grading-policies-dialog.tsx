
"use client";

import { useApp } from "@/context/app-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

export function GradingPoliciesDialog() {
  const { gradingScales, weightageConfig, loading } = useApp();
  const [formative, setFormative] = useState(weightageConfig?.formative || 30);
  const [summative, setSummative] = useState(weightageConfig?.summative || 70);

  const handleWeightageChange = (value: number[]) => {
    setFormative(value[0]);
    setSummative(100 - value[0]);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">Configure Grading Policies</Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Grading & Weightage Policies</DialogTitle>
          <DialogDescription>
            Configure how student performance is evaluated and weighted in reports.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Tabs defaultValue="scales">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="scales">Grading Scales</TabsTrigger>
              <TabsTrigger value="weightage">Weightage Configuration</TabsTrigger>
              <TabsTrigger value="co-scholastic">Co-Scholastic</TabsTrigger>
            </TabsList>
            <TabsContent value="scales" className="mt-4">
                {loading.grading ? <Skeleton className="h-64 w-full" /> : (
                    <Card>
                        <CardHeader className="flex flex-row justify-between items-center">
                            <CardTitle>{gradingScales[0]?.name || 'Grading Scale'}</CardTitle>
                            <Button variant="outline">Create New Scale</Button>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Grade</TableHead>
                                        <TableHead>Marks Range</TableHead>
                                        <TableHead>Grade Points</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {gradingScales[0]?.scale.map((item) => (
                                        <TableRow key={item.grade}>
                                            <TableCell className="font-medium">{item.grade}</TableCell>
                                            <TableCell>{item.marksRange}</TableCell>
                                            <TableCell>{item.gradePoints.toFixed(1)}</TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon">
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
            </TabsContent>
            <TabsContent value="weightage" className="mt-4">
               {loading.grading ? <Skeleton className="h-64 w-full" /> : (
                <Card>
                    <CardHeader>
                        <CardTitle>Assessment Weightage</CardTitle>
                        <CardDescription>
                            Define the contribution of Formative and Summative assessments to the final grade.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8 pt-6">
                        <div className="space-y-4">
                            <div className="flex justify-between font-medium">
                                <span>Formative Assessments</span>
                                <span>{formative}%</span>
                            </div>
                            <div className="flex justify-between font-medium">
                                <span>Summative Assessments</span>
                                <span>{summative}%</span>
                            </div>
                        </div>
                        <Slider
                            defaultValue={[formative]}
                            max={100}
                            step={5}
                            onValueChange={handleWeightageChange}
                        />
                         <div className="flex justify-end">
                            <Button>Save Weightage</Button>
                        </div>
                    </CardContent>
                </Card>
               )}
            </TabsContent>
             <TabsContent value="co-scholastic" className="mt-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Co-Scholastic Parameters</CardTitle>
                        <CardDescription>
                        Manage grading parameters for non-academic areas like discipline, art, and music.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <div className="text-center py-12 border-2 border-dashed rounded-lg">
                            <p className="text-muted-foreground">Co-scholastic parameter management will be implemented here.</p>
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
