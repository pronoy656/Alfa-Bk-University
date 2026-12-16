// Shared frontend-only mock data for the student portal.
// Canonical values (kept in sync with admin/teacher sides):
// Departments CSE/EEE/BBA/ENG/LAW · Days Sun–Thu ·
// Grade scheme Assignment/10 + Quiz/10 + Midterm/30 + Final/50 = 100 ·
// Notice categories Exam/Academic/Administrative/Event ·
// Exam types Midterm/Final/Practical-Viva/Supplementary/Quiz.

export const DEPARTMENTS = ["CSE", "EEE", "BBA", "ENG", "LAW"] as const;
export const WEEK_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"] as const;

export const GRADE_SCHEME = [
  { component: "Assignment", marks: 10 },
  { component: "Quiz", marks: 10 },
  { component: "Midterm", marks: 30 },
  { component: "Final", marks: 50 },
] as const;

export const studentProfile = {
  name: "Shahriar Kabir",
  id: "STU-2024-0451",
  department: "CSE",
  departmentName: "Department of Computer Science & Engineering",
  program: "BSc in Computer Science & Engineering",
  batch: "Batch 2024 (28th Intake)",
  semester: "8th Semester",
  term: "Fall 2026",
  institutionalEmail: "shahriar.kabir@student.alfa.edu.rs",
  personalEmail: "shahriar.dev@gmail.com",
  phone: "+381 64 123 4567",
  dob: "2003-03-14",
  gender: "Male",
  bloodGroup: "B+",
  currentAddress: "Bulevar Mihajla Pupina 115, Novi Beograd, Serbia",
  permanentAddress: "Belgrade, Serbia",
  guardianName: "Mr. Kabir Ahmed",
  guardianRelation: "Father",
  guardianPhone: "+381 64 987 6543",
  emergencyContactName: "Mrs. Nasrin Kabir",
  emergencyContactPhone: "+381 64 555 0192",
  cgpa: "3.71",
  completedCredits: "118 / 140",
  feeStatus: "Paid (Fall 2026)",
  avatarUrl:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
};

export interface CatalogCourse {
  id: string;
  code: string;
  title: string;
  department: (typeof DEPARTMENTS)[number];
  credits: number;
  semester: string;
  instructor: string;
  room: string;
  status: "Active" | "Upcoming" | "Full";
  section: string;
  schedule: string;
  description: string;
  enrolled?: boolean;
  progress?: number;
  lastActive?: string;
  officeHours?: string;
  learningOutcomes?: string[];
}

