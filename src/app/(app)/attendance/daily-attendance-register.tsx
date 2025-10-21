
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { CalendarIcon, CheckCheck, Loader2, Search, Download } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Student, StudentAttendance } from "@/lib/placeholder-data";
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';

type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Excused';

export function DailyAttendanceRegister() {
    const { students, attendance, updateAttendance, loading } = useApp();
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedGrade, setSelectedGrade] = useState('10');
    const [selectedSection, setSelectedSection] = useState('A');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<AttendanceStatus | 'All' | 'Not Marked'>('All');
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);
    
    const formattedDate = format(selectedDate, 'yyyy-MM-dd');

    const [attendanceData, setAttendanceData] = useState<Record<string, AttendanceStatus>>({});

    const studentsForClass = useMemo(() => {
        return students.filter(s => String(s.grade) === selectedGrade && s.section === selectedSection);
    }, [students, selectedGrade, selectedSection]);


    useEffect(() => {
        const attendanceRecordForDate = attendance.find(a => a.date === formattedDate && a.grade === parseInt(selectedGrade) && a.section === selectedSection);
        
        const initialStatus: Record<string, AttendanceStatus> = {};
        studentsForClass.forEach(student => {
            if (attendanceRecordForDate && attendanceRecordForDate.records[student.id]) {
                initialStatus[student.id] = attendanceRecordForDate.records[student.id];
            } else {
                // 'Not Marked' is an internal state, handled by lack of key
            }
        });
        setAttendanceData(initialStatus);

    }, [selectedDate, selectedGrade, selectedSection, attendance, studentsForClass, formattedDate]);


    const filteredStudents = useMemo(() => {
        return studentsForClass
            .filter(s => {
                const searchLower = searchQuery.toLowerCase();
                return `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchLower) || String(s.id).toLowerCase().includes(searchLower);
            })
            .filter(s => {
                if (filterStatus === 'All') return true;
                const status = attendanceData[s.id];
                if (filterStatus === 'Not Marked') return !status;
                return status === filterStatus;
            });
    }, [studentsForClass, searchQuery, filterStatus, attendanceData]);
    
    const counts = useMemo(() => {
        const present = Object.values(attendanceData).filter(s => s === 'Present').length;
        const absent = Object.values(attendanceData).filter(s => s === 'Absent').length;
        const late = Object.values(attendanceData).filter(s => s === 'Late').length;
        const excused = Object.values(attendanceData).filter(s => s === 'Excused').length;
        const notMarked = studentsForClass.length - (present + absent + late + excused);
        return { all: studentsForClass.length, present, absent, late, excused, notMarked };
    }, [attendanceData, studentsForClass.length]);


    const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
        setAttendanceData(prev => ({ ...prev, [studentId]: status }));
    };
    
    const handleMarkAllPresent = () => {
        const allPresent: Record<string, AttendanceStatus> = {};
        studentsForClass.forEach(s => {
            allPresent[s.id] = 'Present';
        });
        setAttendanceData(allPresent);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateAttendance(formattedDate, parseInt(selectedGrade), selectedSection, attendanceData);
            toast({
                title: "Attendance Saved",
                description: `Attendance for Grade ${selectedGrade}${selectedSection} on ${formattedDate} has been saved.`,
            });
        } catch (error) {
             toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to save attendance.",
            });
        } finally {
            setIsSaving(false);
        }
    };
    
    const handleExport = () => {
        const dataToExport = filteredStudents.map((student, index) => ({
            'Roll No.': index + 1,
            'Admission No.': student.id,
            'Student Name': `${student.firstName} ${student.lastName}`,
            'Status': attendanceData[student.id] || 'Not Marked'
        }));

        const ws = XLSX.utils.json_to_sheet(dataToExport);
        
        // Add header information
        XLSX.utils.sheet_add_aoa(ws, [
            [`Attendance Report for Class: ${selectedGrade} ${selectedSection}`, `Date: ${formattedDate}`],
            [], // Empty row for spacing
        ], { origin: "A1" });

        // Adjust starting point of the main table data
        XLSX.utils.sheet_add_json(ws, dataToExport, { origin: "A4", skipHeader: false });

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Attendance");
        XLSX.writeFile(wb, `Attendance_Grade_${selectedGrade}-${selectedSection}_${formattedDate}.xlsx`);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <CardTitle>Today's Register</CardTitle>
                    <div className="flex flex-wrap items-center gap-2">
                        <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                            <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                            <SelectContent>{Array.from({length: 12}, (_, i) => String(i+1)).map(g => (<SelectItem key={g} value={g}>Class {g}</SelectItem>))}</SelectContent>
                        </Select>
                        <Select value={selectedSection} onValueChange={setSelectedSection}>
                            <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
                            <SelectContent><SelectItem value="A">Section A</SelectItem><SelectItem value="B">Section B</SelectItem><SelectItem value="C">Section C</SelectItem></SelectContent>
                        </Select>
                         <Popover>
                            <PopoverTrigger asChild>
                                <Button variant={"outline"} className={cn("w-[240px] justify-start text-left font-normal", !selectedDate && "text-muted-foreground")}>
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={selectedDate} onSelect={(d) => d && setSelectedDate(d)} initialFocus /></PopoverContent>
                        </Popover>
                         <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export</Button>
                    </div>
                </div>
                 <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                    <ToggleGroup type="single" variant="outline" value={filterStatus} onValueChange={(val: AttendanceStatus | 'All' | 'Not Marked') => val && setFilterStatus(val)}>
                        <ToggleGroupItem value="All">All ({counts.all})</ToggleGroupItem>
                        <ToggleGroupItem value="Present">Present ({counts.present})</ToggleGroupItem>
                        <ToggleGroupItem value="Absent">Absent ({counts.absent})</ToggleGroupItem>
                        <ToggleGroupItem value="Late">Late ({counts.late})</ToggleGroupItem>
                        <ToggleGroupItem value="Excused">Excused ({counts.excused})</ToggleGroupItem>
                        <ToggleGroupItem value="Not Marked">Not Marked ({counts.notMarked})</ToggleGroupItem>
                    </ToggleGroup>
                    <div className="flex items-center gap-2">
                         <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by name..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10"/>
                         </div>
                        <Button onClick={handleMarkAllPresent}><CheckCheck className="mr-2 h-4 w-4" /> Mark All Present</Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Roll No.</TableHead>
                                <TableHead>Admission No.</TableHead>
                                <TableHead>Student Name</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading.students ? (
                                <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="animate-spin text-muted-foreground" /></TableCell></TableRow>
                            ) : filteredStudents.map((student, index) => (
                                <TableRow key={student.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{student.id}</TableCell>
                                    <TableCell className="font-medium">{student.firstName} {student.lastName}</TableCell>
                                    <TableCell className="text-right">
                                        <ToggleGroup type="single" size="sm" value={attendanceData[student.id]} onValueChange={(value) => handleStatusChange(student.id, value as AttendanceStatus)}>
                                            <ToggleGroupItem value="Present" className="text-green-600 data-[state=on]:bg-green-100 data-[state=on]:text-green-700 border-green-200">Present</ToggleGroupItem>
                                            <ToggleGroupItem value="Absent" className="text-red-600 data-[state=on]:bg-red-100 data-[state=on]:text-red-700 border-red-200">Absent</ToggleGroupItem>
                                            <ToggleGroupItem value="Late" className="text-yellow-600 data-[state=on]:bg-yellow-100 data-[state=on]:text-yellow-700 border-yellow-200">Late</ToggleGroupItem>
                                            <ToggleGroupItem value="Excused" className="text-blue-600 data-[state=on]:bg-blue-100 data-[state=on]:text-blue-700 border-blue-200">Excused</ToggleGroupItem>
                                        </ToggleGroup>
                                    </TableCell>
                                </TableRow>
                            ))}
                             {!loading.students && filteredStudents.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                        No students found for the selected filters.
                                    </TableCell>
                                </TableRow>
                             )}
                        </TableBody>
                    </Table>
                </div>
                 <div className="flex justify-end pt-4">
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                        Save Attendance
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
    