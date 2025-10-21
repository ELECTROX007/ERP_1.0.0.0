"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CreateInvoice() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Invoice</CardTitle>
        <CardDescription>
          This is a placeholder for the invoice generation section. It will allow for both bulk and single invoice creation for students based on their assigned fee structures.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
          <p className="text-muted-foreground">Invoice Creation Form Coming Soon</p>
        </div>
      </CardContent>
    </Card>
  );
}
