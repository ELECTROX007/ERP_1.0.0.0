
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
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  grade: number;
  status: 'Active' | 'Inactive' | 'Graduated';
  parentName: string;
  parentContact: string;
  avatar: string;
  grades: {
    [subject: string]: string;
  };
};

export const initialStudents: Student[] = [
  {
    id: 'S001',
    firstName: 'Sam',
    lastName: 'Wilson',
    email: 'student@educentral.com',
    dateOfBirth: '2008-05-12',
    grade: 10,
    status: 'Active',
    parentName: 'Sarah Wilson',
    parentContact: '555-0101',
    avatar: 'https://picsum.photos/seed/user3/100/100',
    grades: { Math: 'A', Science: 'B', History: 'A-', English: 'B+' },
  },
  {
    id: 'S002',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.g@example.com',
    dateOfBirth: '2009-02-20',
    grade: 9,
    status: 'Active',
    parentName: 'Carlos Garcia',
    parentContact: '555-0102',
    avatar: 'https://picsum.photos/seed/student2/100/100',
    grades: { Math: 'B', Science: 'C', History: 'B', English: 'A' },
  },
  {
    id: 'S003',
    firstName: 'David',
    lastName: 'Smith',
    email: 'david.s@example.com',
    dateOfBirth: '2007-11-30',
    grade: 11,
    status: 'Active',
    parentName: 'John Smith',
    parentContact: '555-0103',
    avatar: 'https://picsum.photos/seed/student3/100/100',
    grades: { Math: 'C', Science: 'D', History: 'C', English: 'B' },
  },
  {
    id: 'S004',
    firstName: 'Aisha',
    lastName: 'Khan',
    email: 'aisha.k@example.com',
    dateOfBirth: '2008-09-15',
    grade: 10,
    status: 'Active',
    parentName: 'Fatima Khan',
    parentContact: '555-0104',
    avatar: 'https://picsum.photos/seed/student4/100/100',
    grades: { Math: 'A', Science: 'A', History: 'A', English: 'A' },
  },
  {
    id: 'S005',
    firstName: 'Ken',
    lastName: 'Watanabe',
    email: 'ken.w@example.com',
    dateOfBirth: '2006-07-22',
    grade: 12,
    status: 'Active',
    parentName: 'Yuki Watanabe',
    parentContact: '555-0105',
    avatar: 'https://picsum.photos/seed/student5/100/100',
    grades: { Math: 'F', Science: 'C', History: 'B', English: 'D' },
  },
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
