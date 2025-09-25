
"use client";

import { useApp } from "@/context/app-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function StaffAttendanceLeave() {
  const { staff, staffLeaveRequests, loading, handleStaffLeaveAction } = useApp();
  const { toast } = useToast();

  const onLeave = staffLeaveRequests.filter(req => req.status === 'Approved').length;
  const attendancePercentage = staff.length > 0 ? ((staff.length - onLeave) / staff.length * 100).toFixed(1) : '100.0';

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    try {
      await handleStaffLeaveAction(id, action);
      toast({
        title: "Success",
        description: `Leave request status has been updated.`
      });
    } catch (error) {
      console.error("Failed to update leave request:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update leave request status."
      });
    }
  };

  const ActionButtons = ({ request }: { request: any }) => {
    return (
      <div className="flex gap-2">
        <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700 disabled:opacity-50 disabled:bg-green-50" disabled={request.status === 'Approved'} onClick={() => handleAction(request.id, 'approve')}>Approve</Button>
        <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-50 hover:text-red-700 disabled:opacity-50 disabled:bg-red-50" disabled={request.status === 'Rejected'} onClick={() => handleAction(request.id, 'reject')}>Reject</Button>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance &amp; Leave Management</CardTitle>
        <CardDescription>Manage daily attendance, leave requests, and track patterns.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="text-base">Today's Attendance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading.staff || loading.staffLeave ? (
                <>
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-10 w-full" />
                </>
              ) : (
                <>
                  <div className="text-4xl font-bold text-green-600">{attendancePercentage}%</div>
                  <p className="text-sm text-muted-foreground">{onLeave} staff member(s) on leave.</p>
                  <Button className="w-full">View Live Dashboard</Button>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Recent Leave Requests</CardTitle>
            </CardHeader>
            <CardContent>
              {loading.staffLeave ? (
                <div className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>From</TableHead>
                      <TableHead>To</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staffLeaveRequests.slice(0, 5).map(request => (
                      <TableRow key={request.id}>
                        <TableCell>{request.name}</TableCell>
                        <TableCell>{request.dateFrom}</TableCell>
                        <TableCell>{request.dateTo}</TableCell>
                        <TableCell>
                          <Badge variant={
                            request.status === 'Approved' ? 'default' : 
                            request.status === 'Rejected' ? 'destructive' : 'secondary'
                          } className={cn({
                            'bg-green-100 text-green-800': request.status === 'Approved',
                            'bg-yellow-100 text-yellow-800': request.status === 'Pending Approval',
                          })}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <ActionButtons request={request} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-start">
            <Button>Open Leave Management System</Button>
        </div>
      </CardContent>
    </Card>
  );
}
