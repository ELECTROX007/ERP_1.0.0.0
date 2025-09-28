
"use client";

import { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { useApp } from '@/context/app-context';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Staff, Timetable, TimetableSlot } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Download } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';

type AdjustWorkloadDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: Staff;
  academicSeason: string;
  term: string;
};

type EditableSlot = {
  timetableId: string;
  day: string;
  time: string;
  grade: string;
  section: string;
  subject: string;
  room: string;
  teacher: string;
};

export function AdjustWorkloadDialog({ isOpen, onOpenChange, teacher, academicSeason, term }: AdjustWorkloadDialogProps) {
  const { timetables, subjects, staff, updateTimetable } = useApp();
  const [editableSchedule, setEditableSchedule] = useState<EditableSlot[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  
  const academicStaff = useMemo(() => staff.filter(s => s.department === 'Academics'), [staff]);

  useMemo(() => {
    const schedule: EditableSlot[] = [];
    const filteredTimetables = timetables.filter(tt => tt.id.startsWith(`${academicSeason}_${term}_`));
    
    filteredTimetables.forEach(tt => {
      const [, , grade, section] = tt.id.split('_');
      Object.entries(tt.schedule).forEach(([day, daySchedule]) => {
        Object.entries(daySchedule).forEach(([time, slot]) => {
          if ('teacher' in slot && slot.teacher === teacher.name) {
            schedule.push({
              timetableId: tt.id,
              day,
              time,
              grade,
              section,
              subject: slot.subject,
              room: slot.room,
              teacher: slot.teacher,
            });
          }
        });
      });
    });
    setEditableSchedule(schedule);
  }, [timetables, teacher, academicSeason, term]);

  const handleSlotChange = (index: number, field: keyof EditableSlot, value: string) => {
    const newSchedule = [...editableSchedule];
    (newSchedule[index] as any)[field] = value;
    setEditableSchedule(newSchedule);
  };
  
  const handleExport = () => {
    const dataToExport = editableSchedule.map(slot => ({
      Day: slot.day,
      Time: slot.time,
      Class: `${slot.grade}-${slot.section}`,
      Subject: slot.subject,
      Room: slot.room,
      Teacher: slot.teacher,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Workload');
    XLSX.writeFile(workbook, `Workload_${teacher.name}.xlsx`);
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      const updates = new Map<string, Timetable['schedule']>();

      for (const slot of editableSchedule) {
        const originalTimetable = timetables.find(tt => tt.id === slot.timetableId);
        if (!originalTimetable) continue;

        if (!updates.has(slot.timetableId)) {
          updates.set(slot.timetableId, JSON.parse(JSON.stringify(originalTimetable.schedule)));
        }

        const scheduleToUpdate = updates.get(slot.timetableId)!;
        
        const daySchedule = scheduleToUpdate[slot.day];
        if (daySchedule && daySchedule[slot.time] && 'teacher' in daySchedule[slot.time]) {
          const timetableSlot = daySchedule[slot.time] as TimetableSlot;
          timetableSlot.subject = slot.subject;
          timetableSlot.room = slot.room;
          timetableSlot.teacher = slot.teacher;
        }
      }

      for (const [timetableId, schedule] of updates.entries()) {
        const originalTimetable = timetables.find(tt => tt.id === timetableId)!;
        await updateTimetable(timetableId, { schedule, timeSlots: originalTimetable.timeSlots });
      }

      toast({ title: 'Success', description: 'Workload has been updated.' });
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to save changes.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>Adjust Workload for {teacher.name}</DialogTitle>
          <DialogDescription>
            Modify the schedule for this teacher. Changes will be reflected across all relevant timetables.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto pr-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Teacher</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {editableSchedule.map((slot, index) => (
                <TableRow key={`${slot.timetableId}-${slot.day}-${slot.time}`}>
                  <TableCell>{slot.day}</TableCell>
                  <TableCell>{slot.time}</TableCell>
                  <TableCell>{slot.grade}-{slot.section}</TableCell>
                  <TableCell>
                    <Select
                      value={slot.subject}
                      onValueChange={(value) => handleSlotChange(index, 'subject', value)}
                    >
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {subjects.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input value={slot.room} onChange={(e) => handleSlotChange(index, 'room', e.target.value)} />
                  </TableCell>
                  <TableCell>
                     <Select
                      value={slot.teacher}
                      onValueChange={(value) => handleSlotChange(index, 'teacher', value)}
                    >
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {academicStaff.map(s => <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <DialogFooter>
          <div className="flex w-full justify-between">
            <Button variant="outline" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button onClick={handleSaveChanges} disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
