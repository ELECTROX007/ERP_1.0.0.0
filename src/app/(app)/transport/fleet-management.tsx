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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PlusCircle, Bus, Route, Users, Wrench } from "lucide-react";

const kpiData = [
  { title: "Total Vehicles", value: "24", description: "Buses and vans", icon: <Bus /> },
  { title: "Total Routes", value: "18", description: "Covering the entire city", icon: <Route /> },
  { title: "Students Using Transport", value: "782", description: "~52% of total students", icon: <Users /> },
  { title: "In Maintenance", value: "2", description: "Vehicles under repair", icon: <Wrench /> },
];

const vehicleData = [
    { id: 'UP32-AB-1234', driver: 'Ram Singh', capacity: { current: 35, max: 40 }, status: 'Running' },
    { id: 'UP32-AC-5678', driver: 'Shyam Lal', capacity: { current: 28, max: 30 }, status: 'Running' },
    { id: 'UP32-AD-8912', driver: 'Mohan Kumar', capacity: { current: 0, max: 40 }, status: 'Maintenance' },
    { id: 'UP32-AE-3456', driver: 'Suresh Gupta', capacity: { current: 48, max: 50 }, status: 'Running' },
];

const driverData = [
    { id: 1, name: 'Ram Singh', licenseNo: 'DL123456XYZ', expiry: '2025-10-15', status: 'Active' },
    { id: 2, name: 'Shyam Lal', licenseNo: 'DL654321ABC', expiry: '2024-12-20', status: 'Active' },
    { id: 3, name: 'Mohan Kumar', licenseNo: 'DL789012DEF', expiry: '2026-06-01', status: 'On Leave' },
];

const routeData = [
    { id: 1, name: 'Route 1 - City Center', vehicleNo: 'UP32-AB-1234', stops: 12, students: 35 },
    { id: 2, name: 'Route 2 - Suburbs', vehicleNo: 'UP32-AC-5678', stops: 15, students: 28 },
    { id: 3, name: 'Route 3 - North Zone', vehicleNo: 'UP32-AE-3456', stops: 10, students: 48 },
]

export function FleetManagement() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <div className="text-muted-foreground">{kpi.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">{kpi.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Vehicle Management</CardTitle>
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Vehicle</Button>
          </div>
          <CardDescription>Comprehensive database of all vehicles with maintenance, compliance, and fuel tracking.</CardDescription>
        </CardHeader>
        <CardContent>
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
              {vehicleData.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-mono">{vehicle.id}</TableCell>
                  <TableCell>{vehicle.driver}</TableCell>
                  <TableCell>{vehicle.capacity.current} / {vehicle.capacity.max}</TableCell>
                  <TableCell>
                    <Badge variant={vehicle.status === 'Running' ? 'secondary' : 'outline'} className={vehicle.status === 'Running' ? 'bg-green-100 text-green-800' : ''}>
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent><DropdownMenuItem>View Details</DropdownMenuItem></DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Driver Management</CardTitle>
              <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Driver</Button>
            </div>
            <CardDescription>Manage driver profiles, licenses, and performance records.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Driver Name</TableHead>
                  <TableHead>License No.</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {driverData.map((driver) => (
                  <TableRow key={driver.id}>
                    <TableCell>{driver.name}</TableCell>
                    <TableCell className="font-mono">{driver.licenseNo}</TableCell>
                    <TableCell>
                      <Badge variant={driver.status === 'Active' ? 'secondary' : 'outline'} className={driver.status === 'Active' ? 'bg-green-100 text-green-800' : ''}>
                        {driver.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent><DropdownMenuItem>View Profile</DropdownMenuItem></DropdownMenuContent>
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
            <div className="flex justify-between items-center">
              <CardTitle>Route Optimization</CardTitle>
              <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Route</Button>
            </div>
            <CardDescription>Intelligent, GIS-based route planning and capacity management.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route Name</TableHead>
                  <TableHead>Stops</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routeData.map((route) => (
                  <TableRow key={route.id}>
                    <TableCell>{route.name}</TableCell>
                    <TableCell>{route.stops}</TableCell>
                    <TableCell>{route.students}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>View/Edit Route</DropdownMenuItem>
                            <DropdownMenuItem>Manage Student Allocation</DropdownMenuItem>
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
    </div>
  );
}
