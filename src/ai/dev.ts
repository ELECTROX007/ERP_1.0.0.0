import { config } from 'dotenv';
config();

import '@/ai/flows/grade-based-guidance.ts';
import '@/ai/flows/autofill-student-form.ts';
import '@/ai/flows/generate-timetable-flow.ts';
import '@/ai/flows/generate-timetable-types.ts';
import '@/ai/flows/generate-staff-member.ts';
import '@/ai/flows/generate-staff-member-types.ts';
import '@/ai/flows/generate-seating-plan.ts';
import '@/ai/flows/generate-book.ts';
import '@/ai/flows/generate-question-paper.ts';
