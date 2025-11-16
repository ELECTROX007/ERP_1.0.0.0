
"use client";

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
  FileText,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  LineChart,
  Calendar,
  Sparkles,
  ClipboardList,
  MessageSquare,
  Users
} from "lucide-react";

export function StudentSupport() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Academic Intervention Platform</CardTitle>
          <CardDescription>
            Identify and support students who need academic help.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-primary" />
                AI-Powered Identification
              </CardTitle>
              <CardDescription>
                Automatically flag students based on performance, attendance,
                and engagement data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">14 Students Identified</p>
            </CardContent>
            <CardFooter>
              <Button>View Students</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5 text-primary" />
                Intervention Plans
              </CardTitle>
              <CardDescription>
                Create and manage customized learning plans for identified
                students.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-20">
                {/* Content can go here if needed */}
            </CardContent>
            <CardFooter>
              <Button variant="outline">Manage Plans</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-primary" />
                Scheduling
              </CardTitle>
              <CardDescription>
                Schedule remedial sessions without timetable conflicts.
              </CardDescription>
            </CardHeader>
             <CardContent className="h-20">
                {/* Content can go here if needed */}
            </CardContent>
            <CardFooter>
              <Button variant="outline">View Schedule</Button>
            </CardFooter>
          </Card>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Advanced Career Counseling Suite</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start text-base py-6">
                <LineChart className="mr-4" /> Stream Recommendation Engine
            </Button>
            <Button variant="outline" className="w-full justify-start text-base py-6">
                <FlaskConical className="mr-4" /> Psychometric Testing
            </Button>
            <Button variant="outline" className="w-full justify-start text-base py-6">
                <Users className="mr-4" /> Counseling Session Management
            </Button>
            <Button variant="outline" className="w-full justify-start text-base py-6">
                <GraduationCap className="mr-4" /> University & Career Database
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Holistic Development & Wellness</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
             <Button variant="outline" className="w-full justify-start text-base py-6">
                <ClipboardList className="mr-4" /> Co-Scholastic Assessment
            </Button>
             <Button variant="outline" className="w-full justify-start text-base py-6">
                <HeartPulse className="mr-4" /> Life Skills Development
            </Button>
             <Button variant="outline" className="w-full justify-start text-base py-6">
                <MessageSquare className="mr-4" /> Wellness Check System
            </Button>
             <Button variant="outline" className="w-full justify-start text-base py-6">
                <Users className="mr-4" /> Support Service Coordination
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
