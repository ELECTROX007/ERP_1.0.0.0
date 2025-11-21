
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, Bot, SlidersHorizontal } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const cohortData = [
  { section: "9A", averageScore: 82, attendance: 95 },
  { section: "9B", averageScore: 75, attendance: 92 },
  { section: "9C", averageScore: 79, attendance: 94 },
];

const learningGaps = [
  { topic: 'Algebraic Identities', avgScore: 55, mastery: 'Low', affectedStudents: '70%' },
  { topic: 'Linear Equations', avgScore: 68, mastery: 'Medium', affectedStudents: '45%' },
  { topic: 'Euclidian Geometry', avgScore: 85, mastery: 'High', affectedStudents: '15%' },
];

export function CohortAnalytics() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Cohort Definition</CardTitle>
          <CardDescription>
            Select a group of students to analyze their collective performance and identify trends.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4">
            <Select defaultValue="9">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="9">Grade 9</SelectItem>
                <SelectItem value="10">Grade 10</SelectItem>
                <SelectItem value="11">Grade 11</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-students">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Demographic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-students">All Students</SelectItem>
                <SelectItem value="female">Female Students</SelectItem>
                <SelectItem value="male">Male Students</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="term-1">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="term-1">Term 1</SelectItem>
                <SelectItem value="term-2">Term 2</SelectItem>
                <SelectItem value="full-year">Full Academic Year</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <SlidersHorizontal className="mr-2" />
              Advanced Filters
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="performance">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
            <TabsTrigger value="learning-gaps">Learning Gap AI</TabsTrigger>
        </TabsList>
        <TabsContent value="performance">
            <Card>
                <CardHeader>
                    <CardTitle>Grade 9 Performance Comparison</CardTitle>
                    <CardDescription>Average scores and attendance across all sections for the selected timeframe.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Section</TableHead>
                                <TableHead>Average Score (%)</TableHead>
                                <TableHead>Attendance (%)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cohortData.map((data) => (
                                <TableRow key={data.section}>
                                    <TableCell className="font-medium">{data.section}</TableCell>
                                    <TableCell>{data.averageScore}</TableCell>
                                    <TableCell>{data.attendance}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="learning-gaps">
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Learning Gap Analysis for Class 9B</CardTitle>
                    <CardDescription>The system has identified the following topics where students are struggling most.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Topic / Learning Outcome</TableHead>
                                <TableHead>Average Score</TableHead>
                                <TableHead>Mastery Level</TableHead>
                                <TableHead>Students Affected</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {learningGaps.map((gap) => (
                                <TableRow key={gap.topic}>
                                    <TableCell className="font-medium">{gap.topic}</TableCell>
                                    <TableCell>{gap.avgScore}%</TableCell>
                                    <TableCell>{gap.mastery}</TableCell>
                                    <TableCell>{gap.affectedStudents}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <Alert className="mt-6">
                        <Bot className="h-4 w-4" />
                        <AlertTitle>Actionable Insight</AlertTitle>
                        <AlertDescription>
                            70% of students in Class 9B scored below average on 'Algebraic Identities'. Consider scheduling remedial sessions for this topic.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
