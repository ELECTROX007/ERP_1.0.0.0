
"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { timetableData } from "@/lib/placeholder-data";
import { Bot, Calendar, Edit, Send, Save, Loader2 } from "lucide-react";
import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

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
    const { toast } = useToast();
    const [isEditing, setIsEditing] = React.useState(false);
    const [isGenerating, setIsGenerating] = React.useState(false);

    const handleEditToggle = () => {
        if (isEditing) {
            toast({ title: "Success", description: "Timetable changes have been saved." });
        }
        setIsEditing(!isEditing);
    };

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            toast({ title: "Success", description: "New timetable has been generated and applied." });
        }, 2000);
    };

    const handlePublish = () => {
        toast({ title: "Published!", description: "The timetable has been published to all stakeholders." });
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Master Timetable</CardTitle>
                        <CardDescription>Academic Session: 2024-25 | Term: 1</CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" onClick={handleGenerate} disabled={isGenerating}>
                            {isGenerating ? <Loader2 className="animate-spin" /> : <Bot />}
                            {isGenerating ? "Generating..." : "Auto-Generate"}
                        </Button>
                        <Button onClick={handleEditToggle}>
                            {isEditing ? <Save /> : <Edit />}
                            {isEditing ? "Save Changes" : "Edit Timetable"}
                        </Button>
                        <Button variant="secondary" onClick={handlePublish}><Send /> Publish</Button>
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
                                                    <div className={cn(
                                                        "bg-slate-900 text-white rounded-lg h-full p-2 flex flex-col justify-center transition-all",
                                                        isEditing && "ring-2 ring-primary ring-offset-2 ring-offset-background cursor-grab"
                                                    )}>
                                                        <p className="font-bold text-sm">{entry.subject}</p>
                                                        <p className="text-xs text-slate-300">{entry.teacher}</p>
                                                        <p className="text-xs text-slate-400 mt-1">{entry.room}</p>
                                                    </div>
                                                ) : (
                                                    <div className={cn(
                                                        "bg-muted/30 h-full rounded-lg",
                                                         isEditing && "border-2 border-dashed border-muted-foreground/50"
                                                    )} />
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
      />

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
