
"use client";

import { useState, useMemo } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ViewPortfolioDialog } from './view-portfolio-dialog';
import { StudentPortfolio, Student } from '@/lib/placeholder-data';
import { formatDistanceToNow } from 'date-fns';

const getInitials = (name: string = '') => {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
};


export function StudentPortfolios() {
    const { students, studentPortfolios, loading } = useApp();
    const [selectedPortfolio, setSelectedPortfolio] = useState<StudentPortfolio | null>(null);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const handleViewPortfolio = (portfolio: StudentPortfolio) => {
        const student = students.find(s => s.id === portfolio.studentId);
        setSelectedPortfolio(portfolio);
        setSelectedStudent(student || null);
    };

    const portfoliosWithStudentData = useMemo(() => {
        return studentPortfolios.map(portfolio => {
            const student = students.find(s => s.id === portfolio.studentId);
            return {
                ...portfolio,
                studentName: student ? `${student.firstName} ${student.lastName}` : 'Unknown Student',
                studentAvatar: student?.avatar,
            };
        });
    }, [studentPortfolios, students]);

    if (loading.studentPortfolios || loading.students) {
        return <div>Loading portfolios...</div>
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold">Student Portfolios</h3>
            {portfoliosWithStudentData.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {portfoliosWithStudentData.map(portfolio => (
                        <Card key={portfolio.id}>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={portfolio.studentAvatar} />
                                        <AvatarFallback>{getInitials(portfolio.studentName)}</AvatarFallback>
                                    </Avatar>
                                    <CardTitle className="text-base">{portfolio.studentName}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <p className="text-xs text-muted-foreground">
                                    Last updated: {formatDistanceToNow(new Date(portfolio.lastUpdated), { addSuffix: true })}
                                </p>
                                <Progress value={portfolio.progress} />
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" onClick={() => handleViewPortfolio(portfolio)}>
                                    View Portfolio
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">No student portfolios have been submitted yet.</p>
                </div>
            )}
             {selectedPortfolio && selectedStudent && (
                <ViewPortfolioDialog
                    isOpen={!!selectedPortfolio}
                    onOpenChange={() => setSelectedPortfolio(null)}
                    portfolio={selectedPortfolio}
                    student={selectedStudent}
                />
            )}
        </div>
    );
}
