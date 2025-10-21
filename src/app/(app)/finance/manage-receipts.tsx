"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ManageReceipts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Receipts</CardTitle>
        <CardDescription>
          This is a placeholder for the receipt management section. It will contain a register of all receipts, with options to view, print, or void them.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Receipts Table Coming Soon</p>
        </div>
      </CardContent>
    </Card>
  );
}
