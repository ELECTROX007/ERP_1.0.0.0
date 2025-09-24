
"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { LeaveRequest } from "@/lib/placeholder-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { CardDescription } from "@/components/ui/card";

export function LeaveManagement() {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
      const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LeaveRequest));
      setLeaveRequests(requests);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleUpdateRequest = async (id: string, status: 'Approved' | 'Rejected') => {
    const requestRef = doc(db, "leaveRequests", id);
    try {
        await updateDoc(requestRef, { status });
        toast({
            title: "Request Updated",
            description: `The leave request has been ${status.toLowerCase()}.`
        });
    } catch (error) {
        console.error("Error updating leave request:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to update the leave request."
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
        <CardDescription className="mb-4">Review, approve, or reject leave requests submitted by students or parents.</CardDescription>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Date Range</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {leaveRequests.map(req => (
                    <TableRow key={req.id}>
                        <TableCell className="font-medium">{req.studentName}</TableCell>
                        <TableCell>{req.class}</TableCell>
                        <TableCell>{req.dateFrom} to {req.dateTo}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{req.reason}</TableCell>
                        <TableCell>
                            <Badge variant={
                                req.status === 'Approved' ? 'default' 
                                : req.status === 'Rejected' ? 'destructive' 
                                : 'secondary'
                            }>
                                {req.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                            {req.status === 'Pending Approval' && (
                                <div className="flex gap-2 justify-end">
                                    <Button size="sm" onClick={() => handleUpdateRequest(req.id, 'Approved')}>Approve</Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleUpdateRequest(req.id, 'Rejected')}>Reject</Button>
                                </div>
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        {leaveRequests.length === 0 && <p className="text-center text-muted-foreground py-8">No leave requests found.</p>}
    </div>
  );
}
