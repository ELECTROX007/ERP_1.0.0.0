"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { AlertCircle, Bell, Bus, Check, ShieldCheck, Siren, X } from "lucide-react";

const attendanceData = [
  { id: '1', route: 'Route 1', student: 'Priya Sharma', status: 'Boarded', time: '07:15 AM' },
  { id: '2', route: 'Route 1', student: 'Rohan Mehra', status: 'Pending', time: '-' },
  { id: '3', route: 'Route 2', student: 'Aarav Gupta', status: 'Boarded', time: '07:22 AM' },
  { id: '4', route: 'Route 2', student: 'Sanya Verma', status: 'Boarded', time: '07:25 AM' },
];

const alertData = [
  { id: '1', time: '07:31 AM', vehicle: 'UP32-AB-1234', alert: 'Speeding (65 km/h in 50 km/h zone)', severity: 'High' },
  { id: '2', time: '07:28 AM', vehicle: 'UP32-AC-5678', alert: 'Route Deviation on Elm Street', severity: 'Medium' },
  { id: '3', time: '07:15 AM', vehicle: 'UP32-AE-3456', alert: 'Harsh Braking Detected', severity: 'Low' },
]

export function OperationsSafety() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Attendance Verification</CardTitle>
                    <CardDescription>Live feed of student boarding status across all routes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Route</TableHead>
                                <TableHead>Student</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendanceData.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.route}</TableCell>
                                    <TableCell>{item.student}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Boarded' ? 'secondary' : 'outline'} className={item.status === 'Boarded' ? 'bg-green-100 text-green-800' : ''}>
                                            <div className="flex items-center">
                                                {item.status === 'Boarded' ? <Check className="mr-1 h-3 w-3" /> : <X className="mr-1 h-3 w-3" />}
                                                {item.status}
                                            </div>
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{item.time}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Safety & Compliance Dashboard</CardTitle>
                    <CardDescription>Real-time alerts for safety events and compliance issues.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Time</TableHead>
                                <TableHead>Vehicle</TableHead>
                                <TableHead>Alert</TableHead>
                                <TableHead>Severity</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {alertData.map(item => (
                                <TableRow key={item.id} className={item.severity === 'High' ? 'bg-destructive/10' : ''}>
                                    <TableCell>{item.time}</TableCell>
                                    <TableCell className="font-mono">{item.vehicle}</TableCell>
                                    <TableCell className="flex items-center gap-2">
                                        <AlertCircle className="h-4 w-4 text-destructive"/>
                                        {item.alert}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={item.severity === 'High' ? 'destructive' : item.severity === 'Medium' ? 'secondary' : 'outline'}>
                                            {item.severity}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Communication</CardTitle>
                    <CardDescription>Send alerts and notifications to parents.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button className="w-full"><Bell className="mr-2"/> Send Delay Alert</Button>
                    <p className="text-xs text-muted-foreground text-center">Automated boarding & alighting notifications are active.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full"><Siren className="mr-2"/> Trigger Panic Alert</Button>
                    <Button variant="outline" className="w-full"><Bus className="mr-2"/> Log Maintenance</Button>
                    <Button variant="outline" className="w-full"><ShieldCheck className="mr-2"/> View Compliance Status</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