export const catalogCourses: CatalogCourse[] = [
  {
    id: "cse-305", code: "CSE-305", title: "Database Management Systems", department: "CSE",
    credits: 3.0, semester: "Fall 2026 · 8th Semester", instructor: "Dr. Rahman", room: "Room 302",
    status: "Active", section: "Section A", schedule: "Sun & Tue · 09:00 AM - 10:30 AM",
    description: "Relational database models, ER diagrams, SQL query optimization, transaction processing, indexing, normalization and ACID guarantees.",
    enrolled: true, progress: 62, lastActive: "Today, 09:00 AM",
    officeHours: "Sun & Tue 11:00 AM - 01:00 PM (Room 412)",
    learningOutcomes: [
      "Design normalized relational databases meeting 3NF and BCNF requirements.",
      "Formulate optimized complex SQL queries and analyze explain execution plans.",
      "Understand transaction concurrency isolation levels, deadlock handling, and recovery logs.",
    ],
  },
  {
    id: "cse-311", code: "CSE-311", title: "Software Engineering", department: "CSE",
    credits: 3.0, semester: "Fall 2026 · 8th Semester", instructor: "Dr. Hasan Mahmud", room: "Room 204",
    status: "Active", section: "Section A", schedule: "Sun & Wed · 11:00 AM - 12:30 PM",
    description: "Software development life cycle, requirements engineering, UML modeling, design patterns, testing strategies and project management.",
    enrolled: true, progress: 75, lastActive: "Yesterday",
    officeHours: "Mon & Wed 01:00 PM - 03:00 PM (Room 408)",
    learningOutcomes: [
      "Elicit and document functional and non-functional requirements.",
      "Model systems with UML class, sequence and use-case diagrams.",
      "Apply design patterns and plan unit, integration and system testing.",
    ],
  },
  {
    id: "cse-315", code: "CSE-315", title: "Computer Networks", department: "CSE",
    credits: 3.0, semester: "Fall 2026 · 8th Semester", instructor: "Ms. Farhana Sultana", room: "Lab 3",
    status: "Active", section: "Section B", schedule: "Mon & Thu · 02:00 PM - 03:30 PM",
    description: "OSI and TCP/IP models, routing and switching, congestion control, network security fundamentals and packet analysis labs.",
    enrolled: true, progress: 58, lastActive: "2 days ago",
    officeHours: "Mon & Thu 11:00 AM - 12:30 PM (Room 415)",
    learningOutcomes: [
      "Explain layered network architectures and protocol operation.",
      "Configure routing and analyze traffic with Wireshark.",
      "Evaluate congestion control and basic network security mechanisms.",
    ],
  },
  {
    id: "cse-320", code: "CSE-320", title: "Web Development", department: "CSE",
    credits: 3.0, semester: "Fall 2026 · 8th Semester", instructor: "Doc. Dr. Jelena Novak", room: "Lab 1",
    status: "Active", section: "Section A", schedule: "Tue & Thu · 10:00 AM - 12:00 PM",
    description: "Modern full-stack web development: semantic HTML/CSS, JavaScript, React and Next.js, REST APIs, authentication and deployment.",
    enrolled: true, progress: 82, lastActive: "Today",
    officeHours: "Tue & Thu 01:00 PM - 02:30 PM (Room 402)",
    learningOutcomes: [
      "Build responsive, accessible web interfaces with modern frameworks.",
      "Design and consume REST APIs with authentication and validation.",
      "Deploy and monitor a production web application.",
    ],
  },
  {
    id: "cse-201", code: "CSE-201", title: "Data Structures", department: "CSE",
    credits: 3.0, semester: "Fall 2026 · 8th Semester", instructor: "Dr. Arif Chowdhury", room: "Room 101",
    status: "Active", section: "Section C", schedule: "Mon & Wed · 09:00 AM - 10:30 AM",
    description: "Arrays, linked lists, stacks, queues, trees, graphs, hashing, sorting and searching with complexity analysis.",
    enrolled: true, progress: 70, lastActive: "Yesterday",
    officeHours: "Wed 12:00 PM - 02:00 PM (Room 410)",
    learningOutcomes: [
      "Choose appropriate data structures for a given problem.",
      "Implement trees, graphs and hash tables from scratch.",
      "Analyze time and space complexity of algorithms.",
    ],
  },
  {
    id: "cse-401", code: "CSE-401", title: "Artificial Intelligence", department: "CSE",
    credits: 3.0, semester: "Fall 2026 · 8th Semester", instructor: "Prof. Dr. Milan Stanković", room: "Room 312",
    status: "Active", section: "Section A", schedule: "Sun & Thu · 02:00 PM - 03:30 PM",
    description: "Search algorithms, knowledge representation, machine learning fundamentals, neural networks and intelligent agents.",
    enrolled: true, progress: 45, lastActive: "3 days ago",
    officeHours: "Thu 11:00 AM - 01:00 PM (Room 420)",
    learningOutcomes: [
      "Implement informed and uninformed search strategies.",
      "Model problems with logic and probabilistic reasoning.",
      "Train and evaluate basic machine learning models.",
    ],
  },
  {
    id: "cse-410", code: "CSE-410", title: "Machine Learning Lab", department: "CSE",
    credits: 2.0, semester: "Spring 2027 · 9th Semester", instructor: "Prof. Dr. Milan Stanković", room: "AI Lab",
    status: "Upcoming", section: "Section A", schedule: "Wed · 02:00 PM - 05:00 PM",
    description: "Hands-on lab: data preprocessing, model training, evaluation and deployment of machine learning pipelines.",
  },
  {
    id: "eee-301", code: "EEE-301", title: "Digital Signal Processing", department: "EEE",
    credits: 3.0, semester: "Fall 2026 · 7th Semester", instructor: "Dr. Ivana Petrović", room: "Room 215",
    status: "Active", section: "Section A", schedule: "Mon & Wed · 11:00 AM - 12:30 PM",
    description: "Discrete-time signals, DFT/FFT, FIR/IIR filter design and spectral analysis.",
  },
  {
    id: "eee-305", code: "EEE-305", title: "Embedded Systems Lab", department: "EEE",
    credits: 2.0, semester: "Fall 2026 · 7th Semester", instructor: "Engr. Marko Jovanović", room: "Embedded Lab",
    status: "Full", section: "Section B", schedule: "Tue · 02:00 PM - 05:00 PM",
    description: "Microcontroller programming, sensors, interrupts and real-time embedded applications.",
  },
  {
    id: "bba-302", code: "BBA-302", title: "Marketing Management", department: "BBA",
    credits: 3.0, semester: "Fall 2026 · 6th Semester", instructor: "Dr. Sara Nikolić", room: "Room 108",
    status: "Active", section: "Section A", schedule: "Sun & Tue · 11:00 AM - 12:30 PM",
    description: "Market segmentation, consumer behavior, branding, pricing and digital marketing strategy.",
  },
  {
    id: "bba-310", code: "BBA-310", title: "Business Communication", department: "BBA",
    credits: 2.0, semester: "Fall 2026 · 6th Semester", instructor: "Ms. Ana Kovač", room: "Room 110",
    status: "Active", section: "Section A", schedule: "Thu · 09:00 AM - 11:00 AM",
    description: "Professional writing, presentations, negotiation and workplace communication skills.",
  },
  {
    id: "eng-201", code: "ENG-201", title: "Academic Writing & Research", department: "ENG",
    credits: 2.0, semester: "Fall 2026 · 4th Semester", instructor: "Dr. Emily Hart", room: "Room 205",
    status: "Active", section: "Section A", schedule: "Mon · 09:00 AM - 11:00 AM",
    description: "Academic essay structure, citation styles, research methods and critical reading.",
  },
  {
    id: "eng-305", code: "ENG-305", title: "Modern English Literature", department: "ENG",
    credits: 3.0, semester: "Spring 2027 · 7th Semester", instructor: "Prof. Dr. James Whitfield", room: "Room 207",
    status: "Upcoming", section: "Section A", schedule: "Wed & Thu · 11:00 AM - 12:30 PM",
    description: "Major works and movements in 20th and 21st century English literature.",
  },
  {
    id: "law-301", code: "LAW-301", title: "Constitutional Law", department: "LAW",
    credits: 3.0, semester: "Fall 2026 · 5th Semester", instructor: "Adv. Nikola Đorđević", room: "Moot Court Room",
    status: "Active", section: "Section A", schedule: "Tue & Thu · 11:00 AM - 12:30 PM",
    description: "Constitutional principles, fundamental rights, judicial review and separation of powers.",
  },
  {
    id: "law-315", code: "LAW-315", title: "Cyber Law & IT Regulation", department: "LAW",
    credits: 2.0, semester: "Fall 2026 · 7th Semester", instructor: "Dr. Milica Stojanović", room: "Room 310",
    status: "Active", section: "Section A", schedule: "Wed · 02:00 PM - 04:00 PM",
    description: "Data protection, e-commerce regulation, intellectual property and cybercrime law.",
  },
];

