

"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";
import { Student, Applicant, LeaveRequest, TCRequest, SeatManagementData, initialSeatManagementData, Staff, initialStaff, StaffLeaveRequest, initialStaffLeaveRequests, PerformanceAppraisal, initialPerformanceAppraisals, AcademicStructure, initialAcademicStructure, Subject, initialSubjects, Stream, initialStreams, UnitPlan, initialUnitPlans, Timetable, initialTimetables, Resource, initialResources, ResourceBooking, initialResourceBookings, WorkloadPolicy, initialWorkloadPolicies, DigitalResource, initialDigitalResources, Exam, initialExams, GradingScale, initialGradingScales, WeightageConfig, initialWeightageConfig, CoScholasticParameter, initialCoScholasticParameters, Book, initialBooks, BookIssuance, initialBookIssuances, Question, initialQuestions, PortfolioTemplate, initialPortfolios, StudentPortfolio, initialStudentPortfolios, PortfolioSubmission, FormativeAssessment, initialFormativeAssessments, Invoice, initialInvoices, FeePayment, initialFeePayments, FeeStructure, initialFeeStructures, StudentAttendance, initialAttendance, StaffAttendance, initialStaffAttendance, initialStudents } from "@/lib/placeholder-data";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, serverTimestamp, doc, deleteDoc, updateDoc, writeBatch, onSnapshot, query, where, getDoc, setDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { addDays, format } from "date-fns";

type NewStudentData = Omit<Student, 'id' | 'status' | 'grades' | 'dateOfBirth' | 'section'> & { dateOfBirth: Date };
type UpdateStudentData = Partial<Omit<Student, 'id' | 'dateOfBirth'> & { dateOfBirth?: Date | string }>;
type NewStaffData = Omit<Staff, 'avatar'>;
type UpdateStaffData = Partial<Omit<Staff, 'id' | 'avatar'>>;
type NewSubjectData = Omit<Subject, 'id'>;
type UpdateSubjectData = Partial<NewSubjectData>;
type NewStreamData = Omit<Stream, 'id'>;
type UpdateStreamData = Partial<NewStreamData>;
type NewUnitPlanData = Omit<UnitPlan, 'id'>;
type UpdateUnitPlanData = Partial<NewUnitPlanData>;
type NewResourceData = Omit<Resource, 'id'>;
type NewBookingData = Omit<ResourceBooking, 'id' | 'resourceName'>;
type NewExamData = Omit<Exam, 'id' | 'status'>;
type UpdateExamData = Partial<NewExamData>;
type NewCoScholasticParameterData = Omit<CoScholasticParameter, 'id'>;
type UpdateCoScholasticParameterData = Partial<NewCoScholasticParameterData>;
type NewGradingScaleData = Omit<GradingScale, 'id'>;
type UpdateGradingScaleData = Partial<Omit<GradingScale, 'id'>>;
type NewBookData = Omit<Book, 'id'>;
type UpdateBookData = Partial<NewBookData>;
type NewQuestionData = Omit<Question, 'id'>;
type UpdateQuestionData = Partial<NewQuestionData>;
type NewPortfolioData = Omit<PortfolioTemplate, 'id'>;
type UpdatePortfolioData = Partial<Omit<PortfolioTemplate, 'id'>>;
type NewFormativeAssessmentData = Omit<FormativeAssessment, 'id'>;
type UpdateFormativeAssessmentData = Partial<Omit<FormativeAssessment, 'id'>>;


interface AppContextType {
  students: Student[];
  applications: Applicant[];
  leaveRequests: LeaveRequest[];
  tcRequests: TCRequest[];
  seatManagement: SeatManagementData[];
  staff: Staff[];
  staffLeaveRequests: StaffLeaveRequest[];
  performanceAppraisals: PerformanceAppraisal[];
  academicStructure: AcademicStructure | null;
  subjects: Subject[];
  streams: Stream[];
  unitPlans: UnitPlan[];
  timetables: Timetable[];
  resources: Resource[];
  resourceBookings: ResourceBooking[];
  workloadPolicies: WorkloadPolicy | null;
  digitalResources: DigitalResource[];
  exams: Exam[];
  gradingScales: GradingScale[];
  weightageConfig: WeightageConfig | null;
  coScholasticParameters: CoScholasticParameter[];
  books: Book[];
  bookIssuances: BookIssuance[];
  questions: Question[];
  portfolioTemplates: PortfolioTemplate[];
  studentPortfolios: StudentPortfolio[];
  formativeAssessments: FormativeAssessment[];
  invoices: Invoice[];
  feePayments: FeePayment[];
  feeStructures: FeeStructure[];
  attendance: StudentAttendance[];
  staffAttendance: StaffAttendance[];
  updateAttendance: (date: string, grade: number, section: string, records: Record<string, 'Present' | 'Absent' | 'Late' | 'Excused'>) => Promise<void>;
  updateStaffAttendance: (date: string, department: string, records: Record<string, 'Present' | 'Absent' | 'On Leave' | 'Half Day'>) => Promise<void>;

  addStudent: (student: NewStudentData) => Promise<void>;
  bulkAddStudents: (students: NewStudentData[]) => Promise<void>;
  updateStudent: (id: string, student: UpdateStudentData) => Promise<void>;
  deleteStudent: (id: string) => Promise<void>;

  updateApplicationStatus: (id: string, status: Applicant['status']) => Promise<void>;
  deleteApplication: (id: string) => Promise<void>;

