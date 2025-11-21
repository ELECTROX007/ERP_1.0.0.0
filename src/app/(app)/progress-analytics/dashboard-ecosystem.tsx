
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, ArrowUp, BookOpenCheck, Briefcase, Users, CheckCircle } from "lucide-react";
import { Progress } from '@/components/ui/progress';

const kpiData = {
    executive: [
        { title: "Institutional Performance Index", value: "91.5", change: "+4.5 from last year", changeType: "increase" },
        { title: "Academic Growth (YoY)", value: "+12%", change: "Across all grades", changeType: "increase" },
        { title: "Curriculum Coverage", value: "98%", change: "For current term", changeType: "none" },
        { title: "Teacher Workload", value: "95%", change: "Avg. utilization", changeType: "none" },
    ],
    academic: [
        { title: "Learning Outcome Achievement", value: "89%", change: "+5% from last term", changeType: "increase" },
        { title: "Assessment Effectiveness", value: "A+", change: "AI-calibrated score", changeType: "none" },
        { title: "At-Risk Students", value: "23", change: "Early warning system", changeType: "none", icon: <AlertCircle className="h-4 w-4 text-destructive" /> },
    ],
    teacher: [
        { title: "Student Growth Percentile", value: "78th", change: "Class 10A Average", changeType: "increase" },
        { title: "Curriculum Delivery", value: "92%", change: "Pacing vs. plan", changeType: "none" },
        { title: "Assessment Quality", value: "B+", change: "Correlation to outcomes", changeType: "none" },
    ],
}

const ipiTrendData = [
  { year: '2021', value: 75 },
  { year: '2022', value: 81 },
  { year: '2023', value: 87 },
  { year: '2024', value: 92 },
];


export function DashboardEcosystem() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Dashboard Ecosystem</CardTitle>
                <CardDescription>
                Role-based analytics dashboards for different stakeholders.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="executive">
                    <TabsList>
                        <TabsTrigger value="executive">Executive Leadership</TabsTrigger>
                        <TabsTrigger value="academic">Academic Administration</TabsTrigger>
                        <TabsTrigger value="teacher">Teacher Performance</TabsTrigger>
                    </TabsList>
                    <TabsContent value="executive" className="mt-4">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {kpiData.executive.map((item) => (
                                <Card key={item.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{item.value}</div>
                                    <p className="text-xs text-muted-foreground">{item.change}</p>
                                </CardContent>
                                </Card>
                            ))}
                        </div>
                        <Card className="mt-6">
                            <CardHeader>
                                <CardTitle>Institutional Performance Index (IPI) Trend</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={ipiTrendData}>
                                        <XAxis dataKey="year" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis domain={[70, 100]} stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} />
                                        <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="academic" className="mt-4">
                         <div className="grid gap-6 md:grid-cols-3">
                            {kpiData.academic.map((item) => (
                                <Card key={item.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                                    {item.icon}
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{item.value}</div>
                                    <p className="text-xs text-muted-foreground">{item.change}</p>
                                </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="teacher" className="mt-4">
                        <div className="grid gap-6 md:grid-cols-3">
                            {kpiData.teacher.map((item) => (
                                <Card key={item.title}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{item.value}</div>
                                    <p className="text-xs text-muted-foreground">{item.change}</p>
                                </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}
