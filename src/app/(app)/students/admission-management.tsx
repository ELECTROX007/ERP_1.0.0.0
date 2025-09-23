
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SeatManagement } from "./seat-management";
import { ApplicationTrackingTable } from "./application-tracking-table";

export function AdmissionManagement() {
    return (
        <div className="space-y-6">
            <SeatManagement />
            <Card>
                <CardHeader>
                    <CardTitle>Application Tracking</CardTitle>
                    <CardDescription>Manage the pipeline of prospective students.</CardDescription>
                </CardHeader>
                <CardContent>
                   <ApplicationTrackingTable />
                </CardContent>
            </Card>
        </div>
    )
}
