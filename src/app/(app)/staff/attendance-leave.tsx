
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DailyStaffAttendance } from "./daily-staff-attendance";
import { LeaveManagement } from "./leave/leave-management";

export function StaffAttendanceLeave() {
  return (
    <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
        <AccordionItem value="item-1">
            <AccordionTrigger>Daily Attendance Register</AccordionTrigger>
            <AccordionContent className="p-1">
                <DailyStaffAttendance />
            </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
            <AccordionTrigger>Leave Management</AccordionTrigger>
            <AccordionContent className="p-1">
                <LeaveManagement />
            </AccordionContent>
        </AccordionItem>
    </Accordion>
  );
}
