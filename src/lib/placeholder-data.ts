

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
  section: string;
  status: 'Active' | 'Inactive' | 'Graduated';
  feeStructureId?: string;
  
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
  accessLevel: 'Admin' | 'Teacher' | 'Support Staff';
  status: 'Active' | 'Invited' | 'Disabled';
};

export const initialStaff: Staff[] = [
    { id: 'STF001', name: 'Dr. Evelyn Reed', role: 'Principal', department: 'Administration', email: 'principal@educentral.com', phone: '123-456-7890', avatar: 'https://picsum.photos/seed/staff1/100/100', accessLevel: 'Admin', status: 'Active' },
    { id: 'STF002', name: 'Mr. David Chen', role: 'Vice Principal', department: 'Administration', email: 'vp@educentral.com', phone: '123-456-7891', avatar: 'https://picsum.photos/seed/staff2/100/100', accessLevel: 'Admin', status: 'Active' },
    { id: 'STF003', name: 'Ms. Maria Garcia', role: 'Head of Mathematics', department: 'Academics', email: 'maria.g@educentral.com', phone: '123-456-7892', avatar: 'https://picsum.photos/seed/staff3/100/100', accessLevel: 'Teacher', status: 'Active' },
    { id: 'STF004', name: 'Mr. Samuel Jones', role: 'Librarian', department: 'Library', email: 'sam.j@educentral.com', phone: '123-456-7893', avatar: 'https://picsum.photos/seed/staff4/100/100', accessLevel: 'Support Staff', status: 'Active' },
    { id: 'STF005', name: 'Anjali Gupta', role: 'Science Teacher', department: 'Academics', email: 'anjali.g@educentral.com', phone: '123-456-7894', avatar: 'https://picsum.photos/seed/staff5/100/100', accessLevel: 'Teacher', status: 'Active' },
    { id: 'STF006', name: 'Rajesh Singh', role: 'Sports Coach', department: 'Sports', email: 'rajesh.s@educentral.com', phone: '123-456-7895', avatar: 'https://picsum.photos/seed/staff6/100/100', accessLevel: 'Support Staff', status: 'Invited' },
    { id: 'STF007', name: 'S. Verma', role: 'Physics Teacher', department: 'Academics', email: 's.verma@educentral.com', phone: '123-456-7896', avatar: 'https://picsum.photos/seed/staff7/100/100', accessLevel: 'Teacher', status: 'Active' },
    { id: 'STF008', name: 'A. Kaur', role: 'Chemistry Teacher', department: 'Academics', email: 'a.kaur@educentral.com', phone: '123-456-7897', avatar: 'https://picsum.photos/seed/staff8/100/100', accessLevel: 'Teacher', status: 'Disabled' },
];

export const initialStudents: Student[] = [
    { id: 'stu-10-a-01', firstName: "Priya", lastName: "Sharma", email: "priya.sharma@example.com", dateOfBirth: "2010-05-15", gender: "Female", nationality: "Indian", avatar: "https://picsum.photos/seed/stu-10-a-01/100/100", grade: 10, section: "A", status: "Active", fatherName: "Rohan Sharma", fatherContact: "9876543210", motherName: "Sunita Sharma", motherContact: "9876543211", currentAddress: "123 Blossom Avenue, Mumbai", grades: { 'Science': 'A+', 'Maths': 'A' } },
    { id: 'stu-10-a-02', firstName: "Amit", lastName: "Singh", email: "amit.singh@example.com", dateOfBirth: "2010-03-22", gender: "Male", nationality: "Indian", avatar: "https://picsum.photos/seed/stu-10-a-02/100/100", grade: 10, section: "A", status: "Active", fatherName: "Vijay Singh", fatherContact: "9876543212", motherName: "Rekha Singh", motherContact: "9876543213", currentAddress: "456 Oak Street, Mumbai", grades: { 'Science': 'B', 'Maths': 'A' } },
    { id: 'stu-10-b-01', firstName: "Rohan", lastName: "Verma", email: "rohan.verma@example.com", dateOfBirth: "2010-01-10", gender: "Male", nationality: "Indian", avatar: "https://picsum.photos/seed/stu-10-b-01/100/100", grade: 10, section: "B", status: "Active", fatherName: "Anil Verma", fatherContact: "9876543214", motherName: "Poonam Verma", motherContact: "9876543215", currentAddress: "789 Pine Lane, Mumbai", grades: { 'Science': 'A', 'Maths': 'B+' } },
    { id: 'stu-9-a-01', firstName: "Meera", lastName: "Krishnan", email: "meera.k@example.com", dateOfBirth: "2011-08-30", gender: "Female", nationality: "Indian", avatar: "https://picsum.photos/seed/stu-9-a-01/100/100", grade: 9, section: "A", status: "Active", fatherName: "Suresh Krishnan", fatherContact: "9876543216", motherName: "Latha Krishnan", motherContact: "9876543217", currentAddress: "321 Maple Drive, Mumbai", grades: { 'Science': 'B+', 'Maths': 'A+' } },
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
    id: string; // Composite ID: `${academicSeason}_${term}_${grade}_${section}`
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
  { id: 'subj8', code: 'BIO', name: 'Biology', type: 'Core' },
];


