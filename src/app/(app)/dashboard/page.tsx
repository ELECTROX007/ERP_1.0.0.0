
"use client";

import { useAuth } from "@/context/auth-context";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpenCheck, Calendar, Users, Activity, BarChart3, Clock, Briefcase, UserCheck } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";


const getInitials = (name: string = '') => {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
};

const AdminDashboard = () => {
    const { students, staff, staffLeaveRequests, unitPlans, timetables } = useApp();

    const staffOnLeave = staffLeaveRequests.filter(req => req.status === 'Approved').length;
    const attendancePercentage = staff.length > 0 ? (((staff.length - staffOnLeave) / staff.length) * 100).toFixed(1) : "100";
    
    const curriculumProgress = useMemo(() => {
        if (unitPlans.length === 0) return 0;
        const totalProgress = unitPlans.reduce((acc, plan) => acc + plan.progress, 0);
        return Math.round(totalProgress / unitPlans.length);
    }, [unitPlans]);

    const teacherWorkload = useMemo(() => {
        const academicStaff = staff.filter(s => s.department === 'Academics');
        const workload = academicStaff.map(teacher => {
            let weeklyPeriods = 0;
            timetables.forEach(timetable => {
                Object.values(timetable.schedule).forEach(daySchedule => {
                    Object.values(daySchedule).forEach(slot => {
                        if (typeof slot === 'object' && 'teacher' in slot && slot.teacher === teacher.name) {
                            weeklyPeriods++;
                        }
                    });
                });
            });
            return { name: teacher.name.split(' ')[0], weeklyPeriods };
        });
        return workload.slice(0, 7); // Limiting to first 7 teachers for chart visibility
    }, [staff, timetables]);


    return (
        <div className="space-y-6">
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
                        <CardTitle className="text-sm font-medium">Staff Attendance</CardTitle>
                        <UserCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{attendancePercentage}%</div>
                        <p className="text-xs text-muted-foreground">{staffOnLeave} member(s) on leave today</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Curriculum Progress</CardTitle>
                        <BookOpenCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{curriculumProgress}%</div>
                        <p className="text-xs text-muted-foreground">Average completion of all unit plans</p>
                    </CardContent>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Teacher Weekly Workload</CardTitle>
                        <CardDescription>Number of periods assigned per teacher for the current term.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={teacherWorkload}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip wrapperClassName="!bg-background !border-border" cursor={{ fill: 'hsl(var(--muted))' }} />
                                <Bar dataKey="weeklyPeriods" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Curriculum Status</CardTitle>
                         <CardDescription>Overview of unit plan completion status.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {unitPlans.slice(0, 4).map(plan => (
                            <div key={plan.id}>
                                <div className="flex justify-between items-center mb-1">
                                    <p className="text-sm font-medium truncate">{plan.subject} - {plan.unit}</p>
                                    <span className="text-sm text-muted-foreground">{plan.progress}%</span>
                                </div>
                                <Progress value={plan.progress} />
                            </div>
                        ))}
                         <Button variant="outline" className="w-full" asChild>
                            <Link href="/curriculum?tab=sequence">View All Plans</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest leave requests and applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {staffLeaveRequests.slice(0, 3).map((req) => (
                                <div key={req.id} className="flex items-center">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={staff.find(s=>s.id === req.staffId)?.avatar} alt="Avatar" />
                                    <AvatarFallback>{getInitials(req.name)}</AvatarFallback>
                                </Avatar>
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">{req.name} requested leave</p>
                                    <p className="text-sm text-muted-foreground">
                                     {req.dateFrom} to {req.dateTo}
                                    </p>
                                </div>
                                <div className="ml-auto font-medium">
                                    <Badge variant={
                                        req.status === 'Approved' ? 'default' : 
                                        req.status === 'Rejected' ? 'destructive' : 'secondary'
                                    } className={cn({
                                        'bg-green-100 text-green-800': req.status === 'Approved',
                                        'bg-yellow-100 text-yellow-800': req.status === 'Pending Approval',
                                    })}>
                                        {req.status}
                                    </Badge>
                                </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Assessment Overview</CardTitle>
                        <CardDescription>A quick look at summative assessments.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Placeholder for assessment data */}
                        <div className="text-center text-muted-foreground py-10">
                            <p>Assessment summary will be displayed here.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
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
                return <div>Please log in to view your dashboard.</div>;
        }
    }

    return (
        <div>
            <PageHeader 
                title={user ? `Welcome, ${user.name.split(' ')[0]}!` : 'Dashboard'}
                description="Here's your overview for today."
            />
            {renderDashboard()}
        </div>
    )
}

    