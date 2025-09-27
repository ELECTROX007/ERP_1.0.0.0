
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

export type Staff = {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  avatar: string;
}

export const initialStaff: Staff[] = [
    { id: 'STF001', name: 'Dr. Evelyn Reed', role: 'Principal', department: 'Administration', email: 'principal@educentral.com', phone: '123-456-7890', avatar: 'https://picsum.photos/seed/staff1/100/100' },
    { id: 'STF002', name: 'Mr. David Chen', role: 'Vice Principal', department: 'Administration', email: 'vp@educentral.com', phone: '123-456-7891', avatar: 'https://picsum.photos/seed/staff2/100/100' },
    { id: 'STF003', name: 'Ms. Maria Garcia', role: 'Head of Mathematics', department: 'Academics', email: 'maria.g@educentral.com', phone: '123-456-7892', avatar: 'https://picsum.photos/seed/staff3/100/100' },
    { id: 'STF004', name: 'Mr. Samuel Jones', role: 'Librarian', department: 'Library', email: 'sam.j@educentral.com', phone: '123-456-7893', avatar: 'https://picsum.photos/seed/staff4/100/100' },
    { id: 'STF005', name: 'Anjali Gupta', role: 'Science Teacher', department: 'Academics', email: 'anjali.g@educentral.com', phone: '123-456-7894', avatar: 'https://picsum.photos/seed/staff5/100/100' },
    { id: 'STF006', name: 'Rajesh Singh', role: 'Sports Coach', department: 'Sports', email: 'rajesh.s@educentral.com', phone: '123-456-7895', avatar: 'https://picsum.photos/seed/staff6/100/100' },
];

export const initialStudents: Student[] = [
  // This data is now fetched from Firestore.
  // Keeping this here for reference, but it's no longer used.
];

export type TimetableSlot = {
    subject: string;
    teacher: string;
    room: string;
};

type DaySchedule = {
    [time: string]: TimetableSlot | { activity: string };
};

type WeekSchedule = {
    [day: string]: DaySchedule;
};

export type Timetable = {
    id: string; // Grade, e.g. "1", "10"
    schedule: WeekSchedule;
    timeSlots: string[];
};

export type Subject = {
  id: string;
  code: string;
  name: string;
  type: 'Core' | 'Skill-based' | 'Co-Scholastic' | 'Language';
};

export const initialSubjects: Subject[] = [
  { id: 'subj1', code: 'ENG', name: 'English', type: 'Core' },
  { id: 'subj2', code: 'AI', name: 'Artificial Intelligence', type: 'Skill-based' },
  { id: 'subj3', code: 'ART', name: 'Visual Arts', type: 'Co-Scholastic' },
  { id: 'subj4', code: 'PHY', name: 'Physics', type: 'Core' },
  { id: 'subj5', code: 'CHEM', name: 'Chemistry', type: 'Core' },
  { id: 'subj6', code: 'MATH', name: 'Mathematics', type: 'Core' },
  { id: 'subj7', code: 'SCI', name: 'Science', type: 'Core' },
];


const defaultTimeSlots = ["09:00-10:00", "10:00-11:00", "11:00-12:00", "12:00-13:00", "13:00-14:00", "14:00-15:00"];