  handleLeaveAction: (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => Promise<void>;
  handleTCAction: (id: string, action: 'clear_fees' | 'clear_library' | 'clear_sports' | 'delete' | 'add' | 'edit' | 'generate_tc', payload?: any) => Promise<void>;
  handleStaffLeaveAction: (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => Promise<void>;
  handlePerformanceAction: (id: string, action: 'add' | 'edit' | 'delete', payload?: any) => Promise<void>;
  updateSeatManagement: (grade: string, data: { totalCapacity: number, reservedSeats: number }) => Promise<void>;
  updateAcademicStructure: (structure: Partial<AcademicStructure>) => Promise<void>;
  updateWorkloadPolicies: (policies: Partial<WorkloadPolicy>) => Promise<void>;
  addStaffMember: (staffMember: NewStaffData) => Promise<void>;
  updateStaffMember: (id: string, staffMember: UpdateStaffData) => Promise<void>;
  deleteStaffMember: (id: string) => Promise<void>;
  addSubject: (subject: NewSubjectData) => Promise<void>;
  updateSubject: (id: string, subject: UpdateSubjectData) => Promise<void>;
  deleteSubject: (id: string) => Promise<void>;
  addStream: (stream: NewStreamData) => Promise<void>;
  updateStream: (id: string, stream: UpdateStreamData) => Promise<void>;
  deleteStream: (id: string) => Promise<void>;
  addUnitPlan: (plan: NewUnitPlanData) => Promise<void>;
  updateUnitPlan: (id: string, plan: UpdateUnitPlanData) => Promise<void>;
  deleteUnitPlan: (id: string) => Promise<void>;
  addTimetable: (id: string, data: Pick<Timetable, 'schedule' | 'timeSlots'>) => Promise<void>;
  updateTimetable: (id: string, data: { schedule: Timetable['schedule'], timeSlots: Timetable['timeSlots'] }) => Promise<void>;
  updateAllTimetables: (timetables: {id: string, data: Pick<Timetable, 'schedule' | 'timeSlots'>}[]) => Promise<void>;
  addResource: (resource: NewResourceData) => Promise<void>;
  addBooking: (booking: Omit<NewBookingData, 'date'> & { date: string }) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  addExam: (exam: NewExamData) => Promise<void>;
  updateExam: (id: string, exam: UpdateExamData) => Promise<void>;
  addCoScholasticParameter: (parameter: NewCoScholasticParameterData) => Promise<void>;
  updateCoScholasticParameter: (id: string, parameter: UpdateCoScholasticParameterData) => Promise<void>;
  deleteCoScholasticParameter: (id: string) => Promise<void>;
  addGradingScale: (scale: NewGradingScaleData) => Promise<void>;
  updateGradingScale: (id: string, scale: UpdateGradingScaleData) => Promise<void>;
  addBook: (book: NewBookData) => Promise<void>;
  updateBook: (id: string, book: UpdateBookData) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  issueBook: (studentId: string, bookId: string) => Promise<void>;
  returnBook: (issuanceId: string) => Promise<void>;
  addQuestion: (question: NewQuestionData) => Promise<void>;
  bulkAddQuestions: (questions: NewQuestionData[]) => Promise<void>;
  updateQuestion: (id: string, question: UpdateQuestionData) => Promise<void>;
  deleteQuestion: (id: string) => Promise<void>;
  addPortfolio: (portfolio: NewPortfolioData) => Promise<void>;
  assignPortfolioToStudents: (template: PortfolioTemplate, studentIds: string[]) => Promise<void>;
  addSubmissionToPortfolio: (portfolioId: string, sectionId: string, submission: PortfolioSubmission) => Promise<void>;
  deleteSubmissionFromPortfolio: (portfolioId: string, sectionId: string, submission: PortfolioSubmission) => Promise<void>;
  updateFormativeAssessment: (id: string, data: UpdateFormativeAssessmentData) => Promise<void>;
  addFormativeAssessment: (data: NewFormativeAssessmentData) => Promise<void>;

  loading: {
    students: boolean;
    applications: boolean;
    leave: boolean;
    tc: boolean;
    seatManagement: boolean;
    staff: boolean;
    staffLeave: boolean;
    performance: boolean;
    academicStructure: boolean;
    subjects: boolean;
    streams: boolean;
    unitPlans: boolean;
    timetables: boolean;
    resources: boolean;
    bookings: boolean;
    workloadPolicies: boolean;
    digitalResources: boolean;
    exams: boolean;
    grading: boolean;
    books: boolean;
    issuances: boolean;
    questions: boolean;
    portfolios: boolean;
    studentPortfolios: boolean;
    formativeAssessments: boolean;
    invoices: boolean;
    feePayments: boolean;
    feeStructures: boolean;
    attendance: boolean;
    staffAttendance: boolean;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [applications, setApplications] = useState<Applicant[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [tcRequests, setTcRequests] = useState<TCRequest[]>([]);
  const [seatManagement, setSeatManagement] = useState<SeatManagementData[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [staffLeaveRequests, setStaffLeaveRequests] = useState<StaffLeaveRequest[]>([]);
  const [performanceAppraisals, setPerformanceAppraisals] = useState<PerformanceAppraisal[]>([]);
  const [academicStructure, setAcademicStructure] = useState<AcademicStructure | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [streams, setStreams] = useState<Stream[]>([]);
  const [unitPlans, setUnitPlans] = useState<UnitPlan[]>([]);
  const [timetables, setTimetables] = useState<Timetable[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [resourceBookings, setResourceBookings] = useState<ResourceBooking[]>([]);
  const [workloadPolicies, setWorkloadPolicies] = useState<WorkloadPolicy | null>(null);
  const [digitalResources, setDigitalResources] = useState<DigitalResource[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [gradingScales, setGradingScales] = useState<GradingScale[]>([]);
  const [weightageConfig, setWeightageConfig] = useState<WeightageConfig | null>(null);
  const [coScholasticParameters, setCoScholasticParameters] = useState<CoScholasticParameter[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [bookIssuances, setBookIssuances] = useState<BookIssuance[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [portfolioTemplates, setPortfolioTemplates] = useState<PortfolioTemplate[]>([]);
  const [studentPortfolios, setStudentPortfolios] = useState<StudentPortfolio[]>([]);
  const [formativeAssessments, setFormativeAssessments] = useState<FormativeAssessment[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [feePayments, setFeePayments] = useState<FeePayment[]>([]);
  const [feeStructures, setFeeStructures] = useState<FeeStructure[]>([]);
  const [attendance, setAttendance] = useState<StudentAttendance[]>([]);
  const [staffAttendance, setStaffAttendance] = useState<StaffAttendance[]>([]);
  
  const [loading, setLoading] = useState({
    students: true,
    applications: true,
    leave: true,
    tc: true,
    seatManagement: true,
    staff: true,
    staffLeave: true,
    performance: true,
    academicStructure: true,
    subjects: true,
    streams: true,
    unitPlans: true,
    timetables: true,
    resources: true,
    bookings: true,
    workloadPolicies: true,
    digitalResources: true,
    exams: true,
    grading: true,
    books: true,
    issuances: true,
    questions: true,
    portfolios: true,
    studentPortfolios: true,
    formativeAssessments: true,
    invoices: true,
    feePayments: true,
    feeStructures: true,
    attendance: true,
    staffAttendance: true,
  });

  const setLoadingState = (key: keyof AppContextType['loading'], value: boolean) => {
    setLoading(prev => ({ ...prev, [key]: value }));
  }

  useEffect(() => {
    const seedData = async (collectionName: string, initialData: any[], idField?: string) => {
      try {
        const collectionRef = collection(db, collectionName);
        const snapshot = await getDocs(collectionRef);
        if (snapshot.empty) {
          console.log(`Seeding ${collectionName}...`);
          const batch = writeBatch(db);
          initialData.forEach(item => {
              const docId = idField ? item[idField] : item.id;
              if (!docId) {
                  const docRef = doc(collectionRef);
                  batch.set(docRef, item);
              } else {
                  const docRef = doc(db, collectionName, docId);
                  batch.set(docRef, item);
              }
          });
          await batch.commit();
        }
      } catch (error) {
          console.error(`Error seeding ${collectionName}:`, error);
      }
    };
    
    const seedSingleDoc = async (collectionName: string, docId: string, initialData: any) => {
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);
        if (!docSnap.exists()) {
            await setDoc(docRef, initialData);
        }
    };

    seedData('students', initialStudents, 'id');
    seedData('seatManagement', initialSeatManagementData);
    seedData('staff', initialStaff, 'id');
    seedData('staffLeaveRequests', initialStaffLeaveRequests);
    seedData('performanceAppraisals', initialPerformanceAppraisals);
    seedSingleDoc('academicStructure', 'current', initialAcademicStructure);
    seedData('subjects', initialSubjects);
    seedData('streams', initialStreams);
    seedData('unitPlans', initialUnitPlans);
    seedData('timetables', initialTimetables, 'id');
    seedData('resources', initialResources);
    seedData('resourceBookings', initialResourceBookings);
    seedSingleDoc('workloadPolicies', 'current', initialWorkloadPolicies);
    seedData('digitalResources', initialDigitalResources);
    seedData('exams', initialExams);
    seedData('gradingScales', initialGradingScales, 'id');
    seedSingleDoc('weightageConfig', 'current', initialWeightageConfig);
    seedData('coScholasticParameters', initialCoScholasticParameters);
    seedData('books', initialBooks, 'id');
    seedData('bookIssuances', initialBookIssuances);
    seedData('questions', initialQuestions);
    seedData('portfolios', initialPortfolios);
    seedData('studentPortfolios', initialStudentPortfolios);
    seedData('formativeAssessments', initialFormativeAssessments);
    seedData('invoices', initialInvoices);
    seedData('feePayments', initialFeePayments);
    seedData('feeStructures', initialFeeStructures);
    seedData('attendance', initialAttendance);
    seedData('staffAttendance', initialStaffAttendance);


    const unsubStudents = onSnapshot(collection(db, "students"), (snapshot) => {
        const studentList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Student));
        setStudents(studentList);
        setLoadingState('students', false);
    }, (error) => { console.error("Student listener error:", error); setLoadingState('students', false); });
    
    const unsubApps = onSnapshot(collection(db, "applications"), (snapshot) => {
        const appList = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            submitted: data.submitted?.toDate ? data.submitted.toDate().toISOString() : new Date().toISOString(),
          } as Applicant;
        });
        setApplications(appList);
        setLoadingState('applications', false);
    }, (error) => { console.error("Application listener error:", error); setLoadingState('applications', false); });

    const unsubLeave = onSnapshot(collection(db, "leaveRequests"), (snapshot) => {
        const leaveList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LeaveRequest));
        setLeaveRequests(leaveList);
        setLoadingState('leave', false);
    }, (error) => { console.error("Leave listener error:", error); setLoadingState('leave', false); });

    const unsubTC = onSnapshot(collection(db, "tcRequests"), (snapshot) => {
        const tcList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TCRequest));
        setTcRequests(tcList);
        setLoadingState('tc', false);
    }, (error) => { console.error("TC listener error:", error); setLoadingState('tc', false); });

    const unsubSeats = onSnapshot(collection(db, "seatManagement"), (snapshot) => {
        const seatList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SeatManagementData));
        setSeatManagement(seatList);
        setLoadingState('seatManagement', false);
    }, (error) => { console.error("Seat Management listener error:", error); setLoadingState('seatManagement', false); });

