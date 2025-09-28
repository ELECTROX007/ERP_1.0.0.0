
"use client";

import { useState, useMemo } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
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
import { useToast } from "@/hooks/use-toast";
import { Loader2, PlusCircle, Trash2, Bot, FileText } from "lucide-react";
import { Timetable, TimetableSlot } from "@/lib/placeholder-data";
import { useApp } from "@/context/app-context";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const slotSchema = z.object({
  subject: z.string().min(1, "Subject is required."),
  teacher: z.string().min(1, "Teacher is required."),
  room: z.string().min(1, "Room is required."),
});

const activitySchema = z.object({ activity: z.string() });
const daySlotSchema = z.union([slotSchema, activitySchema]);

const daySchema = z.array(daySlotSchema);

const timetableSchema = z.object({
  academicSeason: z.string().min(1, "Academic Season is required."),
  term: z.string().min(1, "Term is required."),
  grade: z.string().min(1, "Grade is required."),
  section: z.string().min(1, "Section is required"),
  timeSlots: z.array(z.string().min(1, "Time slot cannot be empty.")).min(1, "At least one time slot is required."),
  schedule: z.object({
    Monday: daySchema,
    Tuesday: daySchema,
    Wednesday: daySchema,
    Thursday: daySchema,
    Friday: daySchema,
  }),
});

