
"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Timetable, TimetableSlot } from "@/lib/placeholder-data";
import { Bot, Edit, Send, Save, Loader2, PlusCircle, Download } from "lucide-react";
import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { generateTimetable } from "@/ai/flows/generate-timetable-flow";
import { AddTimetableDialog } from "./add-timetable-dialog";
import type * as XLSX from 'xlsx';


const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

function MasterScheduler() {
    const { toast } = useToast();
    const { timetables, subjects, staff, updateTimetable, updateAllTimetables, loading, addTimetable } = useApp();
    const [selectedGrade, setSelectedGrade] = React.useState("1");
    const [isEditing, setIsEditing] = React.useState(false);
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [isSaving, setIsSaving] = React.useState(false);
    const [selectedAcademicSeason, setSelectedAcademicSeason] = React.useState("2024-25");
    const [selectedTerm, setSelectedTerm] = React.useState("1");
    const [selectedSection, setSelectedSection] = React.useState("A");
    
    const [localSchedule, setLocalSchedule] = React.useState<Timetable['schedule'] | null>(null);
    const [localTimeSlots, setLocalTimeSlots] = React.useState<string[]>([]);

    const uniqueGrades = React.useMemo(() => {
        return Array.from({ length: 12 }, (_, i) => String(i + 1));
    }, []);
    
    const currentTimetableId = `${selectedAcademicSeason}_${selectedTerm}_${selectedGrade}_${selectedSection}`;
    
    const currentTimetable = React.useMemo(() => {
        return timetables.find(t => t.id === currentTimetableId);
    }, [timetables, currentTimetableId]);

    React.useEffect(() => {
        if (currentTimetable) {
            setLocalSchedule(JSON.parse(JSON.stringify(currentTimetable.schedule)));
            setLocalTimeSlots(currentTimetable.timeSlots || []);
        } else {
            setLocalSchedule(null);
            setLocalTimeSlots([]);
        }
        setIsEditing(false);
    }, [currentTimetable]);

    const handleSaveChanges = async () => {
        if (!isEditing) {
            setIsEditing(true);
            return;
        }

        if (localSchedule && currentTimetableId && localTimeSlots.length > 0) {
            setIsSaving(true);
            try {
                await updateTimetable(currentTimetableId, { schedule: localSchedule, timeSlots: localTimeSlots });
                toast({ title: "Success", description: "Timetable changes have been saved." });
                setIsEditing(false);
            } catch (e) {
                toast({ variant: "destructive", title: "Error", description: "Failed to save timetable." });
            } finally {
                setIsSaving(false);
            }
        }
    };
    
    const handlePublish = () => {
        toast({ title: "Published!", description: "The timetable has been published to all stakeholders." });
    };

    const handleSlotChange = (day: string, time: string, field: 'subject' | 'teacher' | 'room', newValue: string) => {
        if (!localSchedule) return;
        
        const originalTime = localTimeSlots.find(t => t === time);
        if (!originalTime) return;

        const updatedSchedule = { ...localSchedule };
        const slot = updatedSchedule[day]?.[originalTime] as TimetableSlot | undefined;
        
        if (slot && !('activity' in slot)) {
            (slot[field] as any) = newValue;
        }
        setLocalSchedule(updatedSchedule);
    };
    
    const defaultTimeSlots = ["09:00-10:00", "10:00-11:00", "11:00-12:00", "12:00-13:00", "13:00-14:00", "14:00-15:00"];

    const handleTimeSlotChange = (index: number, newTime: string) => {
        const oldTime = localTimeSlots[index];
        const updatedTimeSlots = [...localTimeSlots];
        updatedTimeSlots[index] = newTime;
        setLocalTimeSlots(updatedTimeSlots);

        // Update schedule keys
        if (localSchedule) {
            const updatedSchedule = { ...localSchedule };
            days.forEach(day => {
                if (updatedSchedule[day] && updatedSchedule[day][oldTime]) {
                    updatedSchedule[day][newTime] = updatedSchedule[day][oldTime];
                    delete updatedSchedule[day][oldTime];
                }
            });
            setLocalSchedule(updatedSchedule);
        }
    };

    const formatScheduleForExport = (schedule: Timetable['schedule'], timeSlots: string[]) => {
        const dataForSheet = timeSlots.map(time => {
            const row: { [key: string]: string } = { "Time Slot": time };
            days.forEach(day => {
                const entry = schedule[day]?.[time];
                if (entry) {
                    if ('activity' in entry) {
                        row[day] = entry.activity;
                    } else {
                        const slot = entry as TimetableSlot;
                        row[day] = `${slot.subject}\n(${slot.teacher})\n${slot.room}`;
                    }
                } else {
                    row[day] = "";
                }
            });
            return row;
        });
        return dataForSheet;
    };

    const handleExport = async () => {
        if (!currentTimetable) {
            toast({ variant: "destructive", title: "Error", description: "No timetable to export." });
            return;
        }
        const XLSX = await import('xlsx');
        const data = formatScheduleForExport(currentTimetable.schedule, currentTimetable.timeSlots);
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Timetable");
        const filename = `Timetable-G${selectedGrade}-${selectedSection}-${selectedAcademicSeason}-T${selectedTerm}.xlsx`;
        XLSX.writeFile(wb, filename);
    };

    const handleExportAll = async () => {
        const timetablesToExport = timetables.filter(tt => {
            const [season, term] = tt.id.split('_');
            return season === selectedAcademicSeason && term === selectedTerm;
        });

        if (timetablesToExport.length === 0) {
            toast({ variant: "destructive", title: "Error", description: `No timetables found for ${selectedAcademicSeason} Term ${selectedTerm}.` });
            return;
        }

        const XLSX = await import('xlsx');
        const wb = XLSX.utils.book_new();
        timetablesToExport.forEach(tt => {
            const [season, term, grade, section] = tt.id.split('_');
            const sheetName = `G${grade}-${section}-${season}-T${term}`.substring(0, 31);
            const data = formatScheduleForExport(tt.schedule, tt.timeSlots);
            const ws = XLSX.utils.json_to_sheet(data);
            XLSX.utils.book_append_sheet(wb, ws, sheetName);
        });
        XLSX.writeFile(wb, `Timetables_${selectedAcademicSeason}_Term_${selectedTerm}.xlsx`);
    };


    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Master Timetable</CardTitle>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                         <AddTimetableDialog onSave={addTimetable} />
                        <Button onClick={handleSaveChanges} disabled={isSaving}>
                            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : isEditing ? <Save className="mr-2" /> : <Edit className="mr-2" />}
                            {isSaving ? "Saving..." : isEditing ? "Save Changes" : "Edit Timetable"}
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={handleExport}>Export Selected</DropdownMenuItem>
                                <DropdownMenuItem onClick={handleExportAll}>Export All</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button variant="secondary" onClick={handlePublish}><Send className="mr-2" /> Publish</Button>
                        <Select value={selectedAcademicSeason} onValueChange={setSelectedAcademicSeason} disabled={isEditing}>
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Season" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="2024-25">2024-25</SelectItem>
                                <SelectItem value="2025-26">2025-26</SelectItem>
                                <SelectItem value="2026-27">2026-27</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={selectedTerm} onValueChange={setSelectedTerm} disabled={isEditing}>
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Term" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">Term 1</SelectItem>
                                <SelectItem value="2">Term 2</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={selectedGrade} onValueChange={setSelectedGrade} disabled={isEditing}>
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Grade" />
                            </SelectTrigger>
                            <SelectContent>
                                {uniqueGrades.map(g =>
                                    <SelectItem key={g} value={g}>Grade {g}</SelectItem>
                                )}
                            </SelectContent>
                        </Select>
                        <Select value={selectedSection} onValueChange={setSelectedSection} disabled={isEditing}>
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Section" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="A">Section A</SelectItem>
                                <SelectItem value="B">Section B</SelectItem>
                                <SelectItem value="C">Section C</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {(loading.timetables || loading.subjects || loading.staff) ? (
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-48 w-full" />
                    </div>
                ) : !localSchedule || localTimeSlots.length === 0 ? (
                    <div className="flex items-center justify-center h-48 text-muted-foreground">
                        No timetable data found for the selected criteria. You can add one.
                    </div>
                ) : (
                    <div className="grid grid-cols-[auto,1fr] gap-x-4">
                        <div className="flex flex-col">
                            <div className="h-10"></div>
                            {(localTimeSlots || defaultTimeSlots).map((time, index) => (
                               <div key={index} className="h-24 flex items-center justify-end text-sm text-muted-foreground pr-2">
                                  {isEditing ? (
                                        <Input
                                            value={time}
                                            onChange={(e) => handleTimeSlotChange(index, e.target.value)}
                                            className="h-8 w-28 text-right"
                                        />
                                    ) : (
                                        time
                                    )}
                               </div>
                            ))}
                        </div>
                        <div className="overflow-x-auto">
                            <div className="grid grid-cols-5 gap-2 min-w-[700px]">
                                 {days.map(day => (
                                    <div key={day} className="text-center font-semibold py-2">{day}</div>
                                ))}

                                {(localTimeSlots || defaultTimeSlots).map(time => (
                                    <React.Fragment key={time}>
                                        {days.map(day => {
                                            const entry = localSchedule?.[day]?.[time];
                                            
                                            if (!entry || 'activity' in entry) {
                                                const activity = (entry && 'activity' in entry) ? entry.activity : "Free Period";
                                                return (
                                                    <div key={`${day}-${time}`} className="h-24 flex items-center justify-center bg-muted/30 border rounded-lg">
                                                        <p className="font-semibold text-muted-foreground">{activity}</p>
                                                    </div>
                                                )
                                            }

                                            const slot = entry as TimetableSlot;

                                            return (
                                                <div key={`${day}-${time}`} className="h-24 p-1">
                                                    {isEditing ? (
                                                        <div className="border bg-background rounded-lg h-full p-2 flex flex-col justify-center space-y-1">
                                                            <Select 
                                                                value={slot.subject} 
                                                                onValueChange={(newSubject) => handleSlotChange(day, time, 'subject', newSubject)}
                                                            >
                                                                <SelectTrigger className="font-bold text-sm bg-transparent border-0 focus:ring-0 focus:ring-offset-0 h-auto p-0">
                                                                    <SelectValue />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    {subjects.map(s => (
                                                                        <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
                                                                    ))}
                                                                </SelectContent>
                                                            </Select>
                                                            <Select 
                                                                value={slot.teacher} 
                                                                onValueChange={(newTeacher) => handleSlotChange(day, time, 'teacher', newTeacher)}
                                                            >
                                                                <SelectTrigger className="text-xs text-muted-foreground bg-transparent border-0 focus:ring-0 focus:ring-offset-0 h-auto p-0">
                                                                    <SelectValue />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    {staff.map(s => (
                                                                        <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
                                                                    ))}
                                                                </SelectContent>
                                                            </Select>
                                                             <Input 
                                                                className="text-xs text-muted-foreground bg-transparent border-0 focus:ring-0 focus:ring-offset-0 h-auto p-0"
                                                                value={slot.room}
                                                                onChange={(e) => handleSlotChange(day, time, 'room', e.target.value)}
                                                            />
                                                        </div>
                                                    ) : (
                                                         <div className="border bg-background rounded-lg h-full p-2 flex flex-col justify-center">
                                                            <p className="font-bold text-sm text-foreground">{slot.subject}</p>
                                                            <p className="text-xs text-muted-foreground">{slot.teacher}</p>
                                                            <p className="text-xs text-muted-foreground/80 mt-1">{slot.room}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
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
