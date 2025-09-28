
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { cn } from "@/lib/utils";
import { PlusCircle, Calendar as CalendarIcon } from "lucide-react";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

type Resource = {
  name: string;
  type: string;
  capacity: number;
  status: "In Use" | "Available" | "Booked";
  currentUser: string;
};

const resources: Resource[] = [
  {
    name: "Physics Lab 1",
    type: "Science Lab",
    capacity: 30,
    status: "In Use",
    currentUser: "Class 11 Science A",
  },
  {
    name: "Computer Lab",
    type: "Computer Lab",
    capacity: 40,
    status: "Available",
    currentUser: "-",
  },
  {
    name: "Auditorium",
    type: "Hall",
    capacity: 250,
    status: "Booked",
    currentUser: "Annual Day Practice",
  },
  {
    name: "Sports Field",
    type: "Sports Facility",
    capacity: 100,
    status: "Available",
    currentUser: "-",
  },
    {
    name: "Art Room",
    type: "Specialized Room",
    capacity: 35,
    status: "Available",
    currentUser: "-",
  },
];

const sampleBookings = {
    '2025-09-28': [{
        id: '1',
        resource: 'Auditorium',
        description: 'Booked from 2:00 PM to 4:00 PM for Debate Club.'
    }]
}


export function ResourceManagement() {
  const [date, setDate] = useState<Date>(new Date('2025-09-28'));
  const formattedDate = format(date, 'yyyy-MM-dd');
  const bookingsForDate = sampleBookings[formattedDate as keyof typeof sampleBookings] || [];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Resource Allocation & Status</CardTitle>
          <CardDescription>
            Manage classrooms, labs, and other school facilities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Current User</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((resource) => (
                <TableRow key={resource.name}>
                  <TableCell className="font-medium">{resource.name}</TableCell>
                  <TableCell>{resource.type}</TableCell>
                  <TableCell>{resource.capacity}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        resource.status === "Available"
                          ? "default"
                          : "secondary"
                      }
                      className={cn({
                        "bg-green-100 text-green-800":
                          resource.status === "Available",
                        "bg-yellow-100 text-yellow-800":
                            resource.status === "In Use",
                        "bg-blue-100 text-blue-800":
                            resource.status === "Booked",
                      })}
                    >
                      {resource.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{resource.currentUser}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="justify-between">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Resource
            </Button>
            <Button variant="outline">
                View Utilization Reports
            </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Resource Booking</CardTitle>
            <CardDescription>Book resources for special events or classes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <p className="text-sm font-medium mb-2">View Bookings For:</p>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(newDate) => newDate && setDate(newDate)}
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
            </div>
            
            <div className="space-y-4">
                {bookingsForDate.length > 0 ? (
                    bookingsForDate.map(booking => (
                        <div key={booking.id} className="p-4 border rounded-lg">
                            <h4 className="font-semibold">{booking.resource}</h4>
                            <p className="text-sm text-muted-foreground">{booking.description}</p>
                        </div>
                    ))
                ) : (
                    <div className="p-4 text-center text-sm text-muted-foreground border rounded-lg">
                        No bookings for this date.
                    </div>
                )}
            </div>

        </CardContent>
        <CardFooter>
            <Button className="w-full">Create New Booking</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