export const enrolledCourses = catalogCourses.filter((c) => c.enrolled);

export type SubmissionType = "File Upload" | "Text Entry" | "Both";

export interface StudentAssignment {
  id: string;
  title: string;
  courseCode: string;
  courseTitle: string;
  instructor: string;
  dueDate: string;
  dueTime: string;
  dueLabel: string;
  totalMarks: number;
  submissionType: SubmissionType;
  latePolicy: string;
  instructions: string;
  referenceFile: { name: string; size: string } | null;
  status: "pending" | "submitted" | "graded";
  statusLabel: string;
  score?: string;
  feedback?: string;
  gradedDate?: string;
  submittedFile?: string;
  submittedText?: string;
  studentComments?: string;
}

export const studentAssignments: StudentAssignment[] = [
  {
    id: "asg-1",
    title: "Assignment 04: Normalization and Functional Dependencies",
    courseCode: "CSE-305", courseTitle: "Database Management Systems", instructor: "Dr. Rahman",
    dueDate: "Oct 25, 2026", dueTime: "11:59 PM", dueLabel: "3 Days Remaining",
    totalMarks: 10, submissionType: "Both",
    latePolicy: "10% deduction per day, up to 3 days late. Submissions after that are not accepted.",
    instructions:
      "Complete the 5 normalization problems in the reference file. Demonstrate step-by-step minimal key generation and BCNF decomposition without loss of dependency, and write a short summary of your approach in the text entry.",
    referenceFile: { name: "Assignment04_Normalization_Problems.pdf", size: "1.4 MB" },
    status: "pending", statusLabel: "3 Days Remaining",
  },
  {
    id: "asg-2",
    title: "UML Architecture & Class Diagrams Specification",
    courseCode: "CSE-311", courseTitle: "Software Engineering", instructor: "Dr. Hasan Mahmud",
    dueDate: "Oct 30, 2026", dueTime: "11:59 PM", dueLabel: "Open for Submission",
    totalMarks: 10, submissionType: "File Upload",
    latePolicy: "5% deduction per day, up to 5 days late.",
    instructions:
      "Design the UML class, sequence and use-case diagrams for the university library system described in class. Export all diagrams as a single PDF with a one-page design rationale.",
    referenceFile: { name: "Library_System_Case_Study.pdf", size: "860 KB" },
    status: "pending", statusLabel: "Open for Submission",
  },
  {
    id: "asg-3",
    title: "Packet Trace Routing & Wireshark Lab Analysis",
    courseCode: "CSE-315", courseTitle: "Computer Networks", instructor: "Ms. Farhana Sultana",
    dueDate: "Oct 14, 2026", dueTime: "11:59 PM", dueLabel: "Submitted on Oct 14",
    totalMarks: 10, submissionType: "File Upload",
    latePolicy: "10% deduction per day, up to 3 days late.",
    instructions:
      "Capture the routing lab traffic in Wireshark, identify the OSPF hello and LSA packets, and submit a lab report with annotated screenshots.",
    referenceFile: { name: "Wireshark_Lab_Guide.pdf", size: "2.1 MB" },
    status: "graded", statusLabel: "Submitted (Graded: 9/10)",
    score: "9 / 10",
    feedback:
      "Excellent packet analysis — OSPF adjacency states are identified correctly with clear annotations. One mark deducted: the LSA flooding explanation misses the role of the DR/BDR election on broadcast segments. Overall a strong lab report.",
    gradedDate: "Oct 18, 2026",
    submittedFile: "Wireshark_Lab_Report_Shahriar_Kabir.pdf",
    studentComments: "Captured on the Lab 3 topology during the Monday session.",
  },
  {
    id: "asg-4",
    title: "A* Algorithm Graph Search Implementation",
    courseCode: "CSE-401", courseTitle: "Artificial Intelligence", instructor: "Prof. Dr. Milan Stanković",
    dueDate: "Nov 05, 2026", dueTime: "05:00 PM", dueLabel: "Upcoming",
    totalMarks: 10, submissionType: "Both",
    latePolicy: "No late submissions accepted for programming assignments.",
    instructions:
      "Implement A* search for the Romania route-finding problem, compare it with uniform-cost search, and explain your heuristic choice in the text entry.",
    referenceFile: { name: "Romania_Map_Graph_Data.zip", size: "420 KB" },
    status: "pending", statusLabel: "Upcoming",
  },
  {
    id: "asg-5",
    title: "Responsive Landing Page Reflection & Code Review",
    courseCode: "CSE-320", courseTitle: "Web Development", instructor: "Doc. Dr. Jelena Novak",
    dueDate: "Oct 28, 2026", dueTime: "11:59 PM", dueLabel: "Open for Submission",
    totalMarks: 10, submissionType: "Text Entry",
    latePolicy: "5% deduction per day, up to 4 days late.",
    instructions:
      "Write a 600–800 word reflection on the responsive techniques used in your landing page project: layout strategy, breakpoints, accessibility checks and what you would refactor. Paste the repository link at the end.",
    referenceFile: null,
    status: "submitted", statusLabel: "Submitted · Evaluation Pending",
    submittedText:
      "My landing page uses a mobile-first layout with CSS grid for the hero and feature sections. I chose breakpoints at 640px and 1024px after testing on real devices… Repository: github.com/shahriar/landing-page",
    studentComments: "Submitted ahead of the deadline for early feedback.",
  },
  {
    id: "asg-6",
    title: "Assignment 03: Relational Algebra & Complex SQL Queries",
    courseCode: "CSE-305", courseTitle: "Database Management Systems", instructor: "Dr. Rahman",
    dueDate: "Oct 12, 2026", dueTime: "11:59 PM", dueLabel: "Completed",
    totalMarks: 10, submissionType: "File Upload",
    latePolicy: "10% deduction per day, up to 3 days late.",
    instructions: "Implement the schema and write queries utilizing grouping, CTEs, and correlated subqueries.",
    referenceFile: { name: "University_DB_Schema.sql", size: "310 KB" },
    status: "graded", statusLabel: "Graded: 9.5 / 10",
    score: "9.5 / 10",
    feedback:
      "Very clean SQL — CTE usage is idiomatic and the correlated subquery is correct. Half a mark deducted for missing an index suggestion on the enrollment table.",
    gradedDate: "Oct 16, 2026",
    submittedFile: "Assignment03_SQL_Shahriar_Kabir.pdf",
    studentComments: "",
  },
];

