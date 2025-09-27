/**
 * @fileOverview Type definitions for the generate-timetable flow.
 */

import {z} from 'genkit';

const subjectSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  type: z.enum(['Core', 'Skill-based', 'Co-Scholastic', 'Language']),
});

const staffSchema = z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    department: z.string(),
    email: z.string(),
    phone: z.string(),
    avatar: z.string(),
});

export const GenerateTimetableInputSchema = z.object({
  subjects: z.array(subjectSchema).describe("List of all available subjects."),
  teachers: z.array(staffSchema).describe("List of all available teachers."),
  grade: z.string().describe("The grade for which to generate the timetable."),
});
export type GenerateTimetableInput = z.infer<typeof GenerateTimetableInputSchema>;

const timetableSlotSchema = z.object({
    subject: z.string().describe("The subject for this time slot."),
    teacher: z.string().describe("The teacher assigned to this time slot."),
    room: z.string().describe("The room number for this time slot."),
});

const activitySlotSchema = z.object({
    activity: z.string().describe("The activity for this time slot, e.g., 'Lunch Break'."),
});

const dayScheduleSchema = z.object({
    "09:00-10:00": timetableSlotSchema,
    "10:00-11:00": timetableSlotSchema,
    "11:00-12:00": timetableSlotSchema,
    "12:00-13:00": activitySlotSchema,
    "13:00-14:00": timetableSlotSchema,
    "14:00-15:00": timetableSlotSchema,
});

export const GenerateTimetableOutputSchema = z.object({
  schedule: z.object({
    Monday: dayScheduleSchema,
    Tuesday: dayScheduleSchema,
    Wednesday: dayScheduleSchema,
    Thursday: dayScheduleSchema,
    Friday: dayScheduleSchema,
  }),
});
export type GenerateTimetableOutput = z.infer<typeof GenerateTimetableOutputSchema>;
