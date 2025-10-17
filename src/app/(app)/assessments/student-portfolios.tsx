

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
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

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
    const [searchQuery, setSearchQuery] = useState('');
    const [gradeFilter, setGradeFilter] = useState('all');
    const [sectionFilter, setSectionFilter] = useState('all');

    const handleViewPortfolio = (portfolio: StudentPortfolio) => {
        const student = students.find(s => s.id === portfolio.studentId);
        setSelectedPortfolio(portfolio);
        setSelectedStudent(student || null);
    };

    const portfoliosWithStudentData = useMemo(() => {
        return studentPortfolios.map(portfolio => {
            const student = students.find(s => s.id === portfolio.studentId);
            if (!student) return null; // If student not found, filter it out

            return {
                ...portfolio,
                studentName: `${student.firstName} ${student.lastName}`,
                studentAvatar: student.avatar,
                studentGrade: student.grade,
                studentSection: student.section,
            };
        }).filter(Boolean) // Remove null entries
        .filter(p => {
             if (!p) return false;
             const searchLower = searchQuery.toLowerCase();
             const nameMatch = p.studentName.toLowerCase().includes(searchLower);
             const gradeMatch = gradeFilter === 'all' || String(p.studentGrade) === gradeFilter;
             const sectionMatch = sectionFilter === 'all' || p.studentSection === sectionFilter;
             return nameMatch && gradeMatch && sectionMatch;
        });
    }, [studentPortfolios, students, searchQuery, gradeFilter, sectionFilter]);

    if (loading.studentPortfolios || loading.students) {
        return <div>Loading portfolios...</div>
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="text-lg font-semibold">Student Portfolios</h3>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search student..." 
                            className="pl-10" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                     <Select value={gradeFilter} onValueChange={setGradeFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Grade" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Grades</SelectItem>
                            {Array.from({length: 12}, (_, i) => i + 1).map(g => (
                                <SelectItem key={g} value={String(g)}>Grade {g}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                     <Select value={sectionFilter} onValueChange={setSectionFilter}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Section" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Sections</SelectItem>
                            <SelectItem value="A">Section A</SelectItem>
                            <SelectItem value="B">Section B</SelectItem>
                            <SelectItem value="C">Section C</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            {portfoliosWithStudentData.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {portfoliosWithStudentData.map(portfolio => (
                       portfolio && (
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
                       )
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">No student portfolios found matching your criteria.</p>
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
