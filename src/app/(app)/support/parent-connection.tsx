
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
import { Search, MessageSquare, HeartPulse } from "lucide-react";

export function ParentConnection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Advanced Parent Connection Platform</CardTitle>
          <CardDescription>
            A single, unified portal for all parent-school interactions.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Search className="h-5 w-5 text-primary" />
                Unified Dashboard
              </CardTitle>
              <CardDescription>
                A single view for academics, fees, behavior, and communication for all children.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button className="w-full">Preview Parent Portal</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageSquare className="h-5 w-5 text-primary" />
                Interactive Communication
              </CardTitle>
              <CardDescription>
                Direct messaging, conference scheduling, and emergency alerts.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="outline" className="w-full">Go to Messaging Module</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <HeartPulse className="h-5 w-5 text-primary" />
                Learning Partnership Tools
              </CardTitle>
              <CardDescription>
                Access to curriculum, homework help, and learning analytics.
              </CardDescription>
            </CardHeader>
             <CardFooter>
              <Button variant="outline" className="w-full">Manage Parent Resources</Button>
            </CardFooter>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
