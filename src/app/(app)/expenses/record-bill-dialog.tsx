
"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { PlusCircle, Trash2, CalendarIcon, Loader2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const lineItemSchema = z.object({
  description: z.string().min(1, "Required."),
  amount: z.coerce.number().min(1, "Must be > 0."),
});

const billSchema = z.object({
  vendor: z.string().min(1, "Vendor is required."),
  billNumber: z.string().min(1, "Bill number is required."),
  billDate: z.date({ required_error: "Bill date is required."}),
  dueDate: z.date({ required_error: "Due date is required."}),
  items: z.array(lineItemSchema).min(1, "At least one item is required."),
  file: z.any().optional(),
});

type BillFormValues = z.infer<typeof billSchema>;

export function RecordBillDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm<BillFormValues>({
    resolver: zodResolver(billSchema),
    defaultValues: { items: [{ description: "", amount: 0 }] },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const onSubmit = async (data: BillFormValues) => {
    console.log(data);
    toast({ title: "Bill Recorded", description: "The bill has been saved and is pending approval." });
    setIsOpen(false);
    form.reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button><PlusCircle className="mr-2 h-4 w-4" /> Record Bill</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Record a New Bill</DialogTitle>
          <DialogDescription>Enter the details from the vendor invoice.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="vendor" render={({ field }) => ( <FormItem><FormLabel>Vendor</FormLabel><FormControl><Input {...field}/></FormControl><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="billNumber" render={({ field }) => ( <FormItem><FormLabel>Bill Number</FormLabel><FormControl><Input {...field}/></FormControl><FormMessage /></FormItem> )}/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="billDate" render={({ field }) => ( <FormItem className="flex flex-col"><FormLabel>Bill Date</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>{field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}<CalendarIcon className="ml-auto h-4 w-4 opacity-50" /></Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} /></PopoverContent></Popover><FormMessage /></FormItem> )}/>
              <FormField control={form.control} name="dueDate" render={({ field }) => ( <FormItem className="flex flex-col"><FormLabel>Due Date</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>{field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}<CalendarIcon className="ml-auto h-4 w-4 opacity-50" /></Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} /></PopoverContent></Popover><FormMessage /></FormItem> )}/>
            </div>
            <div>
              <FormLabel>Line Items</FormLabel>
              <div className="space-y-2 mt-2">
                {fields.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-start">
                    <div className="col-span-7"><FormField control={form.control} name={`items.${index}.description`} render={({field}) => <Input placeholder="Item description" {...field}/> } /></div>
                    <div className="col-span-4"><FormField control={form.control} name={`items.${index}.amount`} render={({field}) => <Input type="number" placeholder="Amount" {...field}/> } /></div>
                    <div className="col-span-1"><Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}><Trash2 className="h-4 w-4 text-destructive"/></Button></div>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => append({ description: "", amount: 0 })}><PlusCircle className="mr-2"/> Add Line</Button>
              </div>
            </div>
            <FormField control={form.control} name="file" render={({ field }) => ( <FormItem><FormLabel>Attach Invoice (PDF, JPG, PNG)</FormLabel><FormControl><Input type="file" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <DialogFooter>
                <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                <Button type="submit" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>} Submit for Approval</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
