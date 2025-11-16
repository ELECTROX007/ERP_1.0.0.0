"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Bell, Check, Map, ShieldAlert, X } from "lucide-react";
import Image from 'next/image';
import { Button } from "@/components/ui/button";

const attendance = [
    { student: 'Priya Sharma', status: 'Boarded', bus: 'UP32-AB-1234' },
    { student: 'Amit Singh', status: 'Boarded', bus: 'UP32-AB-1234' },
    { student: 'Rohan Verma', status: 'Pending', bus: 'UP32-AC-5678' },
    { student: 'Meera Krishnan', status: 'Boarded', bus: 'UP32-AC-5678' },
];

export function OperationsSafety() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Verification</CardTitle>
            <CardDescription>Live status of student boarding.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Bus</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {attendance.map(a => (
                        <TableRow key={a.student}>
                            <TableCell className="font-medium">{a.student}</TableCell>
                            <TableCell>
                                {a.status === 'Boarded' ? 
                                    <span className="flex items-center text-green-600"><Check className="mr-2 h-4 w-4"/> Boarded</span> 
                                  : <span className="flex items-center text-yellow-600"><X className="mr-2 h-4 w-4"/> Pending</span>}
                            </TableCell>
                            <TableCell>{a.bus}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Safety & Compliance Dashboard</CardTitle>
            <CardDescription>Instant alerts for safety events and compliance issues.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Overspeeding Alert</AlertTitle>
              <AlertDescription>
                Vehicle UP32-AB-1234 exceeded speed limit (65km/h) on City Highway.
              </AlertDescription>
            </Alert>
            <Alert>
              <Bell className="h-4 w-4" />
              <AlertTitle>Communication</AlertTitle>
              <AlertDescription>
                Send route-wide delay alerts or notifications to parents.
              </AlertDescription>
              <div className="mt-4">
                <Button>Send Delay Alert</Button>
              </div>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