type TimetableFormValues = z.infer<typeof timetableSchema>;
type DayName = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
const days: DayName[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const defaultTimeSlots = [
    "07:15-07:30", "07:30-08:00", "08:00-08:10", "08:10-08:50", "08:50-09:30",
    "09:30-09:40", "09:40-10:20", "10:20-11:00", "11:00-11:30", "11:30-12:10",
    "12:10-12:50", "12:50-13:30", "13:30-14:10"
];

const activities: { [key: string]: string } = {
    "07:15-07:30": "Reporting",
    "07:30-08:00": "Assembly",
    "08:00-08:10": "Registration",
    "09:30-09:40": "Mini Break",
    "11:00-11:30": "Lunch Break"
};

const createDefaultSchedule = (timeSlots: string[]) => {
    const emptySlot = { subject: "", teacher: "", room: "" };

    const schedule: any = {};
    days.forEach(day => {
        schedule[day] = timeSlots.map(time => {
            if (activities[time]) {
                return { activity: activities[time] };
            }
            return emptySlot;
        });
    });
    return schedule;
};


type AddTimetableDialogProps = {
  onSave: (id: string, data: Pick<Timetable, 'schedule' | 'timeSlots'>) => Promise<void>;
};

export function AddTimetableDialog({ onSave }: AddTimetableDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const { staff, subjects, timetables, updateAllTimetables } = useApp();

  const form = useForm<TimetableFormValues>({
    resolver: zodResolver(timetableSchema),
    defaultValues: {
      academicSeason: "2024-25",
      term: "1",
      grade: "",
      section: "",
      timeSlots: [...defaultTimeSlots],
      schedule: createDefaultSchedule(defaultTimeSlots),
    },
  });

  const { fields: timeSlotFields, append, remove } = useFieldArray({
    control: form.control,
    name: "timeSlots",
  });
  
  const timeSlots = form.watch("timeSlots");
  const selectedGrade = form.watch("grade");

  const handleAutogenerateCurrentGrade = () => {
    if (!selectedGrade) {
      toast({ variant: "destructive", title: "Error", description: "Please select a grade first." });
      return;
    }
    if (subjects.length === 0 || staff.length === 0) {
      toast({ variant: "destructive", title: "Error", description: "No subjects or staff available to generate a timetable." });
      return;
    }

    setIsGenerating(true);
    try {
      days.forEach(day => {
        timeSlots.forEach((time, index) => {
          if (!activities[time]) {
            const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
            const randomTeacher = staff[Math.floor(Math.random() * staff.length)];
            const randomRoom = `Room ${100 + Math.floor(Math.random() * 20)}`;
            
            form.setValue(`schedule.${day}.${index}`, {
              subject: randomSubject.name,
              teacher: randomTeacher.name,
              room: randomRoom,
            });
          }
        });
      });
      toast({ title: "Success", description: `Timetable form for Grade ${selectedGrade} has been randomly filled.` });
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to fill timetable." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateAll = async () => {
    setIsGenerating(true);
    try {
        const allGrades = Array.from({ length: 12 }, (_, i) => String(i + 1));
        const allSections = ["A", "B", "C"];
        const allSeasons = ["2024-25", "2025-26", "2026-27"];
        const allTerms = ["1", "2"];

        for (const season of allSeasons) {
            for (const term of allTerms) {
                for (const grade of allGrades) {
                    for (const section of allSections) {
                        const timetableId = `${season}_${term}_${grade}_${section}`;
                        
                        const scheduleForGrade: Timetable['schedule'] = {};
                        days.forEach(day => {
                            scheduleForGrade[day] = {};
                            timeSlots.forEach(time => {
                                if (activities[time]) {
                                    scheduleForGrade[day][time] = { activity: activities[time] };
                                } else {
                                    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
                                    const randomTeacher = staff[Math.floor(Math.random() * staff.length)];
                                    const randomRoom = `Room ${grade}${section}${Math.floor(Math.random() * 5) + 1}`;
                                    scheduleForGrade[day][time] = {
                                        subject: randomSubject.name,
                                        teacher: randomTeacher.name,
                                        room: randomRoom,
                                    };
                                }
                            });
                        });
                        
                        // Await the save for each individual timetable
                        await onSave(timetableId, { schedule: scheduleForGrade, timeSlots });
                        
                        // Wait for a short period to avoid overwhelming any client-side or backend processes
                        await new Promise(resolve => setTimeout(resolve, 100));
                    }
                }
            }
        }
        
        toast({ title: "Success", description: "Timetables for all grades and sections have been generated and saved." });
        setIsOpen(false);
    } catch (error) {
        console.error("Failed to generate all timetables:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to generate timetables." });
    } finally {
        setIsGenerating(false);
    }
  };


  const onSubmit = async (data: TimetableFormValues) => {
    try {
        const finalSchedule: Timetable['schedule'] = {};
        for(const day of days) {
            finalSchedule[day] = {};
            data.timeSlots.forEach((time, index) => {
                finalSchedule[day][time] = data.schedule[day][index];
            });
        }
      
      const timetableId = `${data.academicSeason}_${data.term}_${data.grade}_${data.section}`;
      await onSave(timetableId, { schedule: finalSchedule, timeSlots: data.timeSlots });
      toast({ title: "Success", description: `Timetable for Grade ${data.grade}-${data.section} has been added.` });
      setIsOpen(false);
      form.reset({
          academicSeason: "2024-25",
          term: "1",
          grade: "",
          section: "",
          timeSlots: [...defaultTimeSlots],
          schedule: createDefaultSchedule(defaultTimeSlots),
      });
    } catch (error) {
      console.error(error);
      toast({ variant: "destructive", title: "Error", description: "Failed to save timetable." });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Timetable
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Add New Timetable</DialogTitle>
          <DialogDescription>
            Manually create a new timetable for a specific grade, or use an assistant to generate one.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <ScrollArea className="h-[65vh] pr-6">
                <div className="space-y-4 p-1">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <FormField
                            control={form.control}
                            name="academicSeason"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Academic Season</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a season" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="2024-25">2024-25</SelectItem>
                                        <SelectItem value="2025-26">2025-26</SelectItem>
                                        <SelectItem value="2026-27">2026-27</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="term"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Term</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a term" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="1">Term 1</SelectItem>
                                        <SelectItem value="2">Term 2</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="grade"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Grade</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a grade" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {Array.from({ length: 12 }, (_, i) => String(i + 1)).map(g => (
                                        <SelectItem key={g} value={g}>Grade {g}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="section"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Section</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a section" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="A">Section A</SelectItem>
                                        <SelectItem value="B">Section B</SelectItem>
                                        <SelectItem value="C">Section C</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div>
                        <FormLabel>Time Slots</FormLabel>
                        <div className="mt-2 space-y-2">
                        {timeSlotFields.map((field, index) => (
                            <div key={field.id} className="flex items-center gap-2">
                                <FormField
                                    control={form.control}
                                    name={`timeSlots.${index}`}
                                    render={({ field }) => <Input {...field} className="w-full" />}
                                />
                                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}
                        <Button type="button" variant="outline" size="sm" onClick={() => append("")}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Time Slot
                        </Button>
                        </div>
                    </div>

                    <Accordion type="multiple" defaultValue={['Monday']} className="w-full">
                        {days.map((day, dayIndex) => (
                            <AccordionItem key={day} value={day}>
                                <AccordionTrigger>{day}</AccordionTrigger>
                                <AccordionContent className="space-y-4 p-2">
                                    {timeSlots.map((time, timeIndex) => {
                                        const fieldNamePrefix = `schedule.${day}.${timeIndex}`;
                                        const slotValue = form.watch(fieldNamePrefix as any);

                                        if (slotValue && slotValue.activity) {
                                            return (
                                                <div key={time} className="grid grid-cols-10 gap-2 items-center">
                                                    <div className="col-span-1 font-medium text-muted-foreground">{time}</div>
                                                    <div className="col-span-9 p-2 bg-muted rounded-md text-center font-semibold">
                                                        {slotValue.activity}
                                                    </div>
                                                </div>
                                            );
                                        }

                                        return (
                                            <div key={time} className="grid grid-cols-10 gap-2 items-end">
                                                <div className="col-span-1 font-medium text-muted-foreground">{time}</div>
                                                <div className="col-span-3">
                                                    <FormField control={form.control} name={`${fieldNamePrefix}.subject`} render={({ field }) => ( <FormItem><FormLabel className="text-xs">Subject</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent>{subjects.map(s=><SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem> )} />
                                                </div>
                                                <div className="col-span-3">
                                                     <FormField control={form.control} name={`${fieldNamePrefix}.teacher`} render={({ field }) => ( <FormItem><FormLabel className="text-xs">Teacher</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent>{staff.map(s=><SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem> )} />
                                                </div>
                                                <div className="col-span-3">
                                                     <FormField control={form.control} name={`${fieldNamePrefix}.room`} render={({ field }) => ( <FormItem><FormLabel className="text-xs">Room</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </ScrollArea>
            <DialogFooter className="pr-6">
                <div className="flex w-full justify-between">
                    <div className="flex gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button type="button" variant="outline" disabled={isGenerating}>
                                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                                    Randomly Fill
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={handleAutogenerateCurrentGrade}>Fill Current Grade</DropdownMenuItem>
                                <DropdownMenuItem onClick={handleGenerateAll}>Fill & Save</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="flex gap-2">
                        <DialogClose asChild>
                            <Button type="button" variant="secondary">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Timetable
                        </Button>
                    </div>
                </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
