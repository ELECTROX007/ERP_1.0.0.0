
"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { TCRequest } from "@/lib/placeholder-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { CardDescription } from "@/components/ui/card";

export function TcManagement() {
  const [tcRequests, setTcRequests] = useState<TCRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "tcRequests"), (snapshot) => {
      const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TCRequest));
      setTcRequests(requests);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleClearanceUpdate = async (id: string, department: 'fees' | 'library' | 'sports') => {
    const requestRef = doc(db, "tcRequests", id);
    try {
        await updateDoc(requestRef, { [`clearanceStatus.${department}`]: 'Cleared' });
        toast({
            title: "Clearance Updated",
            description: `The ${department} department has cleared the student.`
        });
    } catch (error) {
        console.error("Error updating clearance:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to update clearance status."
        });
    }
  };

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
        Manage the &quot;no-dues&quot; clearance workflow for students leaving the school.
      </CardDescription>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student Name</TableHead>
            <TableHead>Grad. Year</TableHead>
            <TableHead>Fees Clearance</TableHead>
            <TableHead>Library Clearance</TableHead>
            <TableHead>Sports Clearance</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tcRequests.map(req => {
            const allCleared = req.clearanceStatus.fees === 'Cleared' && 
                               req.clearanceStatus.library === 'Cleared' && 
                               req.clearanceStatus.sports === 'Cleared';
            return (
              <TableRow key={req.id}>
                <TableCell className="font-medium">{req.studentName}</TableCell>
                <TableCell>{req.graduationYear}</TableCell>
                <TableCell>
                  <Badge variant={req.clearanceStatus.fees === 'Cleared' ? 'default' : 'outline'}>{req.clearanceStatus.fees}</Badge>
                </TableCell>
                 <TableCell>
                  <Badge variant={req.clearanceStatus.library === 'Cleared' ? 'default' : 'outline'}>{req.clearanceStatus.library}</Badge>
                </TableCell>
                 <TableCell>
                  <Badge variant={req.clearanceStatus.sports === 'Cleared' ? 'default' : 'outline'}>{req.clearanceStatus.sports}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" disabled={!allCleared}>Generate TC</Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      {tcRequests.length === 0 && <p className="text-center text-muted-foreground py-8">No TC requests found.</p>}
    </div>
  );
}