export interface StudentNotice {
  id: string;
  category: "Exam" | "Academic" | "Administrative" | "Event";
  date: string;
  title: string;
  description: string;
  fullBody: string;
  publisher: string;
  audience: string;
  attachment: { name: string; size: string } | null;
}

export const NOTICE_CATEGORIES = ["All", "Exam", "Academic", "Administrative", "Event"] as const;

export const studentNotices: StudentNotice[] = [
  {
    id: "n-1", category: "Exam", date: "Oct 24, 2026",
    title: "Final Examination Schedule Fall 2026",
    description: "The draft schedule for Fall 2026 final exams has been published. Please review and report any clashes by November 2nd.",
    fullBody:
      "The Controller of Examinations hereby notifies all undergraduate and postgraduate students of Alfa BK University that the official Fall 2026 semester final examination routine has been published. Students must verify their enrolled course codes, examination hall allocations, seat numbers and slot sequences from the Exam Routine page. In case of dual course exam clashes, notify the academic desk before November 2nd, 2026. Admit cards will be available for download from the student portal one week before the first examination.",
    publisher: "Office of the Controller of Exams",
    audience: "All Students",
    attachment: { name: "Fall2026_Final_Exam_Routine.pdf", size: "540 KB" },
  },
  {
    id: "n-2", category: "Administrative", date: "Oct 22, 2026",
    title: "University Closed for Eid-ul-Adha Holiday",
    description: "All academic and administrative operations will remain closed from October 28th to November 4th in observation of Eid-ul-Adha.",
    fullBody:
      "In observance of Eid-ul-Adha, Alfa BK University academic faculties, administrative units, research centers, and central library services will be closed from October 28th through November 4th, 2026. Standard lectures, laboratories, and student advising hours will resume as scheduled on Thursday, November 5th. Online library resources remain accessible during the closure.",
    publisher: "Registrar Office",
    audience: "All Students & Staff",
    attachment: null,
  },
  {
    id: "n-3", category: "Academic", date: "Oct 19, 2026",
    title: "New Library Hours and Extended Night Access",
    description: "Starting next semester, the central library will remain open until 10:00 PM on weekdays with strict quiet study rules.",
    fullBody:
      "To assist students in midterm preparation and collaborative thesis research, the Central University Library announces extended operational hours. Study halls on the 2nd and 3rd floors will remain accessible until 10:00 PM, Sunday through Thursday. Digital database access and e-book borrowing kiosks remain accessible 24/7 through the student portal. Quiet study rules apply after 6:00 PM.",
    publisher: "Chief Librarian",
    audience: "All Students",
    attachment: { name: "Library_Hours_Fall2026.pdf", size: "210 KB" },
  },
  {
    id: "n-4", category: "Event", date: "Oct 15, 2026",
    title: "Inter-Department Programming Contest Registration",
    description: "Registration is now open for the annual ABK Hackathon. Form a team of 3 and register before the end of this week.",
    fullBody:
      "The Department of Computer Science & Engineering invites all software enthusiasts, coders, and designers to participate in the Annual ABK Hackathon & Competitive Programming Sprint. Teams of three students may enter; cross-department teams are encouraged. Cash prizes, trophies and industry internship placements will be awarded to the top podium finishes. Registration closes this Thursday at 5:00 PM through the student portal.",
    publisher: "Department of CSE",
    audience: "CSE Students",
    attachment: { name: "ABK_Hackathon_Rules.pdf", size: "380 KB" },
  },
  {
    id: "n-5", category: "Academic", date: "Oct 12, 2026",
    title: "Course Registration & Add/Drop Window — Fall 2026",
    description: "The add/drop window for Fall 2026 courses closes on October 30th. Late changes require advisor approval.",
    fullBody:
      "Students may add or drop courses for the Fall 2026 semester through the Course Catalog until October 30th, 2026. After this date, any change to enrolled courses requires written approval from the academic advisor and the department head, and dropped courses will appear on the transcript with a 'W' grade. Please confirm your final enrolled course list and credit load before the window closes.",
    publisher: "Academic Affairs Office",
    audience: "All Students",
    attachment: null,
  },
  {
    id: "n-6", category: "Exam", date: "Oct 08, 2026",
    title: "Midterm Examination Seat Plan Published",
    description: "Seat plans for the Fall 2026 midterm examinations are now available on the Exam Routine page.",
    fullBody:
      "The midterm examination seat plan for Fall 2026 has been published. Each student can view their assigned examination hall, room and seat number on the Exam Routine page of the student portal. Students must arrive at least 15 minutes before the examination with their student ID card. Mobile phones and smart watches are not permitted inside the examination hall.",
    publisher: "Office of the Controller of Exams",
    audience: "All Students",
    attachment: { name: "Midterm_Seat_Plan_Fall2026.pdf", size: "690 KB" },
  },
];

