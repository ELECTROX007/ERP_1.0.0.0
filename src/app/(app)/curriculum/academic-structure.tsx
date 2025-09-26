
"use client";

import { useState } from 'react';
import { useApp } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AcademicStructureDialog } from './academic-structure-dialog';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Calendar, Edit, Flag, Layers } from 'lucide-react';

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
                    <Skeleton className="h-8 w-full mt-4" />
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
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        <span>Academic Structure</span>
                    </CardTitle>
                    <CardDescription>An overview of your school's academic year, terms, and assessment framework.</CardDescription>
                </CardHeader>
                <CardContent>
                    {academicStructure ? (
                        <div className="space-y-8">
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Calendar className="h-4 w-4" /> Academic Year
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-lg font-semibold text-primary">
                                        {academicStructure.academicYear.startDate && academicStructure.academicYear.endDate ? 
                                        `${format(new Date(academicStructure.academicYear.startDate), "PPP")} - ${format(new Date(academicStructure.academicYear.endDate), "PPP")}`
                                        : 'Not Set'}
                                    </p>
                                </CardContent>
                            </Card>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <Flag className="h-4 w-4" /> Terms / Semesters
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        {academicStructure.terms?.map(term => (
                                            <div key={term.id} className="p-2 border rounded-md">
                                                <p className="font-semibold">{term.name}</p>
                                                <p className="text-sm text-muted-foreground">{format(new Date(term.startDate), "MMM d")} - {format(new Date(term.endDate), "MMM d, yyyy")}</p>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>

                                <Card>
                                     <CardHeader className="pb-2">
                                        <CardTitle className="text-base flex items-center gap-2">
                                            <Layers className="h-4 w-4" /> Assessment Structure
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {academicStructure.assessments?.map(group => (
                                            <div key={group.id}>
                                                <p className="font-semibold text-foreground mb-2">{group.type}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {group.list.map(item => (
                                                        <Badge key={item.id} variant="secondary">{item.name}</Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">No academic structure defined yet.</p>
                    )}
                </CardContent>
                 <CardFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(true)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Define Structure
                    </Button>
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
