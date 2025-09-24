
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LeaveManagement } from "./leave-management";
import { TcManagement } from "./tc-management";
import { AlumniManagement } from "./alumni-management";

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
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger>Leave Management</AccordionTrigger>
                    <AccordionContent>
                        <LeaveManagement />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Transfer Certificate (TC) Workflow</AccordionTrigger>
                    <AccordionContent>
                        <TcManagement />
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>Alumni Management</AccordionTrigger>
                    <AccordionContent>
                        <AlumniManagement />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </CardContent>
    </Card>
  );
}