export type ExamType = "Midterm" | "Final" | "Practical-Viva" | "Supplementary" | "Quiz";
export const EXAM_TYPES: ExamType[] = ["Midterm", "Final", "Practical-Viva", "Supplementary", "Quiz"];

export interface StudentExam {
  id: string;
  type: ExamType;
  course: string;
  code: string;
  date: string;
  time: string;
  room: string;
  building: string;
  seatNumber: string;
}

const examRows = (
  type: ExamType,
  rows: Array<[string, string, string, string, string, string, string]>
): StudentExam[] =>
  rows.map(([course, code, date, time, room, building, seatNumber], i) => ({
    id: `${type}-${i + 1}`, type, course, code, date, time, room, building, seatNumber,
  }));

export const studentExams: StudentExam[] = [
  ...examRows("Midterm", [
    ["Database Management Systems", "CSE-305", "Oct 12, 2026", "10:00 AM - 11:30 AM", "Exam Hall A", "Academic Block 1, 2nd Floor", "Seat No. 42"],
    ["Software Engineering", "CSE-311", "Oct 14, 2026", "10:00 AM - 11:30 AM", "Room 302", "Academic Block 2, 3rd Floor", "Seat No. 17"],
    ["Computer Networks", "CSE-315", "Oct 16, 2026", "02:00 PM - 03:30 PM", "Exam Hall B", "Academic Block 1, 1st Floor", "Seat No. 63"],
    ["Web Development", "CSE-320", "Oct 19, 2026", "10:00 AM - 11:30 AM", "Lab 1", "Academic Block 2, 1st Floor", "Seat No. 08"],
    ["Data Structures", "CSE-201", "Oct 21, 2026", "02:00 PM - 03:30 PM", "Room 204", "Academic Block 1, 2nd Floor", "Seat No. 29"],
    ["Artificial Intelligence", "CSE-401", "Oct 23, 2026", "10:00 AM - 11:30 AM", "Room 312", "Academic Block 2, 3rd Floor", "Seat No. 51"],
  ]),
  ...examRows("Final", [
    ["Database Management Systems", "CSE-305", "Dec 14, 2026", "09:00 AM - 12:00 PM", "Auditorium Main", "Central Hall", "Seat No. 42"],
    ["Software Engineering", "CSE-311", "Dec 16, 2026", "09:00 AM - 12:00 PM", "Exam Hall A", "Academic Block 1", "Seat No. 17"],
    ["Computer Networks", "CSE-315", "Dec 18, 2026", "01:30 PM - 04:30 PM", "Exam Hall B", "Academic Block 1", "Seat No. 63"],
    ["Web Development", "CSE-320", "Dec 21, 2026", "09:00 AM - 12:00 PM", "Lab 1", "Academic Block 2", "Seat No. 08"],
    ["Data Structures", "CSE-201", "Dec 23, 2026", "09:00 AM - 12:00 PM", "Room 204", "Academic Block 1", "Seat No. 29"],
    ["Artificial Intelligence", "CSE-401", "Dec 28, 2026", "01:30 PM - 04:30 PM", "Room 312", "Academic Block 2", "Seat No. 51"],
  ]),
  ...examRows("Practical-Viva", [
    ["Database Management Systems Lab Viva", "CSE-305", "Dec 10, 2026", "10:00 AM - 01:00 PM", "DB Lab", "Academic Block 2, 2nd Floor", "Serial No. 12"],
    ["Computer Networks Practical", "CSE-315", "Dec 11, 2026", "02:00 PM - 05:00 PM", "Lab 3", "Academic Block 1, 1st Floor", "Workstation 07"],
    ["Web Development Project Viva", "CSE-320", "Dec 13, 2026", "10:00 AM - 01:00 PM", "Lab 1", "Academic Block 2, 1st Floor", "Serial No. 05"],
  ]),
  ...examRows("Supplementary", [
    ["Data Structures (Supplementary)", "CSE-201", "Jan 12, 2027", "10:00 AM - 01:00 PM", "Room 101", "Academic Block 1, Ground Floor", "Seat No. 03"],
  ]),
  ...examRows("Quiz", [
    ["Database Management Systems — Quiz 02", "CSE-305", "Oct 26, 2026", "09:00 AM - 09:15 AM", "Online (Student Portal)", "—", "Online"],
    ["Software Engineering — Quiz 02", "CSE-311", "Nov 02, 2026", "11:00 AM - 11:15 AM", "Room 204", "Academic Block 2", "Seat No. 17"],
  ]),
];

