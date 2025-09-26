
"use client";

import { useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AcademicStructureDialog } from './academic-structure-dialog';
import { format } from 'date-fns';

export function AcademicStructure() {
    const { academicStructure, loading } = useApp();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    if (loading.academicStructure) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-8 w-full" />
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-10 w-32" />
                </CardFooter>
            </Card>
        )
    }

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Academic Structure</CardTitle>
                    <CardDescription>Define terms, grades, and period structures.</CardDescription>
                </CardHeader>
                <CardContent>
                    {academicStructure ? (
                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="font-medium">Academic Year</p>
                                <p className="text-muted-foreground">
                                    {format(new Date(academicStructure.academicYear.startDate), "PPP")} - {format(new Date(academicStructure.academicYear.endDate), "PPP")}
                                </p>
                            </div>
                             <div>
                                <p className="font-medium">Terms</p>
                                {academicStructure.terms.map(term => (
                                    <p key={term.id} className="text-muted-foreground">{term.name}: {format(new Date(term.startDate), "MMM d")} - {format(new Date(term.endDate), "MMM d, yyyy")}</p>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">No academic structure defined yet.</p>
                    )}
                </CardContent>
                 <CardFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(true)}>Define Structure</Button>
                </CardFooter>
            </Card>
            {academicStructure && (
                <AcademicStructureDialog 
                    isOpen={isDialogOpen}
                    onOpenChange={setIsDialogOpen}
                    structure={academicStructure}
                />
            )}
        </>
    )
}
