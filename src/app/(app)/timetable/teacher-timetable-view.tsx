
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Timetable, TimetableSlot } from "@/lib/placeholder-data";
import { Download } from "lucide-react";
import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/context/app-context";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export function TeacherTimetableView() {
    const { toast } = useToast();
    const { timetables, staff, loading } = useApp();
    const [selectedAcademicSeason, setSelectedAcademicSeason] = React.useState("2024-25");
    const [selectedTerm, setSelectedTerm] = React.useState("1");
    const [selectedTeacherId, setSelectedTeacherId] = React.useState<string | null>(null);

    const timeSlots = React.useMemo(() => {
        const allTimeSlots = new Set<string>();
        timetables.forEach(tt => tt.timeSlots.forEach(ts => allTimeSlots.add(ts)));
        return Array.from(allTimeSlots).sort((a, b) => a.localeCompare(b));
    }, [timetables]);

    const teacherSchedule = React.useMemo(() => {
        if (!selectedTeacherId) return null;

        const selectedTeacher = staff.find(s => s.id === selectedTeacherId);
        if (!selectedTeacher) return null;

        const schedule: { [day: string]: { [time: string]: TimetableSlot & { grade: string, section: string } } } = {};
        days.forEach(day => schedule[day] = {});
        
        const filteredTimetables = timetables.filter(tt => tt.id.startsWith(`${selectedAcademicSeason}_${selectedTerm}_`));

        filteredTimetables.forEach(tt => {
            const [, , grade, section] = tt.id.split('_');
            Object.entries(tt.schedule).forEach(([day, daySchedule]) => {
                Object.entries(daySchedule).forEach(([time, slot]) => {
                    if ('teacher' in slot && slot.teacher === selectedTeacher.name) {
                        if (!schedule[day]) schedule[day] = {};
                        schedule[day][time] = { ...slot, grade, section };
                    }
                });
            });
        });
        
        return schedule;
    }, [timetables, selectedTeacherId, selectedAcademicSeason, selectedTerm, staff]);

    const handleExport = async () => {
        if (!teacherSchedule || !selectedTeacherId) {
            toast({ variant: "destructive", title: "Error", description: "No schedule to export." });
            return;
        }

        const selectedTeacher = staff.find(s => s.id === selectedTeacherId);
        if (!selectedTeacher) return;

        const dataForSheet = timeSlots.map(time => {
            const row: { [key: string]: string } = { "Time Slot": time };
            days.forEach(day => {
                const entry = teacherSchedule[day]?.[time];
                row[day] = entry ? `${entry.subject}\n(G${entry.grade}-${entry.section})\n${entry.room}` : "";
            });
            return row;
        });

        const XLSX = await import('xlsx');
        const ws = XLSX.utils.json_to_sheet(dataForSheet);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "TeacherTimetable");
        const filename = `Timetable-${selectedTeacher.name}-${selectedAcademicSeason}-T${selectedTerm}.xlsx`;
        XLSX.writeFile(wb, filename);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Teacher's Timetable</CardTitle>
                        <CardDescription>View and export the timetable for a specific teacher.</CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" onClick={handleExport} disabled={!selectedTeacherId}><Download className="mr-2 h-4 w-4" /> Export</Button>
                        <Select value={selectedAcademicSeason} onValueChange={setSelectedAcademicSeason}>
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Season" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="2024-25">2024-25</SelectItem>
                                <SelectItem value="2025-26">2025-26</SelectItem>
                                <SelectItem value="2026-27">2026-27</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                             <SelectTrigger className="w-[120px]">
                                <SelectValue placeholder="Term" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">Term 1</SelectItem>
                                <SelectItem value="2">Term 2</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={selectedTeacherId || ""} onValueChange={setSelectedTeacherId}>
                             <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select Teacher" />
                            </SelectTrigger>
                            <SelectContent>
                                {staff.map(s =>
                                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                                )}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {(loading.timetables || loading.staff) ? (
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-48 w-full" />
                    </div>
                ) : !selectedTeacherId ? (
                    <div className="flex items-center justify-center h-48 text-muted-foreground">
                        Please select a teacher to view their timetable.
                    </div>
                ) : teacherSchedule ? (
                    <div className="overflow-x-auto">
                        <div className="grid grid-cols-[auto,1fr] gap-x-4">
                            <div className="flex flex-col">
                                <div className="h-10"></div>
                                {timeSlots.map((time) => (
                                   <div key={time} className="h-24 flex items-center justify-end text-sm text-muted-foreground pr-2">
                                       {time}
                                   </div>
                                ))}
                            </div>
                             <div className="grid grid-cols-5 gap-2 min-w-[700px]">
                                 {days.map(day => (
                                    <div key={day} className="text-center font-semibold py-2">{day}</div>
                                ))}
                                {timeSlots.map(time => (
                                    <React.Fragment key={time}>
                                        {days.map(day => {
                                            const entry = teacherSchedule[day]?.[time];
                                            if (entry) {
                                                return (
                                                    <div key={`${day}-${time}`} className="h-24 p-1">
                                                        <div className="border bg-background rounded-lg h-full p-2 flex flex-col justify-center">
                                                            <p className="font-bold text-sm text-foreground">{entry.subject}</p>
                                                            <p className="text-xs text-muted-foreground">G{entry.grade}-{entry.section}</p>
                                                            <p className="text-xs text-muted-foreground/80 mt-1">{entry.room}</p>
                                                        </div>
                                                    </div>
                                                );
                                            }
                                            // Render a free period slot
                                            return (
                                                <div key={`${day}-${time}`} className="h-24 flex items-center justify-center">
                                                    <p className="text-sm text-muted-foreground">-</p>
                                                </div>
                                            );
                                        })}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-48 text-muted-foreground">
                        No schedule found for the selected teacher and term.
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
