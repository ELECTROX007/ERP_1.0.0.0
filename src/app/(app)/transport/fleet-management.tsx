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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const vehicles = [
    { id: 'UP32-AB-1234', driver: 'Ram Singh', capacity: { current: 35, max: 40 }, status: 'Running' },
    { id: 'UP32-AC-5678', driver: 'Shyam Lal', capacity: { current: 28, max: 30 }, status: 'Running' },
    { id: 'UP32-AD-8092', driver: 'Mohan Kumar', capacity: { current: 0, max: 40 }, status: 'Maintenance' },
    { id: 'UP32-AE-3456', driver: 'Suresh Gupta', capacity: { current: 40, max: 50 }, status: 'Running' },
];

const drivers = [
    { id: 'DRV001', name: 'Ram Singh', licenseNo: 'DL123456XYZ', expiry: '2025-10-15', status: 'Active' },
    { id: 'DRV002', name: 'Shyam Lal', licenseNo: 'DL654321ABC', expiry: '2024-12-20', status: 'Active' },
    { id: 'DRV003', name: 'Mohan Kumar', licenseNo: 'DL789012DEF', expiry: '2026-06-01', status: 'On Leave' },
];

const routes = [
    { id: 'R01', name: 'Route 1 - City Center', vehicleNo: 'UP32-AB-1234', stops: 12, students: 35 },
    { id: 'R02', name: 'Route 2 - Suburbs', vehicleNo: 'UP32-AC-5678', stops: 15, students: 28 },
    { id: 'R03', name: 'Route 3 - North Zone', vehicleNo: 'UP32-AE-3456', stops: 10, students: 40 },
];


export function FleetManagement() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Vehicle Management</CardTitle>
          <CardDescription>
            Comprehensive database of all vehicles with maintenance, compliance, and fuel tracking.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4 flex justify-end">
                <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Vehicle</Button>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Vehicle No.</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {vehicles.map(v => (
                        <TableRow key={v.id}>
                            <TableCell className="font-mono">{v.id}</TableCell>
                            <TableCell>{v.driver}</TableCell>
                            <TableCell>{v.capacity.current}/{v.capacity.max}</TableCell>
                            <TableCell>
                                <Badge variant={v.status === 'Running' ? 'default' : 'destructive'} className={cn({ 'bg-green-100 text-green-800': v.status === 'Running' })}>{v.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                               <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4"/></Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                        <DropdownMenuItem>Log Maintenance</DropdownMenuItem>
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
          <CardTitle>Driver Management</CardTitle>
          <CardDescription>Manage driver profiles, licenses, and performance records.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4 flex justify-end">
                <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Driver</Button>
            </div>
           <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Driver Name</TableHead>
                        <TableHead>License No.</TableHead>
                        <TableHead>License Expiry</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {drivers.map(d => (
                        <TableRow key={d.id}>
                            <TableCell className="font-medium">{d.name}</TableCell>
                            <TableCell>{d.licenseNo}</TableCell>
                            <TableCell>{d.expiry}</TableCell>
                            <TableCell><Badge variant={d.status === 'Active' ? 'default' : 'secondary'} className={cn({ 'bg-green-100 text-green-800': d.status === 'Active' })}>{d.status}</Badge></TableCell>
                             <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4"/></Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem>Edit</DropdownMenuItem>
                                        <DropdownMenuItem>View Profile</DropdownMenuItem>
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
          <CardTitle>Route Optimization</CardTitle>
          <CardDescription>Intelligent, GIS-based route planning and capacity management.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-4 flex justify-end">
                <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Route</Button>
            </div>
           <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Route Name</TableHead>
                        <TableHead>Vehicle No.</TableHead>
                        <TableHead>Stops</TableHead>
                        <TableHead>Students</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {routes.map(r => (
                        <TableRow key={r.id}>
                            <TableCell className="font-medium">{r.name}</TableCell>
                            <TableCell>{r.vehicleNo}</TableCell>
                            <TableCell>{r.stops}</TableCell>
                            <TableCell>{r.students}</TableCell>
                             <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4"/></Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem>Edit Route</DropdownMenuItem>
                                        <DropdownMenuItem>Manage Student Allocation</DropdownMenuItem>
                                        <DropdownMenuItem>Optimize Route</DropdownMenuItem>
                                    </DropdownMenuContent>
                               </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
