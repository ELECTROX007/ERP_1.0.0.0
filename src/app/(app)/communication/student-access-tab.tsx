
"use client";

import { useMemo } from "react";
import { useApp } from "@/context/app-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";

export function StudentAccessTab() {
    const { students, loading } = useApp();

    const studentsWithAccess = useMemo(() => {
        return students.map(s => ({
            ...s,
            portalAccess: true, // This would come from a user record in a real system
            loginStatus: 'Active',
        }));
    }, [students]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Student & Parent Access</CardTitle>
                <CardDescription>Manage portal access for students and their guardians.</CardDescription>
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