export const DOCUMENT_CATEGORIES = [
  "All", "Academic Calendar", "Exam", "Forms", "Policies", "Notices",
] as const;

export interface StudentDocument {
  id: string;
  title: string;
  category: Exclude<(typeof DOCUMENT_CATEGORIES)[number], "All">;
  audience: string;
  fileType: string;
  fileSize: string;
  date: string;
  description: string;
}

export const studentDocuments: StudentDocument[] = [
  { id: "doc-1", title: "Academic Calendar — Fall 2026", category: "Academic Calendar", audience: "All Students", fileType: "PDF", fileSize: "1.2 MB", date: "Sep 01, 2026", description: "Semester start/end, registration and add/drop deadlines, examination weeks and holidays." },
  { id: "doc-2", title: "Final Examination Routine — Fall 2026", category: "Exam", audience: "All Students", fileType: "PDF", fileSize: "540 KB", date: "Oct 24, 2026", description: "Official final exam dates, halls and seat plan instructions." },
  { id: "doc-3", title: "Midterm Seat Plan — Fall 2026", category: "Exam", audience: "All Students", fileType: "PDF", fileSize: "690 KB", date: "Oct 08, 2026", description: "Hall-wise seat allocation for midterm examinations." },
  { id: "doc-4", title: "Course Add/Drop Form", category: "Forms", audience: "All Students", fileType: "PDF", fileSize: "180 KB", date: "Sep 05, 2026", description: "Form for adding or dropping a course after the online window closes." },
  { id: "doc-5", title: "Semester Leave Application Form", category: "Forms", audience: "All Students", fileType: "DOCX", fileSize: "95 KB", date: "Sep 05, 2026", description: "Application form for semester leave with guardian signature section." },
  { id: "doc-6", title: "Transcript Request Form", category: "Forms", audience: "All Students", fileType: "PDF", fileSize: "150 KB", date: "Sep 10, 2026", description: "Request an official transcript from the Registrar Office." },
  { id: "doc-7", title: "Student Code of Conduct & Examination Policy", category: "Policies", audience: "All Students", fileType: "PDF", fileSize: "2.4 MB", date: "Aug 28, 2026", description: "Academic integrity, examination rules and disciplinary procedures." },
  { id: "doc-8", title: "Grading Policy & Grade Scheme", category: "Policies", audience: "All Students", fileType: "PDF", fileSize: "420 KB", date: "Aug 28, 2026", description: "Assignment 10 + Quiz 10 + Midterm 30 + Final 50 = 100, grade points and CGPA calculation." },
  { id: "doc-9", title: "Tuition Fee & Refund Policy", category: "Policies", audience: "All Students", fileType: "PDF", fileSize: "610 KB", date: "Aug 30, 2026", description: "Fee installments, late payment charges and refund rules." },
  { id: "doc-10", title: "Notice: Eid-ul-Adha Holiday Closure", category: "Notices", audience: "All Students & Staff", fileType: "PDF", fileSize: "120 KB", date: "Oct 22, 2026", description: "University closure notice for the Eid-ul-Adha holiday." },
  { id: "doc-11", title: "Academic Calendar — Spring 2027 (Tentative)", category: "Academic Calendar", audience: "All Students", fileType: "PDF", fileSize: "1.1 MB", date: "Oct 20, 2026", description: "Tentative Spring 2027 semester dates and registration window." },
];

