
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { seatManagementData } from "@/lib/placeholder-data";
import { Users, UserCheck, UserClock, UserCog } from "lucide-react";

export function SeatManagement() {
    const [selectedGrade, setSelectedGrade] = useState<number>(1);
    const gradeData = seatManagementData[selectedGrade];

    const handleGradeChange = (value: string) => {
        setSelectedGrade(Number(value));
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Seat Management System</CardTitle>
                    <CardDescription>Overview of enrollment capacity for the upcoming academic year.</CardDescription>
                </div>
                <Select onValueChange={handleGradeChange} defaultValue={String(selectedGrade)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select a grade" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.keys(seatManagementData).map(grade => (
                            <SelectItem key={grade} value={grade}>Grade {grade}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </CardHeader>
            <CardContent>
                {gradeData ? (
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
                                <UserClock className="h-4 w-4 text-muted-foreground" />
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
    );
}
