
"use client";

import { useAuth } from "@/context/auth-context";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { timetable } from "@/lib/placeholder-data";
import { BookOpenCheck, Calendar, Users, Activity, BarChart3, Clock, Briefcase, UserCheck } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";

const AdminDashboard = () => {
    const { students, staff, staffLeaveRequests, performanceAppraisals } = useApp();

    const staffOnLeave = staffLeaveRequests.filter(req => req.status === 'Approved').length;
    const pendingAppraisals = performanceAppraisals.filter(a => a.appraisalStatus === 'Manager Review').length;

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{students.length}</div>
                    <p className="text-xs text-muted-foreground">Currently enrolled</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{staff.length}</div>
                    <p className="text-xs text-muted-foreground">Active members</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Staff on Leave</CardTitle>
                    <UserCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{staffOnLeave}</div>
                    <p className="text-xs text-muted-foreground">Approved leave today</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Appraisals</CardTitle>
                    <BookOpenCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{pendingAppraisals}</div>
                    <p className="text-xs text-muted-foreground">Awaiting manager review</p>
                </CardContent>
            </Card>
        </div>
    );
};

const TeacherDashboard = () => {
    const nextClass = "Math (G10)";
    const nextClassTime = "09:00";

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Your Next Class</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{nextClass}</div>
                    <p className="text-xs text-muted-foreground">Today at {nextClassTime}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Assigned Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">28</div>
                    <p className="text-xs text-muted-foreground">In your classes</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Grading To-Do</CardTitle>
                    <BookOpenCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-muted-foreground">Assignments to grade</p>
                </CardContent>
            </Card>
             <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-4">
                     <Button asChild><Link href="/grades">Manage Grades</Link></Button>
                     <Button variant="outline" asChild><Link href="/timetable">View Timetable</Link></Button>
                </CardContent>
            </Card>
        </div>
    );
};

const StudentDashboard = () => {
    const { students } = useApp();
    const student = students.find(s => s.email === 'student@educentral.com');
    const grades = student ? Object.values(student.grades) : [];
    const gpa = (grades.reduce((acc, grade) => {
        if (grade.startsWith('A')) return acc + 4;
        if (grade.startsWith('B')) return acc + 3;
        if (grade.startsWith('C')) return acc + 2;
        if (grade.startsWith('D')) return acc + 1;
        return acc;
    }, 0) / (grades.length || 1)).toFixed(2);

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Next Class</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Math</div>
                    <p className="text-xs text-muted-foreground">Room 101 at 09:00</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall GPA</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{gpa}</div>
                    <p className="text-xs text-muted-foreground">Based on current grades</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Upcoming Assignments</CardTitle>
                    <BookOpenCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">2</div>
                    <p className="text-xs text-muted-foreground">Due this week</p>
                </CardContent>
            </Card>
             <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Your Links</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-4">
                     <Button asChild><Link href="/grades">View My Grades</Link></Button>
                     <Button variant="outline" asChild><Link href="/timetable">View Timetable</Link></Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default function DashboardPage() {
    const { user } = useAuth();
    
    const renderDashboard = () => {
        switch (user?.role) {
            case 'admin':
                return <AdminDashboard />;
            case 'teacher':
                return <TeacherDashboard />;
            case 'student':
                return <StudentDashboard />;
            default:
                return <div>Invalid user role.</div>;
        }
    }

    return (
        <div>
            <PageHeader 
                title={`Welcome, ${user?.name.split(' ')[0]}!`}
                description={`Here's your overview for today. Role: ${user?.role}`}
            />
            {renderDashboard()}
        </div>
    )
}