const defaultTimeSlots = ["09:00-10:00", "10:00-11:00", "11:00-12:00", "12:00-13:00", "13:00-14:00", "14:00-15:00"];

export const initialTimetables: Timetable[] = [];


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

export type LinkedResource = {
  id: string;
  name: string;
  type: string;
};

export type UnitPlan = {
  id: string;
  class: number;
  subject: string;
  unit: string;
  hours: number;
  startDate: string;
  endDate: string;
  progress: number;
  status: 'Draft' | 'In Review' | 'Approved' | 'Rejected';
  linkedResources?: LinkedResource[];
};

export const initialUnitPlans: UnitPlan[] = [
    { id: 'plan1', class: 11, subject: 'Biology', unit: 'Unit 1: The Living World', hours: 12, startDate: '2024-04-01', endDate: '2024-04-15', progress: 80, status: 'Approved', linkedResources: [{id: 'dr1', name: 'Photosynthesis Animation', type: 'Video'}] },
    { id: 'plan2', class: 11, subject: 'Chemistry', unit: 'Unit 2: Chemical Bonding', hours: 15, startDate: '2024-04-16', endDate: '2024-05-05', progress: 60, status: 'In Review' },
    { id: 'plan3', class: 11, subject: 'Mathematics', unit: 'Unit 1: Sets and Functions', hours: 18, startDate: '2024-05-06', endDate: '2024-05-25', progress: 20, status: 'Draft' },
    { id: 'plan4', class: 11, subject: 'Physics', unit: 'Unit 3: Motion in a Straight Line', hours: 10, startDate: '2024-04-01', endDate: '2024-04-12', progress: 0, status: 'Rejected' },
];

export type Resource = {
  id: string;
  name: string;
  type: string;
  capacity: number;
};

export const initialResources: Resource[] = [
  { id: 'res1', name: "Physics Lab 1", type: "Science Lab", capacity: 30 },
  { id: 'res2', name: "Computer Lab", type: "Computer Lab", capacity: 40 },
  { id: 'res3', name: "Auditorium", type: "Hall", capacity: 250 },
  { id: 'res4', name: "Sports Field", type: "Sports Facility", capacity: 100 },
  { id: 'res5', name: "Art Room", type: "Specialized Room", capacity: 35 },
];

export type ResourceBooking = {
  id: string;
  resourceId: string;
  resourceName: string;
  date: string; // YYYY-MM-DD
  duration: string;
  description: string;
};

export const initialResourceBookings: ResourceBooking[] = [
    {
        id: 'book1',
        resourceId: 'res3',
        resourceName: 'Auditorium',
        date: '2025-09-28',
        duration: '02:00 PM - 04:00 PM',
        description: 'Debate Club Practice'
    }
];

export type WorkloadPolicy = {
  id: string;
  maxPeriodsWeek: number;
  maxPeriodsDay: number;
  minFreePeriodsWeek: number;
};

export const initialWorkloadPolicies: WorkloadPolicy = {
  id: "current",
  maxPeriodsWeek: 22,
  maxPeriodsDay: 5,
  minFreePeriodsWeek: 5,
};

export type DigitalResource = {
  id: string;
  name: string;
  type: 'Video' | 'Worksheet' | 'Presentation' | 'Document' | 'Image';
  subject: string;
  grade: number;
  rating: number;
  uploadedBy: string;
  url: string;
};

export const initialDigitalResources: DigitalResource[] = [
  { id: 'dr1', name: 'Photosynthesis Animation', type: 'Video', subject: 'Biology', grade: 11, rating: 4.5, uploadedBy: 'S. Verma', url: '#' },
  { id: 'dr2', name: 'Worksheet on Molarity', type: 'Worksheet', subject: 'Chemistry', grade: 11, rating: 4.2, uploadedBy: 'A. Kaur', url: '#' },
  { id: 'dr3', name: 'Trigonometry Presentation', type: 'Presentation', subject: 'Maths', grade: 11, rating: 4.8, uploadedBy: 'P. Kumar', url: '#' },
  { id: 'dr4', name: 'Algebra Basics', type: 'Document', subject: 'Maths', grade: 10, rating: 4.0, uploadedBy: 'Ms. Maria Garcia', url: '#' },
  { id: 'dr5', name: 'The Cell - An Overview', type: 'Presentation', subject: 'Science', grade: 9, rating: 4.6, uploadedBy: 'Anjali Gupta', url: '#' },
];

