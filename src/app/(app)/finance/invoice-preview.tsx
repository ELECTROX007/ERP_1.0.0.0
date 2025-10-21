
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { InvoiceFormValues } from "./create-invoice";

type InvoicePreviewProps = {
  formData: InvoiceFormValues;
};

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount);
};


export function InvoicePreview({ formData }: InvoicePreviewProps) {
  const { student, invoiceDate, dueDate, items } = formData;

  const totalAmount = items?.reduce((acc, item) => acc + (item.amount || 0), 0) || 0;
  const totalDiscount = items?.reduce((acc, item) => acc + (item.discount || 0), 0) || 0;
  const grandTotal = totalAmount - totalDiscount;

  return (
    <Card className="sticky top-24">
      <CardHeader className="bg-muted/30">
        <CardTitle>Invoice Preview</CardTitle>
      </CardHeader>
      <CardContent className="p-6 text-sm">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-base">EduCentral High</h3>
              <p className="text-muted-foreground">123 Education Ln, Knowledge City</p>
            </div>
            <h2 className="text-2xl font-bold text-primary tracking-tight">INVOICE</h2>
          </div>

          <Separator />
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-semibold text-muted-foreground">Bill To:</p>
              <p className="font-medium">{student?.fatherName || "Parent Name"}</p>
              <p>{student?.firstName || "Student"} {student?.lastName || "Name"} ({student?.id || "S-00123"})</p>
              <p>Class {student?.grade || "9"} {student?.section || "B"}</p>
            </div>
            <div className="text-right">
              <p><span className="font-semibold text-muted-foreground">Invoice #:</span> INV-00128</p>
              <p><span className="font-semibold text-muted-foreground">Date:</span> {format(invoiceDate || new Date(), 'yyyy-MM-dd')}</p>
              <p><span className="font-semibold text-muted-foreground">Due Date:</span> {format(dueDate || new Date(), 'yyyy-MM-dd')}</p>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-4 font-semibold">
                <div className="col-span-2">Description</div>
                <div className="text-right">Amount</div>
            </div>
            {items?.map((item, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 border-b pb-2">
                    <div className="col-span-2">{item.description || "Fee Item"}</div>
                    <div className="text-right">{formatCurrency(item.amount || 0)}</div>
                </div>
            ))}
             <div className="grid grid-cols-3 gap-4 pt-2 font-medium">
                <div className="col-span-2 text-right">Subtotal</div>
                <div className="text-right">{formatCurrency(totalAmount)}</div>
            </div>
            {totalDiscount > 0 && (
                <div className="grid grid-cols-3 gap-4 font-medium text-muted-foreground">
                    <div className="col-span-2 text-right">Discount</div>
                    <div className="text-right">-{formatCurrency(totalDiscount)}</div>
                </div>
            )}
            <div className="grid grid-cols-3 gap-4 pt-2 font-bold text-lg border-t mt-2">
                <div className="col-span-2 text-right">Total</div>
                <div className="text-right">{formatCurrency(grandTotal)}</div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/30 p-4">
        <div className="text-xs text-muted-foreground space-y-1">
            <p className="font-semibold">Payment Instructions:</p>
            <p>Please pay by the due date. Late fees of ₹100 per day will be applicable.</p>
        </div>
      </CardFooter>
    </Card>
  );
}

    