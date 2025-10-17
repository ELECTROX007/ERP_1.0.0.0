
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
  DialogClose,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, CalendarIcon, Trash2, FolderKanban } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { useApp } from "@/context/app-context";
import { ManagePortfolioTemplatesDialog } from "./manage-portfolio-templates-dialog";

const portfolioSectionSchema = z.object({
  id: z.string(),
  label: z.string(),
  checked: z.boolean().default(true),
});

const customSectionSchema = z.object({
    value: z.string().min(2, "Section name must be at least 2 characters."),
});

const portfolioSchema = z.object({
  title: z.string().min(3, "Portfolio title must be at least 3 characters long."),
  description: z.string().optional(),
  class: z.string().min(1, "Class is required."),
  dueDate: z.date({ required_error: "Due date is required." }),
  sections: z.array(portfolioSectionSchema),
  customSections: z.array(customSectionSchema),
});

type PortfolioFormValues = z.infer<typeof portfolioSchema>;

export function CreatePortfolioDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);
  const { toast } = useToast();
  const { addPortfolio } = useApp();

  const form = useForm<PortfolioFormValues>({
    resolver: zodResolver(portfolioSchema),
    defaultValues: {
      title: "",
      description: "",
      class: "",
      sections: [
        { id: "lab_reports", label: "Lab Reports", checked: true },
        { id: "project_work", label: "Project Work", checked: true },
        { id: "self_reflection", label: "Self-Reflection", checked: true },
      ],
      customSections: [],
    },
  });

  const { fields: customFields, append, remove } = useFieldArray({
    control: form.control,
    name: "customSections",
  });

  const onSubmit = async (data: PortfolioFormValues) => {
    try {
      const selectedSections = data.sections
        .filter(s => s.checked)
        .map(s => ({ id: s.id, name: s.label, type: 'standard', submissions: [] }));
      
      const customSections = data.customSections.map(cs => ({
        id: cs.value.toLowerCase().replace(/ /g, '_'),
        name: cs.value,
        type: 'custom',
        submissions: []
      }));
      
      const portfolioData = {
        title: data.title,
        description: data.description,
        grade: parseInt(data.class.split(' ')[1]),
        dueDate: data.dueDate.toISOString().split('T')[0],
        sections: [...selectedSections, ...customSections],
      };

      await addPortfolio(portfolioData);
      
      toast({
        title: "Portfolio Template Saved!",
        description: `The portfolio template "${data.title}" has been created.`,
      });
      setIsOpen(false);
      form.reset();
    } catch (error) {
      toast({ variant: 'destructive', title: "Error", description: "Failed to create portfolio template."})
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Portfolio Template
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Portfolio Template</DialogTitle>
            <DialogDescription>
              Define the structure for a new portfolio. This can then be assigned to students.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Template Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Grade 9 Science Portfolio" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Instructions for students..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                  <FormField
                      control={form.control}
                      name="class"
                      render={({ field }) => (
                          <FormItem>
                              <FormLabel>Class</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                      <SelectTrigger><SelectValue placeholder="Select Class" /></SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                      {Array.from({length: 12}, (_, i) => i + 1).map(grade => (
                                          <SelectItem key={grade} value={`Grade ${grade}`}>Grade {grade}</SelectItem>
                                      ))}
                                  </SelectContent>
                              </Select>
                              <FormMessage />
                          </FormItem>
                      )}
                  />
                  <FormField
                      control={form.control}
                      name="dueDate"
                      render={({ field }) => (
                          <FormItem className="flex flex-col">
                          <FormLabel>Due Date</FormLabel>
                          <Popover>
                              <PopoverTrigger asChild>
                              <FormControl>
                                  <Button variant={"outline"} className={cn( "w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground" )}>
                                  {field.value ? ( format(field.value, "PPP") ) : ( <span>dd/mm/yyyy</span> )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                              </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                              <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date()} initialFocus />
                              </PopoverContent>
                          </Popover>
                          <FormMessage />
                          </FormItem>
                      )}
                  />
              </div>
              
              <div className="space-y-2">
                  <FormLabel>Portfolio Sections</FormLabel>
                  <div className="space-y-2">
                      {form.getValues('sections').map((section, index) => (
                          <FormField
                              key={section.id}
                              control={form.control}
                              name={`sections.${index}.checked`}
                              render={({ field }) => (
                                  <FormItem className="flex items-center gap-2 space-y-0">
                                      <FormControl>
                                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                      </FormControl>
                                      <FormLabel className="font-normal">{section.label}</FormLabel>
                                  </FormItem>
                              )}
                          />
                      ))}
                      {customFields.map((field, index) => (
                          <div key={field.id} className="flex items-center gap-2">
                              <FormField
                                  control={form.control}
                                  name={`customSections.${index}.value`}
                                  render={({ field }) => (
                                      <FormItem className="flex-1">
                                          <FormControl>
                                              <Input {...field} placeholder="Custom section name..."/>
                                          </FormControl>
                                          <FormMessage />
                                      </FormItem>
                                  )}
                              />
                              <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                  <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                          </div>
                      ))}
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={() => append({ value: "" })}>
                      <PlusCircle className="mr-2 h-4 w-4"/> Add Custom Section
                  </Button>
              </div>

              <DialogFooter>
                <div className="w-full flex justify-between">
                    <Button type="button" variant="outline" onClick={() => { setIsOpen(false); setIsManageOpen(true); }}>
                        <FolderKanban className="mr-2 h-4 w-4" /> Manage Templates
                    </Button>
                    <div className="flex gap-2">
                        <DialogClose asChild>
                            <Button type="button" variant="secondary">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Create Template
                        </Button>
                    </div>
                </div>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <ManagePortfolioTemplatesDialog isOpen={isManageOpen} onOpenChange={setIsManageOpen} />
    </>
  );
}