export type ExamSubject = {
  subjectName: string;
  date: string;
  time: string;
};

export type Exam = {
  id: string;
  name: string;
  grade: string;
  section: string;
  subjects: ExamSubject[];
  status: "Upcoming" | "Completed";
};

export const initialExams: Exam[] = [
  { id: 'exam-1', name: "Mid-Term Examination", grade: '10', section: "A", status: "Completed", subjects: [
    { subjectName: 'Mathematics', date: '2023-11-15', time: '09:00 AM - 12:00 PM' },
    { subjectName: 'Science', date: '2023-11-17', time: '09:00 AM - 12:00 PM' },
  ]},
  { id: 'exam-2', name: "Unit Test 2", grade: '9', section: "B", status: "Completed", subjects: [
    { subjectName: 'English', date: '2023-11-20', time: '10:00 AM - 11:00 AM' },
  ]},
  { id: 'exam-3', name: "Half-Yearly Examination", grade: '12', section: "A", status: "Upcoming", subjects: [
     { subjectName: 'Physics', date: '2023-12-01', time: '09:00 AM - 12:00 PM' },
     { subjectName: 'Chemistry', date: '2023-12-04', time: '09:00 AM - 12:00 PM' },
  ]},
];

export type GradingScaleItem = {
    grade: string;
    marksRange: string;
    gradePoints: number;
};


export type GradingScale = {
    id: string;
    name: string;
    scale: GradingScaleItem[];
};

export type WeightageConfig = {
    id: string;
    formative: number;
    summative: number;
};

export type CoScholasticParameter = {
    id: string;
    parameter: string;
    gradingSystem: string;
}

export const initialGradingScales: GradingScale[] = [
    {
        id: '9-point',
        name: '9-Point Grading Scale (Default)',
        scale: [
            { grade: 'A1', marksRange: '91-100', gradePoints: 10.0 },
            { grade: 'A2', marksRange: '81-90', gradePoints: 9.0 },
            { grade: 'B1', marksRange: '71-80', gradePoints: 8.0 },
            { grade: 'B2', marksRange: '61-70', gradePoints: 7.0 },
            { grade: 'C1', marksRange: '51-60', gradePoints: 6.0 },
            { grade: 'C2', marksRange: '41-50', gradePoints: 5.0 },
            { grade: 'D', marksRange: '33-40', gradePoints: 4.0 },
            { grade: 'E', marksRange: '<33', gradePoints: 0.0 },
        ]
    }
];

export const initialWeightageConfig: WeightageConfig = {
    id: 'current',
    formative: 30,
    summative: 70,
};

export const initialCoScholasticParameters: CoScholasticParameter[] = [
    { id: 'cs1', parameter: 'Discipline', gradingSystem: '5-Point Scale (A-E)' },
    { id: 'cs2', parameter: 'Art & Craft', gradingSystem: '3-Point Scale (Outstanding, Good, Fair)' },
    { id: 'cs3', parameter: 'Music', gradingSystem: '3-Point Scale (Outstanding, Good, Fair)' },
];

export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  subject: string;
  totalCopies: number;
};

export const initialBooks: Book[] = [
    { id: "B-00123", title: "To Kill a Mockingbird", author: "Harper Lee", isbn: "978-0061120084", subject: "Fiction", totalCopies: 3 },
    { id: "B-00120", title: "Pride and Prejudice", author: "Jane Austen", isbn: "978-0141439518", subject: "Fiction", totalCopies: 5 },
    { id: "B-00125", title: "1984", author: "George Orwell", isbn: "978-0451524935", subject: "Dystopian", totalCopies: 4 },
    { id: "B-00124", title: "A Brief History of Time", author: "Stephen Hawking", isbn: "978-0553380163", subject: "Science", totalCopies: 5 },
    { id: "B-00121", title: "The Lord of the Rings", author: "J.R.R. Tolkien", isbn: "978-0618640157", subject: "Fantasy", totalCopies: 2 },
];

export type BookIssuance = {
  id: string;
  bookId: string;
  bookTitle: string;
  studentId: string;
  studentName: string;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
};

