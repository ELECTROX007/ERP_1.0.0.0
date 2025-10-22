
"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/context/app-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function StudentAccessTab() {
    const { students, loading } = useApp();
    const [searchQuery, setSearchQuery] = useState("");
    const [gradeFilter, setGradeFilter] = useState("all");
    const [sectionFilter, setSectionFilter] = useState("all");

    const studentsWithAccess = useMemo(() => {
        const baseData = students.map(s => ({
            ...s,
            portalAccess: true, // This would come from a user record in a real system
            loginStatus: 'Active',
        }));

        return baseData.filter(student => {
            const searchMatch = !searchQuery || `${student.firstName} ${student.lastName}`.toLowerCase().includes(searchQuery.toLowerCase());
            const gradeMatch = gradeFilter === 'all' || String(student.grade) === gradeFilter;
            const sectionMatch = sectionFilter === 'all' || student.section === sectionFilter;
            return searchMatch && gradeMatch && sectionMatch;
        });

    }, [students, searchQuery, gradeFilter, sectionFilter]);

    return (
        <Card>
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <CardTitle>Student & Parent Access</CardTitle>
                        <CardDescription>Manage portal access for students and their guardians.</CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Filter by name..." 
                                className="pl-8"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Select value={gradeFilter} onValueChange={setGradeFilter}>
                            <SelectTrigger className="w-[140px]">
                                <SelectValue placeholder="Filter by Grade" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Grades</SelectItem>
                                {Array.from({length: 12}, (_,i) => String(i+1)).map(g => (
                                    <SelectItem key={g} value={g}>Grade {g}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={sectionFilter} onValueChange={setSectionFilter}>
                            <SelectTrigger className="w-[140px]">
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
            </CardHeader>
            <CardContent>
                 {loading.students ? (
                    <div className="space-y-2">
                        {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Grade</TableHead>
                                <TableHead>Parent Name</TableHead>
                                <TableHead>Portal Access</TableHead>
                                <TableHead>Login Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {studentsWithAccess.map(user => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.firstName} {user.lastName}</TableCell>
                                    <TableCell>{user.grade}{user.section}</TableCell>
                                    <TableCell>{user.fatherName}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id={`portal-${user.id}`} checked={user.portalAccess} />
                                            <label htmlFor={`portal-${user.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                Enabled
                                            </label>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={user.loginStatus === 'Active' ? 'default' : 'secondary'}>{user.loginStatus}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem>Send Password Reset Link</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive focus:text-destructive">Disable Portal Access</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
