
"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { timetableData } from "@/lib/placeholder-data";
import { Bot, Calendar, Edit, Send } from "lucide-react";
import * as React from "react";

const timeSlots = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
];
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

function MasterScheduler() {
    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Master Timetable</CardTitle>
                        <CardDescription>Academic Session: 2024-25 | Term: 1</CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Select defaultValue="2024-25">
                            <SelectTrigger className="w-[160px]">
                                <SelectValue placeholder="Session" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="2024-25">2024-25 Session</SelectItem>
                                <SelectItem value="2025-26">2025-26 Session</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select defaultValue="1">
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Term" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">Term 1</SelectItem>
                                <SelectItem value="2">Term 2</SelectItem>
                            </SelectContent>
                        </Select>
                         <Select defaultValue="10">
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Grade" />
                            </SelectTrigger>
                            <SelectContent>
                                {Array.from({length: 12}, (_, i) => i + 1).map(g => 
                                    <SelectItem key={g} value={String(g)}>Grade {g}</SelectItem>
                                )}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-[auto,1fr] gap-x-4">
                    {/* Time slots column */}
                    <div className="flex flex-col">
                        <div className="h-10"></div> {/* Spacer for header */}
                        {timeSlots.map(time => (
                           <div key={time} className="h-24 flex items-center justify-end text-sm text-muted-foreground pr-2">{time}</div>
                        ))}
                    </div>

                    {/* Timetable grid */}
                    <div className="overflow-x-auto">
                        <div className="grid grid-cols-5 gap-2 min-w-[700px]">
                             {days.map(day => (
                                <div key={day} className="text-center font-semibold py-2">{day}</div>
                            ))}

                            {timeSlots.map(time => (
                                <React.Fragment key={time}>
                                    {days.map(day => {
                                        const entry = timetableData[day as keyof typeof timetableData]?.find(e => e.time === time);
                                        if (time === '12:00 - 13:00') {
                                            return (
                                                <div key={`${day}-${time}`} className="h-24 flex items-center justify-center bg-muted/50 rounded-lg">
                                                    <p className="font-semibold text-muted-foreground">Lunch Break</p>
                                                </div>
                                            )
                                        }
                                        return (
                                            <div key={`${day}-${time}`} className="h-24 p-1">
                                                {entry ? (
                                                    <div className="bg-slate-900 text-white rounded-lg h-full p-2 flex flex-col justify-center">
                                                        <p className="font-bold text-sm">{entry.subject}</p>
                                                        <p className="text-xs text-slate-300">{entry.teacher}</p>
                                                        <p className="text-xs text-slate-400 mt-1">{entry.room}</p>
                                                    </div>
                                                ) : (
                                                    <div className="bg-muted/30 h-full rounded-lg" />
                                                )}
                                            </div>
                                        )
                                    })}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}


export default function TimetablePage() {
  return (
    <div>
      <PageHeader 
          title="Timetable Management"
          description="A centralized system to create, manage, and view school timetables."
      >
        <div className="flex items-center gap-2">
            <Button variant="outline"><Bot /> Auto-Generate Timetable</Button>
            <Button><Edit /> Edit Timetable</Button>
            <Button variant="secondary"><Send /> Publish Timetable</Button>
        </div>
      </PageHeader>

      <Tabs defaultValue="master-scheduler">
        <TabsList>
          <TabsTrigger value="master-scheduler">Master Scheduler</TabsTrigger>
          <TabsTrigger value="resource-management">Resource Management</TabsTrigger>
          <TabsTrigger value="teacher-workload">Teacher Workload</TabsTrigger>
          <TabsTrigger value="views-exports">Views & Exports</TabsTrigger>
        </TabsList>
        <TabsContent value="master-scheduler" className="mt-6">
          <MasterScheduler />
        </TabsContent>
        <TabsContent value="resource-management" className="mt-6">
          <Card>
             <CardHeader>
                <CardTitle>Resource Management</CardTitle>
                <CardDescription>Manage classrooms, labs, and other school resources.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Resource management functionality will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="teacher-workload" className="mt-6">
          <Card>
            <CardHeader>
                <CardTitle>Teacher Workload</CardTitle>
                <CardDescription>Monitor and balance teaching loads across all staff.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Teacher workload management functionality will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="views-exports" className="mt-6">
          <Card>
            <CardHeader>
                <CardTitle>Views & Exports</CardTitle>
                <CardDescription>Generate and export timetables for different stakeholders.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Timetable views and export options will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