export const initialBookIssuances: Omit<BookIssuance, 'id'>[] = [
    {
        bookId: "B-00123",
        bookTitle: "To Kill a Mockingbird",
        studentId: "STU001",
        studentName: "Priya Sharma",
        issueDate: "2024-05-15",
        dueDate: "2024-05-29",
    },
    {
        bookId: "B-00120",
        bookTitle: "Pride and Prejudice",
        studentId: "STU002",
        studentName: "Amit Singh",
        issueDate: "2024-05-10",
        dueDate: "2024-05-24",
    },
];

export type Question = {
  id: string;
  questionId: string;
  questionText: string;
  subject: string;
  grade: number;
  topic: string;
  type: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  marks: number;
  author: string;
};

export const initialQuestions: Question[] = [
    { id: 'q1', questionId: 'Q-PHY-11-001', questionText: 'What is the first law of motion?', subject: 'Physics', grade: 11, topic: 'Kinematics', type: 'MCQ', difficulty: 'Medium', marks: 5, author: 'S. Verma' },
    { id: 'q2', questionId: 'Q-CHEM-11-005', questionText: 'Explain the concept of chemical bonding.', subject: 'Chemistry', grade: 11, topic: 'Chemical Bonding', type: 'Descriptive', difficulty: 'Hard', marks: 10, author: 'A. Kaur' },
    { id: 'q3', questionId: 'Q-BIO-10-002', questionText: 'Describe the process of photosynthesis.', subject: 'Biology', grade: 10, topic: 'Life Processes', type: 'Descriptive', difficulty: 'Medium', marks: 10, author: 'Anjali Gupta' },
];

export type PortfolioSubmission = {
    name: string;
    url: string;
    submittedOn: string;
    fileType: string;
};

export type PortfolioSection = {
    id: string;
    name: string;
    type: 'standard' | 'custom';
    submissions: PortfolioSubmission[];
};

export type PortfolioTemplate = {
    id: string;
    title: string;
    description: string;
    grade: number;
    dueDate: string;
    sections: Omit<PortfolioSection, 'submissions'>[];
};


export const initialPortfolios: PortfolioTemplate[] = [
    {
        id: 'portfolio-template-1',
        title: 'Grade 9 Science Portfolio',
        description: 'A collection of your best work from this term.',
        grade: 9,
        dueDate: '2024-12-15',
        sections: [
            { id: 'lab_reports', name: 'Lab Reports', type: 'standard' },
            { id: 'project_work', name: 'Project Work', type: 'standard' },
            { id: 'self_reflection', name: 'Self-Reflection', type: 'standard' },
        ]
    }
];

export type StudentPortfolio = {
    id: string;
    studentId: string;
    portfolioId: string;
    title: string;
    dueDate: string;
    lastUpdated: string;
    progress: number;
    sections: PortfolioSection[];
};

export const initialStudentPortfolios: StudentPortfolio[] = [];

export type FormativeAssessment = {
    id: string;
    studentId: string;
    studentName: string;
    grade: number;
    section: string;
    subject: string;
    quiz: string;
    project: string;
    observation: string;
};

export const initialFormativeAssessments: FormativeAssessment[] = [
    { id: 'fa1', studentId: 'stu-10-a-01', studentName: 'Priya Sharma', grade: 10, section: 'A', subject: 'Science', quiz: '8/10', project: 'A', observation: 'Good' },
    { id: 'fa2', studentId: 'stu-10-a-02', studentName: 'Amit Singh', grade: 10, section: 'A', subject: 'Science', quiz: '5/10', project: 'B', observation: 'Needs Focus' },
    { id: 'fa3', studentId: 'stu-10-b-01', studentName: 'Rohan Verma', grade: 10, section: 'B', subject: 'Science', quiz: '9/10', project: 'A+', observation: 'Excellent participation' },
    { id: 'fa4', studentId: 'stu-9-a-01', studentName: 'Meera Krishnan', grade: 9, section: 'A', subject: 'Mathematics', quiz: '7/10', project: 'A', observation: 'Shows strong analytical skills.' },
];

export type InvoiceItem = {
    description: string;
    amount: number;
    discount?: number;
};

export type Invoice = {
    id: string;
    studentId: string;
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    items: InvoiceItem[];
    totalAmount: number;
    status: 'Draft' | 'Generated' | 'Paid' | 'Overdue' | 'Cancelled';
};

export type FeePayment = {
    id: string;
    invoiceId: string;
    studentId: string;
    amount: number;
    paymentDate: string;
    mode: 'Cash' | 'Cheque' | 'Card' | 'Online';
    receiptNumber: string;
    status?: 'Valid' | 'Voided';
};

