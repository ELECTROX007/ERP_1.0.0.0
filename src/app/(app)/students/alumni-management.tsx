
"use client";

import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Student } from "@/lib/placeholder-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AlumniManagement() {
  const [alumni, setAlumni] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "students"), where("status", "==", "Graduated"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const alumniList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
      setAlumni(alumniList);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
        <div className="space-y-2 p-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
        </div>
    );
  }

  return (
    <div className="p-4 border rounded-lg">
        <CardDescription className="mb-4">
            Track graduated students and manage their engagement with the alumni network.
        </CardDescription>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Alumni Name</TableHead>
                    <TableHead>Graduation Year</TableHead>
                    <TableHead>Stream/Major</TableHead>
                    <TableHead>Network Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {alumni.map(alum => (
                    <TableRow key={alum.id}>
                        <TableCell className="font-medium">{alum.firstName} {alum.lastName}</TableCell>
                        <TableCell>{alum.graduationYear || 'N/A'}</TableCell>
                        <TableCell>Science</TableCell> {/* Placeholder */}
                        <TableCell>
                            <Badge variant={alum.alumniStatus === 'Alumni Network Joined' ? 'default' : 'secondary'}>
                                {alum.alumniStatus || 'Not Joined'}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button size="sm" variant="outline">Manage Profile</Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        {alumni.length === 0 && <p className="text-center text-muted-foreground py-8">No alumni records found.</p>}
    </div>
  );
}