export const initialTimetables: Timetable[] = [
    // Grade 1
    {
        id: "1",
        timeSlots: defaultTimeSlots,
        schedule: {
            "Monday": { "09:00-10:00": { subject: "English", teacher: "Anjali Gupta", room: "101" }, "10:00-11:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" }, "11:00-12:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Science", teacher: "Anjali Gupta", room: "101" }, "14:00-15:00": { subject: "English", teacher: "Anjali Gupta", room: "101" } },
            "Tuesday": { "09:00-10:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" }, "10:00-11:00": { subject: "Science", teacher: "Anjali Gupta", room: "101" }, "11:00-12:00": { subject: "English", teacher: "Anjali Gupta", room: "101" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" }, "14:00-15:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" } },
            "Wednesday": { "09:00-10:00": { subject: "Science", teacher: "Anjali Gupta", room: "101" }, "10:00-11:00": { subject: "English", teacher: "Anjali Gupta", room: "101" }, "11:00-12:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Science", teacher: "Anjali Gupta", room: "101" }, "14:00-15:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" } },
            "Thursday": { "09:00-10:00": { subject: "English", teacher: "Anjali Gupta", room: "101" }, "10:00-11:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" }, "11:00-12:00": { subject: "Science", teacher: "Anjali Gupta", room: "101" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "English", teacher: "Anjali Gupta", room: "101" }, "14:00-15:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" } },
            "Friday": { "09:00-10:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" }, "10:00-11:00": { subject: "Science", teacher: "Anjali Gupta", room: "101" }, "11:00-12:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "101" }, "14:00-15:00": { subject: "English", teacher: "Anjali Gupta", room: "101" } }
        }
    },
    // Grade 2
    {
        id: "2",
        timeSlots: defaultTimeSlots,
        schedule: {
            "Monday": { "09:00-10:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" }, "10:00-11:00": { subject: "English", teacher: "Anjali Gupta", room: "102" }, "11:00-12:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" }, "14:00-15:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" } },
            "Tuesday": { "09:00-10:00": { subject: "English", teacher: "Anjali Gupta", room: "102" }, "10:00-11:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" }, "11:00-12:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "English", teacher: "Anjali Gupta", room: "102" }, "14:00-15:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" } },
            "Wednesday": { "09:00-10:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" }, "10:00-11:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" }, "11:00-12:00": { subject: "English", teacher: "Anjali Gupta", room: "102" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" }, "14:00-15:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" } },
            "Thursday": { "09:00-10:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" }, "10:00-11:00": { subject: "English", teacher: "Anjali Gupta", room: "102" }, "11:00-12:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" }, "14:00-15:00": { subject: "English", teacher: "Anjali Gupta", room: "102" } },
            "Friday": { "09:00-10:00": { subject: "English", teacher: "Anjali Gupta", room: "102" }, "10:00-11:00": { subject: "Visual Arts", teacher: "Anjali Gupta", room: "Art Room" }, "11:00-12:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: "102" }, "14:00-15:00": { subject: "Science", teacher: "Anjali Gupta", room: "102" } }
        }
    },
    // Grade 3 to 12
    ...Array.from({ length: 10 }, (_, i) => {
        const grade = i + 3;
        return {
            id: String(grade),
            timeSlots: defaultTimeSlots,
            schedule: {
                "Monday": { "09:00-10:00": { subject: "Physics", teacher: "Anjali Gupta", room: `${grade}01` }, "10:00-11:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: `${grade}01` }, "11:00-12:00": { subject: "Chemistry", teacher: "Anjali Gupta", room: "Chem Lab" }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "English", teacher: "Mr. David Chen", room: `${grade}01` }, "14:00-15:00": { subject: "Artificial Intelligence", teacher: "Mr. Samuel Jones", room: "Comp Lab" } },
                "Tuesday": { "09:00-10:00": { subject: "Chemistry", teacher: "Anjali Gupta", room: "Chem Lab" }, "10:00-11:00": { subject: "English", teacher: "Mr. David Chen", room: `${grade}01` }, "11:00-12:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: `${grade}01` }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Physics", teacher: "Anjali Gupta", room: `${grade}01` }, "14:00-15:00": { subject: "Visual Arts", teacher: "Rajesh Singh", room: "Art Room" } },
                "Wednesday": { "09:00-10:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: `${grade}01` }, "10:00-11:00": { subject: "Physics", teacher: "Anjali Gupta", room: `${grade}01` }, "11:00-12:00": { subject: "English", teacher: "Mr. David Chen", room: `${grade}01` }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Chemistry", teacher: "Anjali Gupta", room: "Chem Lab" }, "14:00-15:00": { subject: "Artificial Intelligence", teacher: "Mr. Samuel Jones", room: "Comp Lab" } },
                "Thursday": { "09:00-10:00": { subject: "English", teacher: "Mr. David Chen", room: `${grade}01` }, "10:00-11:00": { subject: "Chemistry", teacher: "Anjali Gupta", room: "Chem Lab" }, "11:00-12:00": { subject: "Physics", teacher: "Anjali Gupta", room: `${grade}01` }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: `${grade}01` }, "14:00-15:00": { subject: "Visual Arts", teacher: "Rajesh Singh", room: "Art Room" } },
                "Friday": { "09:00-10:00": { subject: "Artificial Intelligence", teacher: "Mr. Samuel Jones", room: "Comp Lab" }, "10:00-11:00": { subject: "Mathematics", teacher: "Ms. Maria Garcia", room: `${grade}01` }, "11:00-12:00": { subject: "Physics", teacher: "Anjali Gupta", room: `${grade}01` }, "12:00-13:00": { activity: "Lunch Break" }, "13:00-14:00": { subject: "English", teacher: "Mr. David Chen", room: `${grade}01` }, "14:00-15:00": { subject: "Chemistry", teacher: "Anjali Gupta", room: "Chem Lab" } }
            }
        }
    })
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

export type SeatManagementData = {
    id: string; // Grade number as a string, e.g., "1", "2"
    totalCapacity: number;
    reservedSeats: number;
};


export const initialSeatManagementData: SeatManagementData[] = Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1),
    totalCapacity: i < 8 ? 50 : (i < 10 ? 70 : 80),
    reservedSeats: i < 4 ? 2 : (i < 8 ? 3 : (i < 10 ? 4 : 5)),
}));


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

export type StaffLeaveRequest = {
  id: string;
  staffId: string;
  name: string;
  department: string;
  dateFrom: string;
  dateTo: string;
  reason: string;
  status: 'Pending Approval' | 'Approved' | 'Rejected';
};

export const initialStaffLeaveRequests: StaffLeaveRequest[] = [
  { id: 'SLR001', staffId: 'STF005', name: 'Anjali Gupta', department: 'Academics', dateFrom: '2023-12-04', dateTo: '2023-12-05', reason: 'Personal', status: 'Approved' },
  { id: 'SLR002', staffId: 'STF006', name: 'Rajesh Singh', department: 'Sports', dateFrom: '2023-12-06', dateTo: '2023-12-06', reason: 'Family Function', status: 'Pending Approval' },
];

