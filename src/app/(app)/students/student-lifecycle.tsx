
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LeaveManagement } from "./leave/leave-management";
import { TcManagement } from "./tc/tc-management";
import { AlumniManagement } from "./alumni/alumni-management";

export function StudentLifecycle() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Student Lifecycle Management</CardTitle>
            <CardDescription>
                Manage key administrative processes from student leave to alumni engagement.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                <AccordionItem value="item-1">
                    <AccordionTrigger>Leave Management</AccordionTrigger>
                    <AccordionContent className="p-1">
                        <LeaveManagement />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Transfer Certificate (TC) Workflow</AccordionTrigger>
                    <AccordionContent className="p-1">
                        <TcManagement />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>Alumni Management</AccordionTrigger>
                    <AccordionContent className="p-1">
                        <AlumniManagement />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </CardContent>
    </Card>
  );
}
