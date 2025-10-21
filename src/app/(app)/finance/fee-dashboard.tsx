"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FeeDashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Dashboard</CardTitle>
        <CardDescription>
          This is a placeholder for the financial dashboard. It will provide a live overview of the school's financial health, including total fees due, collections, and outstanding amounts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Dashboard Content Coming Soon</p>
        </div>
      </CardContent>
    </Card>
  );
}
