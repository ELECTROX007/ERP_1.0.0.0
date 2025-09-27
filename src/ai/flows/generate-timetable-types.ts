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
    subject: z.string(),
    teacher: z.string(),
    room: z.string(),
});

const activitySlotSchema = z.object({
    activity: z.string(),
});

const dayScheduleSchema = z.record(z.union([timetableSlotSchema, activitySlotSchema]));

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