export const academicCalendar = {
  semesterName: "Fall 2026",
  semesterStart: "Sep 06, 2026",
  semesterEnd: "Dec 31, 2026",
  registrationDeadline: "Sep 17, 2026",
  addDropDeadline: "Oct 30, 2026",
  midtermStart: "Oct 12, 2026",
  finalExamStart: "Dec 14, 2026",
  currentWeek: "Week 8 of 16",
  events: [
    { date: "Sep 06, 2026", title: "Semester Classes Begin", type: "Semester", detail: "First day of Fall 2026 classes (Sunday)." },
    { date: "Sep 17, 2026", title: "Course Registration Deadline", type: "Registration", detail: "Last day to complete Fall 2026 course registration." },
    { date: "Oct 12, 2026", title: "Midterm Examinations Begin", type: "Exam", detail: "Midterm exams run Oct 12–23. See Exam Routine for seat plan." },
    { date: "Oct 28 – Nov 04, 2026", title: "Eid-ul-Adha Holiday", type: "Holiday", detail: "University closed; classes resume Thursday, November 5." },
    { date: "Oct 30, 2026", title: "Add/Drop Deadline", type: "Registration", detail: "Last day to add or drop courses without a 'W' grade." },
    { date: "Dec 10, 2026", title: "Practical & Viva Examinations", type: "Exam", detail: "Lab practicals and project vivas, Dec 10–13." },
    { date: "Dec 14, 2026", title: "Final Examinations Begin", type: "Exam", detail: "Final exams run Dec 14–28. Download your admit card in advance." },
    { date: "Dec 31, 2026", title: "Semester Ends", type: "Semester", detail: "Fall 2026 semester officially ends; results published in January." },
    { date: "Jan 12, 2027", title: "Supplementary Examinations", type: "Exam", detail: "Supplementary exams for eligible students." },
  ],
};

export interface RoutineSlot {
  day: (typeof WEEK_DAYS)[number];
  time: string;
  subject: string;
  code: string;
  instructor: string;
  room: string;
  bgColor: string;
  roomColor?: string;
  type?: string;
}