export const initialInvoices: Invoice[] = [
  { id: 'inv1', studentId: 'stu-10-a-01', invoiceNumber: 'INV-00098', invoiceDate: '2023-07-01', dueDate: '2023-07-15', items: [{ description: 'Q1 Tuition Fee', amount: 12500 }], totalAmount: 12500, status: 'Paid' },
  { id: 'inv2', studentId: 'stu-10-a-01', invoiceNumber: 'INV-00124', invoiceDate: '2023-10-01', dueDate: '2023-10-15', items: [{ description: 'Q2 Tuition Fee', amount: 12500, discount: 2500 }], totalAmount: 10000, status: 'Paid' },
];

export const initialFeePayments: FeePayment[] = [
  { id: 'pay1', invoiceId: 'inv1', studentId: 'stu-10-a-01', amount: 12500, paymentDate: '2023-07-10', mode: 'Online', receiptNumber: 'REC-00102', status: 'Valid' },
  { id: 'pay2', invoiceId: 'inv2', studentId: 'stu-10-a-01', amount: 10000, paymentDate: '2023-10-08', mode: 'Card', receiptNumber: 'REC-00155', status: 'Valid' },
];

export type FeeType = {
    id: string;
    name: string;
    amount: number;
    frequency: 'One-Time' | 'Monthly' | 'Quarterly' | 'Annual';
};

export type FeeStructure = {
    id: string;
    name: string;
    description: string;
    feeTypes: FeeType[];
};

export const initialFeeStructures: FeeStructure[] = [
    {
        id: 'fs-1',
        name: 'Grade 9 Standard',
        description: 'Standard fee for all Grade 9 students.',
        feeTypes: [
            { id: 'ft-1', name: 'Tuition Fee', amount: 12000, frequency: 'Quarterly' },
            { id: 'ft-2', name: 'Lab Fee', amount: 1500, frequency: 'Annual' },
            { id: 'ft-3', name: 'Library Fee', amount: 500, frequency: 'Annual' },
            { id: 'ft-4', name: 'Exam Fee', amount: 1000, frequency: 'Quarterly' },
            { id: 'ft-5', name: 'Sports Fee', amount: 800, frequency: 'Annual' },
        ]
    },
    {
        id: 'fs-2',
        name: 'Grade 10 with Transport',
        description: 'Includes monthly transport fee.',
        feeTypes: [
            { id: 'ft-1', name: 'Tuition Fee', amount: 12500, frequency: 'Quarterly' },
            { id: 'ft-6', name: 'Transport Fee', amount: 2000, frequency: 'Monthly' },
        ]
    },
    {
        id: 'fs-3',
        name: 'Grade 11 Science Stream',
        description: 'Includes additional lab fees for science subjects.',
        feeTypes: [
            { id: 'ft-1', name: 'Tuition Fee', amount: 15000, frequency: 'Quarterly' },
            { id: 'ft-2', name: 'Lab Fee', amount: 3000, frequency: 'Annual' },
        ]
    },
     {
        id: 'fs-4',
        name: 'New Admission (Grade 9)',
        description: 'One-time admission fees included.',
        feeTypes: [
             { id: 'ft-7', name: 'Admission Fee', amount: 25000, frequency: 'One-Time' },
             { id: 'ft-8', name: 'Security Deposit', amount: 10000, frequency: 'One-Time' },
        ]
    }
];

export type StudentAttendance = {
    id: string;
    date: string; // YYYY-MM-DD
    grade: number;
    section: string;
    records: {
        [studentId: string]: 'Present' | 'Absent' | 'Late' | 'Excused';
    };
};

export const initialAttendance: StudentAttendance[] = [
    {
        id: 'att-2024-07-29-10-A',
        date: '2024-07-29',
        grade: 10,
        section: 'A',
        records: {
            'stu-10-a-01': 'Present',
            'stu-10-a-02': 'Absent',
        }
    }
];

export type StaffAttendance = {
    id: string;
    date: string; // YYYY-MM-DD
    department: string;
    records: {
        [staffId: string]: 'Present' | 'Absent' | 'On Leave' | 'Half Day';
    };
};

export const initialStaffAttendance: StaffAttendance[] = [
    {
        id: 'staff-att-2024-07-29-Academics',
        date: '2024-07-29',
        department: 'Academics',
        records: {
            'STF003': 'Present',
            'STF005': 'On Leave',
            'STF007': 'Present',
            'STF008': 'Absent',
        }
    }
];
