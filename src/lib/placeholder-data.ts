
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

  // Alumni
  graduationYear?: number;
  alumniStatus?: 'Alumni Network Joined' | 'Profile Update Pending' | 'Not Joined';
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

export type Applicant = {
    id: string;
    firstName: string;
    lastName: string;
    grade: number;
    submitted: string; // Should be an ISO string
    status: 'Pending Review' | 'Approved' | 'Waitlisted' | 'Rejected';
    [key: string]: any; // Allow other student properties
};


export const applicants: Applicant[] = [
    { id: 'APP-001', firstName: 'Rohan', lastName: 'Sharma', grade: 1, submitted: '2024-08-15', status: 'Approved' },
    { id: 'APP-002', firstName: 'Priya', lastName: 'Singh', grade: 5, submitted: '2024-08-14', status: 'Pending Review' },
    { id: 'APP-003', firstName: 'Amit', lastName: 'Patel', grade: 9, submitted: '2024-08-12', status: 'Waitlisted' },
    { id: 'APP-004', firstName: 'Sneha', lastName: 'Reddy', grade: 1, submitted: '2024-08-11', status: 'Rejected' },
    { id: 'APP-005', firstName: 'Vikram', lastName: 'Rao', grade: 11, submitted: '2024-08-10', status: 'Pending Review' },
    { id: 'APP-006', firstName: 'Anika', lastName: 'Desai', grade: 5, submitted: '2024-08-09', status: 'Approved' },
];

export type SeatManagement = {
    [grade: number]: {
        totalCapacity: number;
        seatsFilled: number;
        waitlisted: number;
        reservedSeats: number;
    }
}

export const seatManagementData: SeatManagement = {
    1: { totalCapacity: 50, seatsFilled: 45, waitlisted: 5, reservedSeats: 2 },
    2: { totalCapacity: 50, seatsFilled: 48, waitlisted: 2, reservedSeats: 2 },
    3: { totalCapacity: 50, seatsFilled: 50, waitlisted: 8, reservedSeats: 2 },
    4: { totalCapacity: 50, seatsFilled: 40, waitlisted: 1, reservedSeats: 2 },
    5: { totalCapacity: 60, seatsFilled: 55, waitlisted: 10, reservedSeats: 3 },
    6: { totalCapacity: 60, seatsFilled: 58, waitlisted: 3, reservedSeats: 3 },
    7: { totalCapacity: 60, seatsFilled: 60, waitlisted: 7, reservedSeats: 3 },
    8: { totalCapacity: 60, seatsFilled: 54, waitlisted: 0, reservedSeats: 3 },
    9: { totalCapacity: 70, seatsFilled: 68, waitlisted: 12, reservedSeats: 4 },
    10: { totalCapacity: 70, seatsFilled: 65, waitlisted: 8, reservedSeats: 4 },
    11: { totalCapacity: 80, seatsFilled: 75, waitlisted: 15, reservedSeats: 5 },
    12: { totalCapacity: 80, seatsFilled: 78, waitlisted: 5, reservedSeats: 5 },
};

export type LeaveRequest = {
    id: string;
    studentName: string;
    studentId: string;
    grade: number;
    dateFrom: string;
    dateTo: string;
    reason: string;
    status: 'Pending Approval' | 'Approved' | 'Rejected';
};

export type TCRequest = {
    id: string;
    studentId: string;
    studentName: string;
    graduationYear: number;
    reason: string;
    clearanceStatus: {
        fees: 'Cleared' | 'Pending';
        library: 'Cleared' | 'Pending';
        sports: 'Cleared' | 'Pending';
    };
};
