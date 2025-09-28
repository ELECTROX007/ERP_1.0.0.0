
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
import { PlusCircle } from "lucide-react";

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

export function ResourceManagement() {
  return (
    <div className="space-y-6">
      <Card>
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
                        "bg-blue-100 text-blue-800":
                          resource.status === "Available",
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
            <CardDescription>Book resources for classes, events, or other activities.</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">Resource booking functionality will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