export const routineSchedule: RoutineSlot[] = [
  { day: "Sunday", time: "09:00 AM", subject: "Database Management Systems", code: "CSE-305", instructor: "Dr. Rahman", room: "Room 302", bgColor: "bg-[#131F33] hover:bg-[#1a2b47]", roomColor: "text-[#D5A754]", type: "Theory Lecture" },
  { day: "Sunday", time: "11:00 AM", subject: "Software Engineering", code: "CSE-311", instructor: "Dr. Hasan Mahmud", room: "Room 204", bgColor: "bg-[#1B4D3E] hover:bg-[#236350]", roomColor: "text-emerald-300", type: "Theory Lecture" },
  { day: "Sunday", time: "02:00 PM", subject: "Artificial Intelligence", code: "CSE-401", instructor: "Prof. Dr. Milan Stanković", room: "Room 312", bgColor: "bg-[#2D4F50] hover:bg-[#386263]", roomColor: "text-teal-300", type: "Theory Lecture" },
  { day: "Monday", time: "09:00 AM", subject: "Data Structures", code: "CSE-201", instructor: "Dr. Arif Chowdhury", room: "Room 101", bgColor: "bg-[#2E5E8A] hover:bg-[#3974aa]", roomColor: "text-sky-300", type: "Theory Lecture" },
  { day: "Monday", time: "02:00 PM", subject: "Computer Networks", code: "CSE-315", instructor: "Ms. Farhana Sultana", room: "Lab 3", bgColor: "bg-[#8C5326] hover:bg-[#a6622d]", roomColor: "text-amber-300", type: "Practical Lab" },
  { day: "Tuesday", time: "09:00 AM", subject: "Database Management Systems", code: "CSE-305", instructor: "Dr. Rahman", room: "Room 302", bgColor: "bg-[#131F33] hover:bg-[#1a2b47]", roomColor: "text-[#D5A754]", type: "Theory Lecture" },
  { day: "Tuesday", time: "10:00 AM", subject: "Web Development", code: "CSE-320", instructor: "Doc. Dr. Jelena Novak", room: "Lab 1", bgColor: "bg-[#5B3A8E] hover:bg-[#6d47a8]", roomColor: "text-violet-300", type: "Practical Lab" },
  { day: "Wednesday", time: "09:00 AM", subject: "Data Structures", code: "CSE-201", instructor: "Dr. Arif Chowdhury", room: "Room 101", bgColor: "bg-[#2E5E8A] hover:bg-[#3974aa]", roomColor: "text-sky-300", type: "Theory Lecture" },
  { day: "Wednesday", time: "11:00 AM", subject: "Software Engineering", code: "CSE-311", instructor: "Dr. Hasan Mahmud", room: "Room 204", bgColor: "bg-[#1B4D3E] hover:bg-[#236350]", roomColor: "text-emerald-300", type: "Theory Lecture" },
  { day: "Thursday", time: "10:00 AM", subject: "Web Development", code: "CSE-320", instructor: "Doc. Dr. Jelena Novak", room: "Lab 1", bgColor: "bg-[#5B3A8E] hover:bg-[#6d47a8]", roomColor: "text-violet-300", type: "Practical Lab" },
  { day: "Thursday", time: "02:00 PM", subject: "Computer Networks", code: "CSE-315", instructor: "Ms. Farhana Sultana", room: "Lab 3", bgColor: "bg-[#8C5326] hover:bg-[#a6622d]", roomColor: "text-amber-300", type: "Theory Lecture" },
  { day: "Thursday", time: "04:00 PM", subject: "Artificial Intelligence", code: "CSE-401", instructor: "Prof. Dr. Milan Stanković", room: "Room 312", bgColor: "bg-[#2D4F50] hover:bg-[#386263]", roomColor: "text-teal-300", type: "Interactive Workshop" },
];

export const routineTimeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];

export interface ResultCourse {
  name: string;
  code: string;
  credit: number;
  marks: number | null;
  grade: string;
  gradePoint: string;
  components: { assignment: number | null; quiz: number | null; midterm: number | null; final: number | null };
}

export const currentSemesterResults: ResultCourse[] = [
  { name: "Database Management Systems", code: "CSE-305", credit: 3.0, marks: null, grade: "In Progress", gradePoint: "Pending", components: { assignment: 9.5, quiz: 9, midterm: 26, final: null } },
  { name: "Software Engineering", code: "CSE-311", credit: 3.0, marks: null, grade: "In Progress", gradePoint: "Pending", components: { assignment: 8.5, quiz: 8, midterm: 24, final: null } },
  { name: "Computer Networks", code: "CSE-315", credit: 3.0, marks: null, grade: "In Progress", gradePoint: "Pending", components: { assignment: 9, quiz: 7.5, midterm: 23, final: null } },
  { name: "Web Development", code: "CSE-320", credit: 3.0, marks: null, grade: "In Progress", gradePoint: "Pending", components: { assignment: 9, quiz: 9.5, midterm: 27, final: null } },
  { name: "Data Structures", code: "CSE-201", credit: 3.0, marks: null, grade: "In Progress", gradePoint: "Pending", components: { assignment: 8, quiz: 8.5, midterm: 25, final: null } },
  { name: "Artificial Intelligence", code: "CSE-401", credit: 3.0, marks: null, grade: "In Progress", gradePoint: "Pending", components: { assignment: 8.5, quiz: 7, midterm: 22, final: null } },
];

export const previousSemesterResults: ResultCourse[] = [
  { name: "Object Oriented Programming", code: "CSE-202", credit: 3.0, marks: 92, grade: "A+", gradePoint: "4.00", components: { assignment: 9.5, quiz: 9, midterm: 27.5, final: 46 } },
  { name: "Theory of Computation", code: "CSE-301", credit: 3.0, marks: 84, grade: "A", gradePoint: "3.75", components: { assignment: 8.5, quiz: 8, midterm: 24.5, final: 43 } },
  { name: "Microprocessors & Interfacing", code: "CSE-303", credit: 3.0, marks: 88, grade: "A+", gradePoint: "4.00", components: { assignment: 9, quiz: 8.5, midterm: 26, final: 44.5 } },
  { name: "Data Communication", code: "CSE-309", credit: 3.0, marks: 78, grade: "A-", gradePoint: "3.50", components: { assignment: 8, quiz: 7.5, midterm: 22.5, final: 40 } },
  { name: "Discrete Mathematics", code: "GED-103", credit: 3.0, marks: 89, grade: "A+", gradePoint: "4.00", components: { assignment: 9, quiz: 9, midterm: 26, final: 45 } },
];
