
"use client";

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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BedDouble,
  ClipboardCheck,
  HeartPulse,
  DoorOpen,
  Car,
  User,
  ShieldCheck,
  MoreHorizontal
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const residentData = [
  { id: 'STU001', name: 'Priya Sharma', room: '101', bed: 'A', status: 'Present' },
  { id: 'STU002', name: 'Amit Singh', room: '101', bed: 'B', status: 'Present' },
  { id: 'STU003', name: 'Rohan Verma', room: '102', bed: 'A', status: 'On Leave' },
  { id: 'STU004', name: 'Meera Krishnan', room: '102', bed: 'B', status: 'Present' },
  { id: 'STU005', name: 'Alok Nath', room: '103', bed: 'C', status: 'Evening Outing' },
];

const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
};

export function ResidentLife() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Button variant="outline" className="h-24 flex-col gap-2"><DoorOpen size={24}/>Hostel Application Portal</Button>
        <Button variant="outline" className="h-24 flex-col gap-2"><ClipboardCheck size={24}/>Night Attendance</Button>
        <Button variant="outline" className="h-24 flex-col gap-2"><Car size={24}/>Leave/Outing Log</Button>
        <Button variant="outline" className="h-24 flex-col gap-2"><User size={24}/>Visitor Management</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Allocation & Monitoring</CardTitle>
          <CardDescription>A live directory of all current hostel residents.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Room No.</TableHead>
                <TableHead>Bed</TableHead>
                <TableHead>Current Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {residentData.map((resident) => (
                <TableRow key={resident.id}>
                  <TableCell className="font-medium">
                     <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://picsum.photos/seed/${resident.id}/100/100`} />
                            <AvatarFallback>{getInitials(resident.name)}</AvatarFallback>
                        </Avatar>
                        <span>{resident.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{resident.room}</TableCell>
                  <TableCell>{resident.bed}</TableCell>
                  <TableCell>
                    <Badge variant={resident.status === 'Present' ? 'secondary' : 'outline'}>{resident.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Edit Allocation</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Health & Safety Compliance</CardTitle>
          <CardDescription>Manage medical records, safety protocols, and incident reports.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
           <Button variant="outline" className="h-20"><HeartPulse className="mr-2"/> Medical Records</Button>
           <Button variant="outline" className="h-20"><ShieldCheck className="mr-2"/> Safety Protocols & Drills</Button>
        </CardContent>
      </Card>
    </div>
  );
}