export type PerformanceAppraisal = {
  id: string;
  employeeId: string;
  employeeName: string;
  role: string;
  appraisalStatus: 'Manager Review' | 'Completed';
  dueDate: string;
  employeeSelfAppraisal: string;
  managerReview?: string;
};

export const initialPerformanceAppraisals: PerformanceAppraisal[] = [
    { id: 'APP001', employeeId: 'STF005', employeeName: 'Anjali Gupta', role: 'Science Teacher', appraisalStatus: 'Manager Review', dueDate: '2023-12-15', employeeSelfAppraisal: 'Exceeded expectations in student engagement and curriculum development.', managerReview: 'Anjali has shown exceptional leadership in the science fair project.' },
    { id: 'APP002', employeeId: 'STF006', employeeName: 'Rajesh Singh', role: 'Sports Coach', appraisalStatus: 'Manager Review', dueDate: '2023-12-10', employeeSelfAppraisal: 'Coached the football team to the district finals.', managerReview: '' },
    { id: 'APP003', employeeId: 'STF003', name: 'Ms. Maria Garcia', role: 'Head of Mathematics', appraisalStatus: 'Completed', dueDate: '2023-11-30', employeeSelfAppraisal: 'Successfully implemented the new advanced math curriculum.', managerReview: 'Maria\'s contributions have significantly improved math scores across the board.' },
];

export type AcademicTerm = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
};

export type AssessmentItem = {
  id: string;
  name: string;
};

export type AssessmentGroup = {
  id: string;
  type: string;
  list: AssessmentItem[];
};

export type AcademicStructure = {
  id: string; // e.g., "2024-2025"
  academicYear: {
    startDate: string;
    endDate: string;
  };
  terms: AcademicTerm[];
  assessments: AssessmentGroup[];
  grades: number[];
  holidays: number;
  bufferDays: number;
};

export const initialAcademicStructure: AcademicStructure = {
    id: "current",
    academicYear: {
        startDate: "2024-04-01",
        endDate: "2025-03-31",
    },
    terms: [
        { id: "term1", name: "Term 1", startDate: "2024-04-01", endDate: "2024-09-30" },
        { id: "term2", name: "Term 2", startDate: "2024-10-15", endDate: "2025-03-31" },
    ],
    assessments: [
        {
            id: 'asmt1',
            type: 'Formative Assessments (Term 1 & 2)',
            list: [
                { id: 'item1', name: 'Periodic Test (Weightage: 10%)' },
                { id: 'item2', name: 'Multiple Assessment (Weightage: 5%)' },
                { id: 'item3', name: 'Portfolio (Weightage: 5%)' },
                { id: 'item4', name: 'Subject Enrichment Activities (Weightage: 5%)' },
            ]
        },
        {
            id: 'asmt2',
            type: 'Summative Assessments (Term 1 & 2)',
            list: [
                { id: 'item5', name: 'Mid-Term Exam / Term 1 Exam (Weightage: 25%)' },
                { id: 'item6', name: 'Final Exam / Term 2 Exam (Weightage: 50%)' },
            ]
        },
        {
            id: 'asmt3',
            type: 'Co-Scholastic Activities (Graded)',
            list: [
                { id: 'item7', name: 'Work Education' },
                { id: 'item8', name: 'Art Education' },
                { id: 'item9', name: 'Health & Physical Education' },
            ]
        }
    ],
    grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    holidays: 45,
    bufferDays: 15,
};


export type Stream = {
  id: string;
  name: string;
  subjects: string; // comma-separated list of subject names
};


export const initialStreams: Stream[] = [
  { id: 'strm1', name: 'Science', subjects: 'English, Physics, Chemistry, Mathematics, Computer Science' },
  { id: 'strm2', name: 'Commerce', subjects: 'English, Accountancy, Business Studies, Economics, Mathematics' },
  { id: 'strm3', name: 'Humanities', subjects: 'English, History, Political Science, Psychology, Sociology' },
];

export type UnitPlan = {
  id: string;
  class: number;
  subject: string;
  unit: string;
  hours: number;
  startDate: string;
  endDate: string;
  progress: number;
};

export const initialUnitPlans: UnitPlan[] = [
    { id: 'plan1', class: 10, subject: 'Science', unit: '1. Chemical Reactions', hours: 12, startDate: '2024-04-01', endDate: '2024-04-15', progress: 100 },
    { id: 'plan2', class: 10, subject: 'Science', unit: '2. Acids, Bases, Salts', hours: 15, startDate: '2024-04-16', endDate: '2024-05-05', progress: 75 },
    { id: 'plan3', class: 10, subject: 'Science', unit: '3. Metals and Non-metals', hours: 18, startDate: '2024-05-06', endDate: '2024-05-25', progress: 40 },
    { id: 'plan4', class: 10, subject: 'Maths', unit: '1. Real Numbers', hours: 10, startDate: '2024-04-01', endDate: '2024-04-12', progress: 90 },
];
