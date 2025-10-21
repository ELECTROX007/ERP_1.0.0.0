
"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, PlusCircle, Search, Trash2, ChevronDown } from "lucide-react";
import { InvoiceFormValues } from "./create-invoice";
import { useApp } from "@/context/app-context";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function CreateSingleInvoice({ form }: { form: any }) {
  const { students } = useApp();

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const onSubmit = (data: InvoiceFormValues) => {
    // This will be handled by the parent component
    console.log("Submitting from single invoice", data);
  };

  return (
    <Card className="mt-4 border-none shadow-none">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="text-lg">Create Single Invoice</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="student"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Student</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "w-full justify-between font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value
                            ? `${field.value.firstName} ${field.value.lastName} (${field.value.id})`
                            : "Search Student by Name or ID..."}
                          <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                      <Command>
                        <CommandInput placeholder="Search student..." />
                        <CommandEmpty>No student found.</CommandEmpty>
                        <CommandGroup>
                          {students.map((student) => (
                            <CommandItem
                              value={`${student.firstName} ${student.lastName}`}
                              key={student.id}
                              onSelect={() => {
                                form.setValue("student", student);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  field.value?.id === student.id ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {student.firstName} {student.lastName} (Grade {student.grade})
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
               <FormField control={form.control} name="invoiceDate" render={({ field }) => ( <FormItem className="flex flex-col"><FormLabel>Invoice Date</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>{field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}<CalendarIcon className="ml-auto h-4 w-4 opacity-50" /></Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem> )} />
               <FormField control={form.control} name="dueDate" render={({ field }) => ( <FormItem className="flex flex-col"><FormLabel>Due Date</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>{field.value ? (format(field.value, "PPP")) : (<span>Pick a date</span>)}<CalendarIcon className="ml-auto h-4 w-4 opacity-50" /></Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem> )} />
            </div>

            <div className="space-y-2">
                <div className="grid grid-cols-12 gap-x-4">
                    <FormLabel className="col-span-6">Description</FormLabel>
                    <FormLabel className="col-span-2">Amount</FormLabel>
                    <FormLabel className="col-span-2">Discount</FormLabel>
                    <FormLabel className="col-span-2 text-right">Actions</FormLabel>
                </div>
                {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-12 gap-x-4 items-start">
                        <div className="col-span-6"><FormField control={form.control} name={`items.${index}.description`} render={({ field }) => <Input {...field} placeholder="e.g., Q3 Tuition Fee"/>} /></div>
                        <div className="col-span-2"><FormField control={form.control} name={`items.${index}.amount`} render={({ field }) => <Input type="number" {...field} placeholder="0"/>} /></div>
                        <div className="col-span-2"><FormField control={form.control} name={`items.${index}.discount`} render={({ field }) => <Input type="number" {...field} placeholder="0"/>} /></div>
                        <div className="col-span-2 flex justify-end">
                            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                         <div className="col-span-12"><FormMessage>{form.formState.errors.items?.[index]?.description?.message || form.formState.errors.items?.[index]?.amount?.message}</FormMessage></div>
                    </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => append({ description: "", amount: 0, discount: 0 })}><PlusCircle className="mr-2"/> Add Item</Button>
            </div>
            
            <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="secondary">Save as Draft</Button>
                <div className="flex rounded-md border">
                    <Button type="submit" className="rounded-r-none border-r">Generate Invoice</Button>
                    <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="default" size="icon" className="rounded-l-none w-8"><ChevronDown /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Generate & Send</DropdownMenuItem>
                    </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

    