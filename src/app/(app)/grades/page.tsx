"use client";

import { PageHeader } from "@/components/page-header";
import { useAuth } from "@/context/auth-context";
import { StudentGrades } from "./student-grades";
import { TeacherGrades } from "./teacher-grades";

export default function GradesPage() {
    const { user } = useAuth();
    
    return (
        <div>
            <PageHeader
                title={user?.role === 'student' ? 'My Grades' : 'Grade Management'}
                description={
                    user?.role === 'student'
                    ? "View your academic performance and get AI-powered feedback."
                    : "Input, review, and manage student grades."
                }
            />

            {user?.role === 'student' && <StudentGrades />}
            {user?.role === 'teacher' && <TeacherGrades />}
            {user?.role === 'admin' && (
                <div className="text-center text-muted-foreground p-8 border rounded-lg">
                    Admins can view student grades via the Student Management module.
                </div>
            )}
        </div>
    )
}
