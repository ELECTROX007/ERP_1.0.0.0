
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
import {
  PlusCircle,
  User,
  GitBranch,
  CheckCircle,
  FileText,
  Video,
  Star,
} from "lucide-react";

const trainingData = [
  {
    title: "AI In Education",
    date: "2023-12-10",
    registered: "25/30",
    status: "Upcoming",
  },
  {
    title: "Classroom Management Techniques",
    date: "2023-11-25",
    registered: "28/30",
    status: "Completed",
  },
];

export function TeacherDevelopment() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Comprehensive Training Management</CardTitle>
          <CardDescription>
            Plan, manage, and track professional development workshops and
            seminars.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Workshop Title</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trainingData.map((training) => (
                <TableRow key={training.title}>
                  <TableCell className="font-medium">
                    {training.title}
                  </TableCell>
                  <TableCell>{training.date}</TableCell>
                  <TableCell>{training.registered}</TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        training.status === "Upcoming"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      )}
                    >
                      {training.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
          <Button>
            <PlusCircle className="mr-2" /> Schedule New Training
          </Button>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Skills & Competency Repository</CardTitle>
            <CardDescription>
              Manage teacher qualifications, skills, and professional growth.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start text-base py-6">
              <User className="mr-4" /> Teacher Profiles
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-base py-6"
            >
              <GitBranch className="mr-4" /> Competency Mapping
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-base py-6"
            >
              <CheckCircle className="mr-4" /> Certification & Compliance
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Performance Support System</CardTitle>
            <CardDescription>
              Provide just-in-time resources and foster collaboration.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start text-base py-6">
              <FileText className="mr-4" /> Just-in-Time Resources
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-base py-6"
            >
              <Video className="mr-4" /> Peer Observation Videos
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-base py-6"
            >
              <Star className="mr-4" /> Best Practice Sharing
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
