
export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'teacher' | 'student';
};

export const users: User[] = [
  { id: '1', name: 'Admin Ali', email: 'admin@educentral.com', avatar: 'https://picsum.photos/seed/user1/100/100', role: 'admin' },
  { id: '2', name: 'Teacher Tiana', email: 'teacher@educentral.com', avatar: 'https://picsum.photos/seed/user2/100/100', role: 'teacher' },
  { id: '3', name: 'Student Sam', email: 'student@educentral.com', avatar: 'https://picsum.photos/seed/user3/100/100', role: 'student' },
];

export type Student = {
  id: string;
  // Personal Details
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  avatar: string;
  passportPhotoUrl?: string;
  birthCertificateUrl?: string;
  
  // Academic
  grade: number;
  status: 'Active' | 'Inactive' | 'Graduated';
  
  // Medical
  bloodGroup?: string;
  allergies?: string;
  medicalConditions?: string;

  // SEN
  hasSEN?: boolean;
  senDetails?: string;

  // Family
  fatherName: string;
  fatherContact: string;
  fatherOccupation?: string;
  motherName: string;
  motherContact: string;
  motherOccupation?: string;
  guardianName?: string;
  guardianRelation?: string;
  guardianContact?: string;

  // Address
  currentAddress: string;
  permanentAddress?: string;

  // Previous School
  previousSchoolName?: string;
  previousSchoolGrade?: string;

  // Grades & Notes
  grades: {
    [subject: string]: string;
  };
  notes?: string;
};


export const initialStudents: Student[] = [
  // This data is now fetched from Firestore.
  // Keeping this here for reference, but it's no longer used.
];

export const subjects = ['Math', 'Science', 'History', 'English', 'Art', 'Physical Education'];

export type TimetableEntry = {
  time: string;
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
};

export const timetable: TimetableEntry[] = [
  { time: '09:00 - 10:00', Monday: 'Math (G10)', Tuesday: 'Science (G9)', Wednesday: 'Math (G10)', Thursday: 'History (G11)', Friday: 'Math (G10)' },
  { time: '10:00 - 11:00', Monday: 'English (G11)', Tuesday: 'Math (G12)', Wednesday: 'English (G11)', Thursday: 'Science (G10)', Friday: 'PE (All)' },
  { time: '11:00 - 12:00', Monday: 'Science (G10)', Tuesday: 'History (G9)', Wednesday: 'Art (All)', Thursday: 'Math (G12)', Friday: 'Science (G9)' },
  { time: '12:00 - 13:00', Monday: 'Lunch', Tuesday: 'Lunch', Wednesday: 'Lunch', Thursday: 'Lunch', Friday: 'Lunch' },
  { time: '13:00 - 14:00', Monday: 'History (G11)', Tuesday: 'English (G10)', Wednesday: 'Science (G12)', Thursday: 'English (G10)', Friday: 'History (G11)' },
  { time: '14:00 - 15:00', Monday: 'PE (All)', Tuesday: 'Math (G9)', Wednesday: 'History (G12)', Thursday: 'Art (All)', Friday: 'English (G12)' },
];

    