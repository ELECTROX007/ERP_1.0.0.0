
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function SpecializedSupport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Specialized Support Modules</CardTitle>
        <CardDescription>
          Manage SEN support, university prep, and crisis intervention.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Special Educational Needs (SEN)</CardTitle>
                <CardDescription>
                    Manage Individualized Education Plans (IEPs) and coordinate with therapists.
                </CardDescription>
            </CardHeader>
            <CardFooter>
                <Button className="w-full">Open SEN Dashboard</Button>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>University &amp; Career Prep</CardTitle>
                <CardDescription>
                    Track college applications, manage recommendation letters, and provide resources.
                </CardDescription>
            </CardHeader>
            <CardFooter>
                <Button variant="outline" className="w-full">Open Prep Dashboard</Button>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Crisis &amp; Intervention</CardTitle>
                <CardDescription>
                    Use early warning systems and manage cases with secure documentation.
                </CardDescription>
            </CardHeader>
            <CardFooter>
                <Button variant="outline" className="w-full">Open Intervention Dashboard</Button>
            </CardFooter>
        </Card>
      </CardContent>
    </Card>
  );
}
