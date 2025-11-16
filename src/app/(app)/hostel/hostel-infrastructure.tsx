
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
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  BedDouble,
  Bed,
  Users,
  PlusCircle,
  TrendingUp,
  BarChart,
  ClipboardList,
  Wrench,
  Zap,
  Building,
} from "lucide-react";
import { cn } from "@/lib/utils";

const kpiData = [
  {
    title: "Total Rooms",
    value: "150",
    description: "in 3 hostel blocks",
    icon: <Home className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Total Beds",
    value: "550",
    description: "Across all rooms",
    icon: <BedDouble className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Occupied Beds",
    value: "480",
    description: "87% occupancy rate",
    icon: <Bed className="h-4 w-4 text-muted-foreground" />,
  },
  {
    title: "Available Beds",
    value: "70",
    description: "13% available",
    icon: <Users className="h-4 w-4 text-muted-foreground" />,
    isPositive: true,
  },
];

const roomData = [
  { roomNo: "101", type: "AC", occupancy: { current: 4, max: 4 }, condition: "Good" },
  { roomNo: "102", type: "AC", occupancy: { current: 3, max: 4 }, condition: "Good" },
  { roomNo: "103", type: "Non-AC", occupancy: { current: 4, max: 4 }, condition: "Needs Painting" },
  { roomNo: "104", type: "AC", occupancy: { current: 1, max: 2 }, condition: "Good" },
  { roomNo: "201", type: "Non-AC", occupancy: { current: 2, max: 4 }, condition: "Good" },
  { roomNo: "202", type: "AC", occupancy: { current: 2, max: 2 }, condition: "AC Maintenance Due" },
];

export function HostelInfrastructure() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              {kpi.icon}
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
          <CardTitle>Room & Bed Management System</CardTitle>
          <CardDescription>
            Advanced catalog with maintenance, amenity tracking, and intelligent allocation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room No.</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Occupancy</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead className="text-right">Availability</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roomData.map((room) => {
                const occupancyPercentage = (room.occupancy.current / room.occupancy.max) * 100;
                const isFull = room.occupancy.current === room.occupancy.max;
                return (
                  <TableRow key={room.roomNo}>
                    <TableCell className="font-medium">{room.roomNo}</TableCell>
                    <TableCell>{room.type}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span>{room.occupancy.current}/{room.occupancy.max}</span>
                        <Progress value={occupancyPercentage} className="w-24" />
                      </div>
                    </TableCell>
                    <TableCell>{room.condition}</TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={isFull ? "destructive" : "default"}
                        className={cn(!isFull && "bg-green-100 text-green-800")}
                      >
                        {isFull ? "Full" : "Available"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
        <CardHeader>
          <div className="flex gap-2">
            <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Room</Button>
            <Button variant="outline">Manage Allocations</Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Resource Allocation System</CardTitle>
            <CardDescription>
              Manage housekeeping, maintenance, and utility consumption.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Button variant="outline" className="flex-col h-20"><ClipboardList className="mb-1"/>Housekeeping</Button>
            <Button variant="outline" className="flex-col h-20"><Wrench className="mb-1"/>Maintenance</Button>
            <Button variant="outline" className="flex-col h-20"><Zap className="mb-1"/>Utilities</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Hostel Capacity Analytics</CardTitle>
            <CardDescription>
              Analyze occupancy trends and plan for future capacity needs.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Button variant="outline" className="flex-col h-20"><BarChart className="mb-1"/>Live Dashboard</Button>
            <Button variant="outline" className="flex-col h-20"><TrendingUp className="mb-1"/>Trend Analysis</Button>
            <Button variant="outline" className="flex-col h-20"><Building className="mb-1"/>Capacity Planning</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
