
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreateSingleInvoice } from "./create-single-invoice";
import { InvoicePreview } from "./invoice-preview";
import { Student } from "@/lib/placeholder-data";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const invoiceItemSchema = z.object({
  description: z.string().min(1, "Description is required."),
  amount: z.coerce.number().min(0, "Amount must be positive."),
  discount: z.coerce.number().min(0, "Discount cannot be negative.").optional(),
});

export const invoiceSchema = z.object({
  student: z.custom<Student>().refine(val => val, { message: "Student is required." }),
  invoiceDate: z.date(),
  dueDate: z.date(),
  items: z.array(invoiceItemSchema).min(1, "At least one item is required."),
});

export type InvoiceFormValues = z.infer<typeof invoiceSchema>;

export function CreateInvoice() {
  const [activeTab, setActiveTab] = useState("single");
  
  const form = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      invoiceDate: new Date(),
      dueDate: new Date(new Date().setDate(new Date().getDate() + 15)),
      items: [{ description: "Q3 Tuition Fee", amount: 12500, discount: 0 }],
    },
  });

  const watchedValues = useWatch({ control: form.control });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Create & Send Invoices</CardTitle>
            <CardDescription>
              Generate and distribute single or bulk invoices. All invoices will be available in the parent portal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="single">Single Invoice</TabsTrigger>
                <TabsTrigger value="bulk">Bulk Invoice</TabsTrigger>
              </TabsList>
              <TabsContent value="single">
                <CreateSingleInvoice form={form as any} />
              </TabsContent>
              <TabsContent value="bulk">
                <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed mt-4">
                  <p className="text-muted-foreground">Bulk Invoice Generation Coming Soon</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <InvoicePreview formData={watchedValues as InvoiceFormValues} />
      </div>
    </div>
  );
}

    