
"use client";

import { useState, useMemo } from "react";
import { useStudents } from "@/context/student-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, UserCheck, Clock, UserCog, Edit } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { SeatManagementDialog } from "./seat-management-dialog";

export function SeatManagement() {
    const { students, applications, seatManagement, loading, updateSeatManagement } = useStudents();
    const [selectedGrade, setSelectedGrade] = useState<number>(1);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const gradeData = useMemo(() => {
        if (loading.students || loading.applications || loading.seatManagement) {
            return null;
        }
        
        const baseData = seatManagement.find(s => s.id === selectedGrade);
        if (!baseData) return null;

        const seatsFilled = students.filter(s => s.grade === selectedGrade && s.status === 'Active').length;
        const waitlisted = applications.filter(a => a.grade === selectedGrade && (a.status === 'Pending Review' || a.status === 'Waitlisted')).length;

        return {
            ...baseData,
            seatsFilled,
            waitlisted,
        }
    }, [selectedGrade, students, applications, seatManagement, loading]);

    const handleGradeChange = (value: string) => {
        setSelectedGrade(Number(value));
    };
    
    const handleSaveChanges = async (data: { totalCapacity: number, reservedSeats: number }) => {
        await updateSeatManagement(String(selectedGrade), data);
    };

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-start sm:items-center justify-between">
                    <div className="flex-1">
                        <CardTitle>Seat Management System</CardTitle>
                        <CardDescription>Overview of enrollment capacity for the upcoming academic year.</CardDescription>
                    </div>
                    <div className="flex gap-2 mt-2 sm:mt-0">
                         <Button variant="outline" size="icon" onClick={() => setIsDialogOpen(true)} disabled={!gradeData}>
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit Capacities</span>
                        </Button>
                        <Select onValueChange={handleGradeChange} defaultValue={String(selectedGrade)}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a grade" />
                            </SelectTrigger>
                            <SelectContent>
                                {Array.from({ length: 12 }, (_, i) => i + 1).map(grade => (
                                    <SelectItem key={grade} value={String(grade)}>Grade {grade}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading.seatManagement || loading.students || loading.applications ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}
                        </div>
                    ) : gradeData ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{gradeData.totalCapacity}</div>
                                    <p className="text-xs text-muted-foreground">Maximum students</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Seats Filled</CardTitle>
                                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{gradeData.seatsFilled}</div>
                                    <p className="text-xs text-muted-foreground">Confirmed admissions</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Waitlisted</CardTitle>
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{gradeData.waitlisted}</div>
                                    <p className="text-xs text-muted-foreground">Applicants awaiting seats</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Reserved Seats (RTE)</CardTitle>
                                    <UserCog className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{gradeData.reservedSeats}</div>
                                    <p className="text-xs text-muted-foreground">Quota allocation</p>
                                </CardContent>
                            </Card>
                        </div>
                    ) : (
                        <p className="text-muted-foreground">Please select a grade to see the seat management overview.</p>
                    )}
                </CardContent>
            </Card>
            {gradeData && (
                 <SeatManagementDialog
                    isOpen={isDialogOpen}
                    onOpenChange={setIsDialogOpen}
                    gradeData={gradeData}
                    onSave={handleSaveChanges}
                    grade={selectedGrade}
                />
            )}
        </>
    );
}
