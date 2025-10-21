"use client";

import { PageHeader } from "@/components/page-header";
import { DailyAttendanceRegister } from "./daily-attendance-register";
import { useAuth } from "@/context/auth-context";

export default function AttendancePage() {
    const { user } = useAuth();
    
    if (user?.role === 'student') {
        return (
            <div>
                <PageHeader
                    title="My Attendance"
                    description="View your attendance summary."
                />
                <div className="text-center text-muted-foreground p-8 border rounded-lg">
                    Your attendance calendar will be displayed here.
                </div>
            </div>
        )
    }

    return (
        <div>
            <PageHeader
                title="Student Attendance"
                description="A fast, reliable, and user-friendly system for tracking student attendance."
            />
            <DailyAttendanceRegister />
        </div>
    )
}