    const unsubStaff = onSnapshot(collection(db, "staff"), (snapshot) => {
        const staffList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Staff));
        setStaff(staffList);
        setLoadingState('staff', false);
    }, (error) => { console.error("Staff listener error:", error); setLoadingState('staff', false); });

    const unsubStaffLeave = onSnapshot(collection(db, "staffLeaveRequests"), (snapshot) => {
        const leaveList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StaffLeaveRequest));
        setStaffLeaveRequests(leaveList);
        setLoadingState('staffLeave', false);
    }, (error) => { console.error("Staff Leave listener error:", error); setLoadingState('staffLeave', false); });

    const unsubPerformance = onSnapshot(collection(db, "performanceAppraisals"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PerformanceAppraisal));
        setPerformanceAppraisals(list);
        setLoadingState('performance', false);
    }, (error) => { console.error("Performance Appraisal listener error:", error); setLoadingState('performance', false); });

    const unsubAcademicStructure = onSnapshot(doc(db, "academicStructure", "current"), (doc) => {
        if (doc.exists()) {
            setAcademicStructure(doc.data() as AcademicStructure);
        }
        setLoadingState('academicStructure', false);
    }, (error) => { console.error("Academic Structure listener error:", error); setLoadingState('academicStructure', false); });
    
    const unsubSubjects = onSnapshot(collection(db, "subjects"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subject));
        setSubjects(list);
        setLoadingState('subjects', false);
    }, (error) => { console.error("Subjects listener error:", error); setLoadingState('subjects', false); });

    const unsubStreams = onSnapshot(collection(db, "streams"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Stream));
        setStreams(list);
        setLoadingState('streams', false);
    }, (error) => { console.error("Streams listener error:", error); setLoadingState('streams', false); });
    
    const unsubUnitPlans = onSnapshot(collection(db, "unitPlans"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UnitPlan));
        setUnitPlans(list);
        setLoadingState('unitPlans', false);
    }, (error) => { console.error("Unit Plans listener error:", error); setLoadingState('unitPlans', false); });
    
    const unsubTimetables = onSnapshot(collection(db, "timetables"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Timetable));
        setTimetables(list);
        setLoadingState('timetables', false);
    }, (error) => { console.error("Timetables listener error:", error); setLoadingState('timetables', false); });

    const unsubResources = onSnapshot(collection(db, "resources"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resource));
        setResources(list);
        setLoadingState('resources', false);
    }, (error) => { console.error("Resources listener error:", error); setLoadingState('resources', false); });

    const unsubBookings = onSnapshot(collection(db, "resourceBookings"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ResourceBooking));
        setResourceBookings(list);
        setLoadingState('bookings', false);
    }, (error) => { console.error("Bookings listener error:", error); setLoadingState('bookings', false); });
    
    const unsubWorkloadPolicies = onSnapshot(doc(db, "workloadPolicies", "current"), (doc) => {
        if (doc.exists()) {
            setWorkloadPolicies(doc.data() as WorkloadPolicy);
        }
        setLoadingState('workloadPolicies', false);
    }, (error) => { console.error("Workload Policies listener error:", error); setLoadingState('workloadPolicies', false); });

    const unsubDigitalResources = onSnapshot(collection(db, "digitalResources"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DigitalResource));
        setDigitalResources(list);
        setLoadingState('digitalResources', false);
    }, (error) => { console.error("Digital Resources listener error:", error); setLoadingState('digitalResources', false); });

    const unsubExams = onSnapshot(collection(db, "exams"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Exam));
        setExams(list);
        setLoadingState('exams', false);
    }, (error) => { console.error("Exams listener error:", error); setLoadingState('exams', false); });
    
    const unsubGrading = onSnapshot(collection(db, "gradingScales"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GradingScale));
        setGradingScales(list);
        setLoadingState('grading', false);
    }, (error) => { console.error("Grading Scales listener error:", error); setLoadingState('grading', false); });

    const unsubWeightage = onSnapshot(doc(db, "weightageConfig", "current"), (doc) => {
        if (doc.exists()) {
            setWeightageConfig(doc.data() as WeightageConfig);
        }
        setLoadingState('grading', false);
    }, (error) => { console.error("Weightage Config listener error:", error); setLoadingState('grading', false); });
    
    const unsubCoScholastic = onSnapshot(collection(db, "coScholasticParameters"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CoScholasticParameter));
        setCoScholasticParameters(list);
        setLoadingState('grading', false);
    }, (error) => { console.error("Co-Scholastic Parameters listener error:", error); setLoadingState('grading', false); });

    const unsubBooks = onSnapshot(collection(db, "books"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Book));
        setBooks(list);
        setLoadingState('books', false);
    }, (error) => { console.error("Books listener error:", error); setLoadingState('books', false); });

    const unsubIssuances = onSnapshot(collection(db, "bookIssuances"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BookIssuance));
        setBookIssuances(list);
        setLoadingState('issuances', false);
    }, (error) => { console.error("Issuances listener error:", error); setLoadingState('issuances', false); });
    
    const unsubQuestions = onSnapshot(collection(db, "questions"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Question));
        setQuestions(list);
        setLoadingState('questions', false);
    }, (error) => { console.error("Questions listener error:", error); setLoadingState('questions', false); });

    const unsubPortfolios = onSnapshot(collection(db, "portfolios"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortfolioTemplate));
        setPortfolioTemplates(list);
        setLoadingState('portfolios', false);
    }, (error) => { console.error("Portfolios listener error:", error); setLoadingState('portfolios', false); });

    const unsubStudentPortfolios = onSnapshot(collection(db, "studentPortfolios"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StudentPortfolio));
        setStudentPortfolios(list);
        setLoadingState('studentPortfolios', false);
    }, (error) => { console.error("Student Portfolios listener error:", error); setLoadingState('studentPortfolios', false); });
    
    const unsubFormativeAssessments = onSnapshot(collection(db, "formativeAssessments"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FormativeAssessment));
        setFormativeAssessments(list);
        setLoadingState('formativeAssessments', false);
    }, (error) => { console.error("Formative Assessments listener error:", error); setLoadingState('formativeAssessments', false); });
    
    const unsubInvoices = onSnapshot(collection(db, "invoices"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Invoice));
        setInvoices(list);
        setLoadingState('invoices', false);
    }, (error) => { console.error("Invoices listener error:", error); setLoadingState('invoices', false); });
    
    const unsubFeePayments = onSnapshot(collection(db, "feePayments"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FeePayment));
        setFeePayments(list);
        setLoadingState('feePayments', false);
    }, (error) => { console.error("Fee Payments listener error:", error); setLoadingState('feePayments', false); });

    const unsubFeeStructures = onSnapshot(collection(db, "feeStructures"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FeeStructure));
        setFeeStructures(list);
        setLoadingState('feeStructures', false);
    }, (error) => { console.error("Fee Structures listener error:", error); setLoadingState('feeStructures', false); });

    const unsubAttendance = onSnapshot(collection(db, "attendance"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StudentAttendance));
        setAttendance(list);
        setLoadingState('attendance', false);
    }, (error) => { console.error("Attendance listener error:", error); setLoadingState('attendance', false); });

    const unsubStaffAttendance = onSnapshot(collection(db, "staffAttendance"), (snapshot) => {
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as StaffAttendance));
        setStaffAttendance(list);
        setLoadingState('staffAttendance', false);
    }, (error) => { console.error("Staff Attendance listener error:", error); setLoadingState('staffAttendance', false); });


    return () => {
        unsubStudents();
        unsubApps();
        unsubLeave();
        unsubTC();
        unsubSeats();
        unsubStaff();
        unsubStaffLeave();
        unsubPerformance();
        unsubAcademicStructure();
        unsubSubjects();
        unsubStreams();
        unsubUnitPlans();
        unsubTimetables();
        unsubResources();
        unsubBookings();
        unsubWorkloadPolicies();
        unsubDigitalResources();
        unsubExams();
        unsubGrading();
        unsubWeightage();
        unsubCoScholastic();
        unsubBooks();
        unsubIssuances();
        unsubQuestions();
        unsubPortfolios();
        unsubStudentPortfolios();
        unsubFormativeAssessments();
        unsubInvoices();
        unsubFeePayments();
        unsubFeeStructures();
        unsubAttendance();
        unsubStaffAttendance();
    };
  }, []);

  const updateAttendance = async (date: string, grade: number, section: string, records: Record<string, 'Present' | 'Absent' | 'Late' | 'Excused'>) => {
    const docId = `att-${date}-${grade}-${section}`;
    const attendanceDocRef = doc(db, "attendance", docId);
    
    const docSnap = await getDoc(attendanceDocRef);
    if (docSnap.exists()) {
        await updateDoc(attendanceDocRef, { records });
    } else {
        await setDoc(attendanceDocRef, { date, grade, section, records });
    }
  };

  const updateStaffAttendance = async (date: string, department: string, records: Record<string, 'Present' | 'Absent' | 'On Leave' | 'Half Day'>) => {
    const docId = `staff-att-${date}-${department}`;
    const attendanceDocRef = doc(db, "staffAttendance", docId);
    
    const docSnap = await getDoc(attendanceDocRef);
    if (docSnap.exists()) {
        await updateDoc(attendanceDocRef, { records });
    } else {
        await setDoc(attendanceDocRef, { date, department, records });
    }
  };


  const addStudent = async (studentData: NewStudentData & { avatar?: string | null }) => {
      const { avatar, ...restOfStudentData } = studentData;
      const newStudentPayload = {
        ...restOfStudentData,
        dateOfBirth: studentData.dateOfBirth.toISOString().split('T')[0],
        avatar: avatar || `https://picsum.photos/seed/student${Date.now()}/100/100`,
        status: 'Active',
        section: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
        grades: {},
        createdAt: serverTimestamp(),
      };
      await addDoc(collection(db, "students"), newStudentPayload);
  };
  
  const addStaffMember = async (staffData: NewStaffData) => {
    const { id, ...rest } = staffData;
    const newStaffPayload = {
      ...rest,
      avatar: `https://picsum.photos/seed/staff${Date.now()}/100/100`,
    };
    await setDoc(doc(db, "staff", id), newStaffPayload);
  };

  const updateStaffMember = async (id: string, staffData: UpdateStaffData) => {
    const staffDoc = doc(db, "staff", id);
    await updateDoc(staffDoc, staffData);
  };

  const deleteStaffMember = async (id: string) => {
    await deleteDoc(doc(db, "staff", id));
  };

  const bulkAddStudents = async (studentData: NewStudentData[]) => {
    const batch = writeBatch(db);
    const studentsCollection = collection(db, "students");

    studentData.forEach(student => {
      const newStudentData = {
        ...student,
        dateOfBirth: student.dateOfBirth.toISOString().split('T')[0],
        avatar: `https://picsum.photos/seed/student${Date.now()}${Math.random()}/100/100`,
        status: 'Active',
        section: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
        grades: {},
        createdAt: serverTimestamp(),
      };
      const docRef = doc(studentsCollection);
      batch.set(docRef, newStudentData);
    });

    await batch.commit();
  };

  const updateStudent = async (id: string, studentData: UpdateStudentData) => {
    const studentDoc = doc(db, "students", id);
    const { passportPhotoUrl, birthCertificateUrl, ...restOfData } = studentData;
    const updatedData: { [key: string]: any } = { ...restOfData };
    
    if (studentData.dateOfBirth && studentData.dateOfBirth instanceof Date) {
        updatedData.dateOfBirth = studentData.dateOfBirth.toISOString().split('T')[0];
    } else if (typeof studentData.dateOfBirth === 'string') {
        updatedData.dateOfBirth = studentData.dateOfBirth;
    }
    
    await updateDoc(studentDoc, updatedData);
  };

  const deleteStudent = async (id: string) => {
    await deleteDoc(doc(db, "students", id));
  };

  const updateApplicationStatus = async (applicantId: string, status: Applicant['status']) => {
    const applicantRef = doc(db, "applications", applicantId);
    
    if (status === 'Approved') {
        const applicantSnap = await getDoc(applicantRef);
        if (applicantSnap.exists()) {
            const applicantData = applicantSnap.data();

            const { submitted, ...studentData } = applicantData;
            const newStudentPayload = {
                ...studentData,
                dateOfBirth: applicantData.dateOfBirth,
                status: 'Active',
                section: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
                grades: {},
                avatar: `https://picsum.photos/seed/student${Date.now()}/100/100`,
                createdAt: serverTimestamp(),
            };
            await addDoc(collection(db, "students"), newStudentPayload);
            await deleteDoc(applicantRef);
        }
    } else {
       await updateDoc(applicantRef, { status });
    }
  };

  const deleteApplication = async (applicantId: string) => {
    await deleteDoc(doc(db, "applications", applicantId));
  };
  
  const handleLeaveAction = async (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => {
    if (action === 'add') {
        const newRequest = { ...payload, createdAt: serverTimestamp() };
        await addDoc(collection(db, "leaveRequests"), newRequest);
    } else {
        const requestRef = doc(db, "leaveRequests", id);
        if (action === 'approve' || action === 'reject') {
            const status = action === 'approve' ? 'Approved' : 'Rejected';
            await updateDoc(requestRef, { status });
        } else if (action === 'delete') {
            await deleteDoc(requestRef);
        } else if (action === 'edit') {
            await updateDoc(requestRef, payload);
        }
    }
  };

  const handleTCAction = async (id: string, action: 'clear_fees' | 'clear_library' | 'clear_sports' | 'delete' | 'add' | 'edit' | 'generate_tc', payload?: any) => {
    if (action === 'add') {
        const newRequest = {
            ...payload,
            clearanceStatus: { fees: 'Pending', library: 'Pending', sports: 'Pending' },
            createdAt: serverTimestamp()
        };
        const docRef = doc(collection(db, "tcRequests"));
        await setDoc(docRef, newRequest);
        return;
    } 
    
    const requestRef = doc(db, "tcRequests", id);
    if (action.startsWith('clear_')) {
        const department = action.split('_')[1] as keyof TCRequest['clearanceStatus'];
        await updateDoc(requestRef, { [`clearanceStatus.${department}`]: 'Cleared' });
    } else if (action === 'delete') {
        await deleteDoc(requestRef);
    } else if (action === 'edit') {
        await updateDoc(requestRef, payload);
    }
  };

  const handleStaffLeaveAction = async (id: string, action: 'approve' | 'reject' | 'delete' | 'add' | 'edit', payload?: any) => {
    if (action === 'add') {
        const newRequest = { ...payload, createdAt: serverTimestamp() };
        await addDoc(collection(db, "staffLeaveRequests"), newRequest);
    } else {
        const requestRef = doc(db, "staffLeaveRequests", id);
        if (action === 'approve' || action === 'reject') {
            const status = action === 'approve' ? 'Approved' : 'Rejected';
            await updateDoc(requestRef, { status });
        } else if (action === 'delete') {
            await deleteDoc(requestRef);
        } else if (action === 'edit') {
            await updateDoc(requestRef, payload);
        }
    }
  };

  const handlePerformanceAction = async (id: string, action: 'add' | 'edit' | 'delete', payload?: any) => {
    if (action === 'add') {
      const newAppraisal = { ...payload, createdAt: serverTimestamp() };
      await addDoc(collection(db, "performanceAppraisals"), newAppraisal);
    } else {
      const appraisalRef = doc(db, "performanceAppraisals", id);
      if (action === 'delete') {
        await deleteDoc(appraisalRef);
      } else if (action === 'edit') {
        await updateDoc(appraisalRef, payload);
      }
    }
  };

  const updateSeatManagement = async (grade: string, data: { totalCapacity: number, reservedSeats: number }) => {
    const seatDocRef = doc(db, "seatManagement", grade);
    await updateDoc(seatDocRef, data);
  };
  
  const updateAcademicStructure = async (structure: Partial<AcademicStructure>) => {
    const { id, ...dataToUpdate } = structure;
    const structureRef = doc(db, "academicStructure", "current");
    await updateDoc(structureRef, dataToUpdate);
  };
  
  const updateWorkloadPolicies = async (policies: Partial<WorkloadPolicy>) => {
    const { id, ...dataToUpdate } = policies;
    const policiesRef = doc(db, "workloadPolicies", "current");
    await updateDoc(policiesRef, dataToUpdate);
  };

  const addSubject = async (subjectData: NewSubjectData) => {
    await addDoc(collection(db, "subjects"), subjectData);
  };

  const updateSubject = async (id: string, subjectData: UpdateSubjectData) => {
    const subjectDoc = doc(db, "subjects", id);
    await updateDoc(subjectDoc, subjectData);
  };

  const deleteSubject = async (id: string) => {
    await deleteDoc(doc(db, "subjects", id));
  };
  
  const addStream = async (streamData: NewStreamData) => {
    await addDoc(collection(db, "streams"), streamData);
  };
  
  const updateStream = async (id: string, streamData: UpdateStreamData) => {
    const streamDoc = doc(db, "streams", id);
    await updateDoc(streamDoc, streamData);
  };

  const deleteStream = async (id: string) => {
    await deleteDoc(doc(db, "streams", id));
  }

  const addUnitPlan = async (planData: NewUnitPlanData) => {
    await addDoc(collection(db, "unitPlans"), planData);
  };

  const updateUnitPlan = async (id: string, planData: UpdateUnitPlanData) => {
    const planDoc = doc(db, "unitPlans", id);
    await updateDoc(planDoc, planData);
  };

  const deleteUnitPlan = async (id: string) => {
    await deleteDoc(doc(db, "unitPlans", id));
  };
  
  const addTimetable = async (id: string, data: Pick<Timetable, 'schedule' | 'timeSlots'>) => {
    const timetableDoc = doc(db, "timetables", id);
    await setDoc(timetableDoc, data);
  };
  
  const updateTimetable = async (id: string, data: { schedule: Timetable['schedule'], timeSlots: Timetable['timeSlots'] }) => {
    const timetableDoc = doc(db, "timetables", id);
    await updateDoc(timetableDoc, data);
  };

  const updateAllTimetables = async (timetablesToUpdate: {id: string, data: Pick<Timetable, 'schedule' | 'timeSlots'>}[]) => {
    const batchSize = 400;
    for (let i = 0; i < timetablesToUpdate.length; i += batchSize) {
        const batch = writeBatch(db);
        const chunk = timetablesToUpdate.slice(i, i + batchSize);
        chunk.forEach(item => {
            const timetableDoc = doc(db, "timetables", item.id);
            batch.set(timetableDoc, item.data);
        });
        await batch.commit();
    }
  };

  const addResource = async (resourceData: NewResourceData) => {
    await addDoc(collection(db, "resources"), resourceData);
  };

  const addBooking = async (bookingData: Omit<NewBookingData, 'date'> & { date: string }) => {
    const resource = resources.find(r => r.id === bookingData.resourceId);
    if (!resource) {
        throw new Error("Resource not found");
    }
    await addDoc(collection(db, "resourceBookings"), {
        ...bookingData,
        resourceName: resource.name,
    });
  };

  const deleteBooking = async (id: string) => {
    await deleteDoc(doc(db, "resourceBookings", id));
  };

  const addExam = async (examData: NewExamData) => {
    await addDoc(collection(db, "exams"), { ...examData, status: 'Upcoming' });
  };
  
  const updateExam = async (id: string, examData: UpdateExamData) => {
    const examDoc = doc(db, "exams", id);
    await updateDoc(examDoc, examData);
  }

  const addCoScholasticParameter = async (parameter: NewCoScholasticParameterData) => {
    await addDoc(collection(db, "coScholasticParameters"), parameter);
  };

  const updateCoScholasticParameter = async (id: string, parameter: UpdateCoScholasticParameterData) => {
    const paramDoc = doc(db, "coScholasticParameters", id);
    await updateDoc(paramDoc, parameter);
  };

  const deleteCoScholasticParameter = async (id: string) => {
    await deleteDoc(doc(db, "coScholasticParameters", id));
  };

  const addGradingScale = async (scaleData: NewGradingScaleData) => {
    await addDoc(collection(db, "gradingScales"), scaleData);
  };

  const updateGradingScale = async (id: string, scaleData: UpdateGradingScaleData) => {
      const scaleDoc = doc(db, "gradingScales", id);
      await updateDoc(scaleDoc, scaleData);
  };
  
  const addBook = async (bookData: NewBookData) => {
    const { id, ...rest } = bookData;
    await setDoc(doc(db, "books", id), rest);
  };

  const updateBook = async (id: string, bookData: UpdateBookData) => {
    const bookDoc = doc(db, "books", id);
    await updateDoc(bookDoc, bookData);
  };

  const deleteBook = async (id: string) => {
    await deleteDoc(doc(db, "books", id));
  };

  const issueBook = async (studentId: string, bookId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) throw new Error("Student not found");
    
    const book = books.find(b => b.id === bookId || b.isbn === bookId);
    if (!book) throw new Error("Book not found");
    
    const existingIssuance = bookIssuances.find(i => i.bookId === book.id);
    if(existingIssuance) throw new Error("Book is already issued to another student.");

    const issueDate = new Date();
    const dueDate = addDays(issueDate, 14);

    const newIssuance = {
      bookId: book.id,
      bookTitle: book.title,
      studentId,
      studentName: `${student.firstName} ${student.lastName}`,
      issueDate: format(issueDate, 'yyyy-MM-dd'),
      dueDate: format(dueDate, 'yyyy-MM-dd'),
    };
    await addDoc(collection(db, 'bookIssuances'), newIssuance);
  };
  
  const returnBook = async (issuanceId: string) => {
    await deleteDoc(doc(db, 'bookIssuances', issuanceId));
  };

  const addQuestion = async (questionData: NewQuestionData) => {
    await addDoc(collection(db, 'questions'), questionData);
  };
  
  const bulkAddQuestions = async (questionData: NewQuestionData[]) => {
    const batch = writeBatch(db);
    const questionsCollection = collection(db, "questions");

    questionData.forEach(question => {
      const newQuestionData = { ...question, createdAt: serverTimestamp() };
      const docRef = doc(questionsCollection);
      batch.set(docRef, newQuestionData);
    });

    await batch.commit();
  };

  const updateQuestion = async (id: string, questionData: UpdateQuestionData) => {
    const questionDoc = doc(db, "questions", id);
    await updateDoc(questionDoc, questionData);
  };

  const deleteQuestion = async (id: string) => {
    await deleteDoc(doc(db, "questions", id));
  };

  const addPortfolio = async (portfolioData: NewPortfolioData) => {
    await addDoc(collection(db, 'portfolios'), portfolioData);
  };
  
  const assignPortfolioToStudents = async (template: PortfolioTemplate, studentIds: string[]) => {
    const batch = writeBatch(db);
    const studentPortfoliosCollection = collection(db, "studentPortfolios");
    
    studentIds.forEach(studentId => {
        const student = students.find(s => s.id === studentId);
        if (student) {
            const newPortfolio: Omit<StudentPortfolio, 'id'> = {
                studentId: student.id,
                portfolioId: template.id,
                title: template.title,
                dueDate: template.dueDate,
                lastUpdated: new Date().toISOString(),
                progress: 0,
                sections: template.sections.map(s => ({ ...s, submissions: [] })),
            };
            const docRef = doc(studentPortfoliosCollection);
            batch.set(docRef, newPortfolio);
        }
    });
    
    await batch.commit();
  };

  const addSubmissionToPortfolio = async (portfolioId: string, sectionId: string, submission: PortfolioSubmission) => {
    const portfolioRef = doc(db, "studentPortfolios", portfolioId);
    const portfolioSnap = await getDoc(portfolioRef);

    if (portfolioSnap.exists()) {
        const portfolioData = portfolioSnap.data() as StudentPortfolio;
        const sectionIndex = portfolioData.sections.findIndex(s => s.id === sectionId);

        if (sectionIndex !== -1) {
            const newSections = [...portfolioData.sections];
            newSections[sectionIndex] = {
                ...newSections[sectionIndex],
                submissions: [...newSections[sectionIndex].submissions, submission]
            };

            await updateDoc(portfolioRef, { 
                sections: newSections,
                lastUpdated: new Date().toISOString(),
            });
        }
    } else {
        throw new Error("Portfolio not found!");
    }
  };
  
  const deleteSubmissionFromPortfolio = async (portfolioId: string, sectionId: string, submissionToDelete: PortfolioSubmission) => {
    const portfolioRef = doc(db, "studentPortfolios", portfolioId);
    const portfolioSnap = await getDoc(portfolioRef);

    if (portfolioSnap.exists()) {
        const portfolioData = portfolioSnap.data() as StudentPortfolio;
        const sectionToUpdate = portfolioData.sections.find(s => s.id === sectionId);
        if (!sectionToUpdate) throw new Error("Section not found");

        await updateDoc(portfolioRef, {
          sections: portfolioData.sections.map(section => {
            if (section.id === sectionId) {
              return {
                ...section,
                submissions: section.submissions.filter(s => s.url !== submissionToDelete.url || s.name !== submissionToDelete.name)
              };
            }
            return section;
          }),
          lastUpdated: new Date().toISOString()
        });
    } else {
        throw new Error("Portfolio not found!");
    }
  };
  
  const updateFormativeAssessment = async (id: string, data: UpdateFormativeAssessmentData) => {
    const assessmentRef = doc(db, "formativeAssessments", id);
    await updateDoc(assessmentRef, data);
  };
  
  const addFormativeAssessment = async (data: NewFormativeAssessmentData) => {
    if (!data.section) {
      throw new Error("Section is a required field for formative assessments.");
    }
    await addDoc(collection(db, 'formativeAssessments'), data);
  };


  return (
    <AppContext.Provider value={{ 
        students,
        applications, 
        leaveRequests,
        tcRequests,
        seatManagement,
        staff,
        staffLeaveRequests,
        performanceAppraisals,
        academicStructure,
        subjects,
        streams,
        unitPlans,
        timetables,
        resources,
        resourceBookings,
        workloadPolicies,
        digitalResources,
        exams,
        gradingScales,
        weightageConfig,
        coScholasticParameters,
        books,
        bookIssuances,
        questions,
        portfolioTemplates,
        studentPortfolios,
        formativeAssessments,
        invoices,
        feePayments,
        feeStructures,
        attendance,
        staffAttendance,
        updateAttendance,
        updateStaffAttendance,
        addStudent, 
        bulkAddStudents, 
        updateStudent, 
        deleteStudent,
        updateApplicationStatus,
        deleteApplication,
        handleLeaveAction,
        handleTCAction,
        handleStaffLeaveAction,
        handlePerformanceAction,
        updateSeatManagement,
        updateAcademicStructure,
        updateWorkloadPolicies,
        addStaffMember,
        updateStaffMember,
        deleteStaffMember,
        addSubject,
        updateSubject,
        deleteSubject,
        addStream,
        updateStream,
        deleteStream,
        addUnitPlan,
        updateUnitPlan,
        deleteUnitPlan,
        addTimetable,
        updateTimetable,
        updateAllTimetables,
        addResource,
        addBooking,
        deleteBooking,
        addExam,
        updateExam,
        addCoScholasticParameter,
        updateCoScholasticParameter,
        deleteCoScholasticParameter,
        addGradingScale,
        updateGradingScale,
        addBook,
        updateBook,
        deleteBook,
        issueBook,
        returnBook,
        addQuestion,
        bulkAddQuestions,
        updateQuestion,
        deleteQuestion,
        addPortfolio,
        assignPortfolioToStudents,
        addSubmissionToPortfolio,
        deleteSubmissionFromPortfolio,
        updateFormativeAssessment,
        addFormativeAssessment,
        loading 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
