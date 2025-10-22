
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
import { Staff, StaffAttendance } from "@/lib/placeholder-data";
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';

type AttendanceStatus = 'Present' | 'Absent' | 'On Leave' | 'Half Day';

export function DailyStaffAttendance() {
    const { staff, staffAttendance, updateStaffAttendance, loading } = useApp();
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedDepartment, setSelectedDepartment] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<AttendanceStatus | 'All' | 'Not Marked'>('All');
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);
    
    const formattedDate = format(selectedDate, 'yyyy-MM-dd');

    const [attendanceData, setAttendanceData] = useState<Record<string, AttendanceStatus>>({});

    const departments = useMemo(() => ['All', ...Array.from(new Set(staff.map(s => s.department)))], [staff]);

    const staffForDepartment = useMemo(() => {
        if (selectedDepartment === 'All') return staff;
        return staff.filter(s => s.department === selectedDepartment);
    }, [staff, selectedDepartment]);


    useEffect(() => {
        const attendanceRecordForDate = staffAttendance.find(a => a.date === formattedDate && a.department === selectedDepartment);
        
        const initialStatus: Record<string, AttendanceStatus> = {};
        staffForDepartment.forEach(member => {
            if (attendanceRecordForDate && attendanceRecordForDate.records[member.id]) {
                initialStatus[member.id] = attendanceRecordForDate.records[member.id];
            }
        });
        setAttendanceData(initialStatus);

    }, [selectedDate, selectedDepartment, staffAttendance, staffForDepartment, formattedDate]);


    const filteredStaff = useMemo(() => {
        return staffForDepartment
            .filter(s => {
                const searchLower = searchQuery.toLowerCase();
                return s.name.toLowerCase().includes(searchLower) || s.id.toLowerCase().includes(searchLower);
            })
            .filter(s => {
                if (filterStatus === 'All') return true;
                const status = attendanceData[s.id];
                if (filterStatus === 'Not Marked') return !status;
                return status === filterStatus;
            });
    }, [staffForDepartment, searchQuery, filterStatus, attendanceData]);
    
    const counts = useMemo(() => {
        const present = Object.values(attendanceData).filter(s => s === 'Present').length;
        const absent = Object.values(attendanceData).filter(s => s === 'Absent').length;
        const onLeave = Object.values(attendanceData).filter(s => s === 'On Leave').length;
        const halfDay = Object.values(attendanceData).filter(s => s === 'Half Day').length;
        const notMarked = staffForDepartment.length - (present + absent + onLeave + halfDay);
        return { all: staffForDepartment.length, present, absent, onLeave, halfDay, notMarked };
    }, [attendanceData, staffForDepartment.length]);


    const handleStatusChange = (staffId: string, status: AttendanceStatus) => {
        setAttendanceData(prev => ({ ...prev, [staffId]: status }));
    };
    
    const handleMarkAllPresent = () => {
        const allPresent: Record<string, AttendanceStatus> = {};
        staffForDepartment.forEach(s => {
            allPresent[s.id] = 'Present';
        });
        setAttendanceData(allPresent);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateStaffAttendance(formattedDate, selectedDepartment, attendanceData);
            toast({
                title: "Attendance Saved",
                description: `Staff attendance for ${formattedDate} has been saved.`,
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
        const dataToExport = filteredStaff.map((member) => ({
            'Staff ID': member.id,
            'Staff Name': member.name,
            'Role': member.role,
            'Status': attendanceData[member.id] || 'Not Marked'
        }));

        const ws = XLSX.utils.json_to_sheet(dataToExport);
        
        XLSX.utils.sheet_add_aoa(ws, [
            [`Staff Attendance Report for Department: ${selectedDepartment}`, `Date: ${formattedDate}`],
            [],
        ], { origin: "A1" });

        XLSX.utils.sheet_add_json(ws, dataToExport, { origin: "A4", skipHeader: false });

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "StaffAttendance");
        XLSX.writeFile(wb, `Staff_Attendance_${selectedDepartment}_${formattedDate}.xlsx`);
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <CardTitle>Staff Attendance Register</CardTitle>
                    <div className="flex flex-wrap items-center gap-2">
                        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                            <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                            <SelectContent>{departments.map(d => (<SelectItem key={d} value={d}>{d}</SelectItem>))}</SelectContent>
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
                        <ToggleGroupItem value="On Leave">On Leave ({counts.onLeave})</ToggleGroupItem>
                        <ToggleGroupItem value="Half Day">Half Day ({counts.halfDay})</ToggleGroupItem>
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
                                <TableHead className="w-[150px]">Staff ID</TableHead>
                                <TableHead>Staff Name</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading.staff ? (
                                <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="animate-spin text-muted-foreground" /></TableCell></TableRow>
                            ) : filteredStaff.map((member) => (
                                <TableRow key={member.id}>
                                    <TableCell>{member.id}</TableCell>
                                    <TableCell className="font-medium">{member.name}</TableCell>
                                    <TableCell>{member.role}</TableCell>
                                    <TableCell className="text-right">
                                        <ToggleGroup type="single" size="sm" value={attendanceData[member.id]} onValueChange={(value) => handleStatusChange(member.id, value as AttendanceStatus)}>
                                            <ToggleGroupItem value="Present" className="text-green-600 data-[state=on]:bg-green-100 data-[state=on]:text-green-700 border-green-200">Present</ToggleGroupItem>
                                            <ToggleGroupItem value="Absent" className="text-red-600 data-[state=on]:bg-red-100 data-[state=on]:text-red-700 border-red-200">Absent</ToggleGroupItem>
                                            <ToggleGroupItem value="On Leave" className="text-blue-600 data-[state=on]:bg-blue-100 data-[state=on]:text-blue-700 border-blue-200">On Leave</ToggleGroupItem>
                                            <ToggleGroupItem value="Half Day" className="text-yellow-600 data-[state=on]:bg-yellow-100 data-[state=on]:text-yellow-700 border-yellow-200">Half Day</ToggleGroupItem>
                                        </ToggleGroup>
                                    </TableCell>
                                </TableRow>
                            ))}
                             {!loading.staff && filteredStaff.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                        No staff members found for the selected filters.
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
