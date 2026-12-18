import { getDaysAgoISO, getTodayISO } from '../utils/formatters';

const TODAY = getTodayISO();
const YESTERDAY = getDaysAgoISO(1);
const TWO_DAYS_AGO = getDaysAgoISO(2);
const THREE_DAYS_AGO = getDaysAgoISO(3);
const FOUR_DAYS_AGO = getDaysAgoISO(4);
const FIVE_DAYS_AGO = getDaysAgoISO(5);

export const MOBILE_SEED_DATA = {
  schoolProfile: {
    systemName: 'School Management System',
    schoolName: 'Sunrise Public Inter College',
    shortCode: 'SPIC',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    board: 'UP Board & CBSE',
    udiseCode: '09270401208',
    trustName: 'Shiksha Vikas Samiti Trust, Uttar Pradesh',
    phone: '0522-2324510',
  },

  activeSession: '2025-26',

  // 8 Android App Enabled Roles (per docs/ROLE_PLATFORM_MATRIX.md)
  mobileAccounts: [
    {
      role: 'parent',
      label: 'Parent / Guardian',
      subtitle: 'Aarav (10-A) & Ananya (6-B)',
      badge: 'Primary App',
      color: '#2563eb',
      username: 'parent@schoolerp.edu.in',
      password: 'password123',
      name: 'Shri Rameshwar Prasad Tiwari',
      designation: 'Guardian • Aliganj, Lucknow',
      studentIds: ['STU-001', 'STU-002'],
    },
    {
      role: 'manager',
      label: 'Manager (Top Level)',
      subtitle: 'Executive KPIs & Approvals',
      badge: 'Web + App',
      color: '#7c3aed',
      username: 'manager@schoolerp.edu.in',
      password: 'password123',
      name: 'Shri Raghavendra Nath Shukla',
      designation: 'School Manager & Managing Trustee',
      staffId: 'STF-000',
    },
    {
      role: 'principal',
      label: 'Principal',
      subtitle: 'Pradhanacharya • Campus Command',
      badge: 'Web + App',
      color: '#ea580c',
      username: 'principal@schoolerp.edu.in',
      password: 'password123',
      name: 'Dr. Arvind Kumar Mishra',
      designation: 'Principal (M.Sc., Ph.D., B.Ed.)',
      staffId: 'STF-001',
    },
    {
      role: 'vice_principal',
      label: 'Vice Principal',
      subtitle: 'Proxy Roster & Discipline Ops',
      badge: 'Web + App',
      color: '#d97706',
      username: 'viceprincipal@schoolerp.edu.in',
      password: 'password123',
      name: 'Smt. Vandana Srivastava',
      designation: 'Vice Principal & Academic Coordinator',
      staffId: 'STF-018',
    },
    {
      role: 'class_teacher',
      label: 'Class Teacher',
      subtitle: 'Class 10-A • Attendance & Leaves',
      badge: 'Web + App',
      color: '#059669',
      username: 'classteacher@schoolerp.edu.in',
      password: 'password123',
      name: 'Shri Rajesh Kumar Sharma',
      designation: 'Class Teacher (10-A) & PGT Physics',
      staffId: 'STF-002',
      assignedClass: 'Class 10-A',
    },
    {
      role: 'subject_teacher',
      label: 'Subject Teacher',
      subtitle: 'TGT Mathematics • Homework & Marks',
      badge: 'Web + App',
      color: '#0d9488',
      username: 'subjectteacher@schoolerp.edu.in',
      password: 'password123',
      name: 'Smt. Sunita Verma',
      designation: 'Subject Teacher (TGT Mathematics)',
      staffId: 'STF-003',
    },
    {
      role: 'transport_incharge',
      label: 'Transport Incharge',
      subtitle: 'Live Bus Trips & Route Alerts',
      badge: 'Web + App',
      color: '#ca8a04',
      username: 'transport@schoolerp.edu.in',
      password: 'password123',
      name: 'Shri Harishankar Shukla',
      designation: 'Transport Incharge & Fleet Lead',
      staffId: 'STF-015',
    },
    {
      role: 'peon',
      label: 'Peon (Support Staff)',
      subtitle: 'Bells, Circulars & Dak Tasks',
      badge: 'App Primary',
      color: '#57534e',
      username: 'peon@schoolerp.edu.in',
      password: 'password123',
      name: 'Shri Ramu Prasad',
      designation: 'Senior Office Peon & Bell Attendant',
      staffId: 'STF-017',
    },
  ],

  // 6 Web-Primary Desk Roles (Documented in Platform Guide on Mobile Login)
  webOnlyRolesInfo: [
    { role: 'Office Clerk', reason: 'SR Register, UDISE+ PEN/APAAR, TC/CC/ID Card A4 Printing & Dak' },
    { role: 'Accountant', reason: 'Dual-Copy Receipt Printer, Fee Counter, Payroll & Cashbook Sheets' },
    { role: 'Examination Incharge', reason: 'Date Sheet Grids, Seating Plan, Admit Cards & Tabulation' },
    { role: 'Librarian', reason: 'ISBN Accession Catalog, Barcode Desk & Book Issue/Return' },
    { role: 'Lab Assistant', reason: 'Physics/Chemistry/Biology/CS Stock & Practical Apparatus Ledger' },
    { role: 'Front Desk / Receptionist', reason: 'Walk-in Admission Desk, Visitor Gate Pass & Call Log' },
  ],

  branches: [
    { id: 'BR-LKO-01', name: 'Sunrise Public Inter College, Aliganj', board: 'UP Board', enrolledStudents: 1420, capacity: 1800, monthlyFeeCollected: 2845000, monthlyExpense: 1780000, pendingDues: 312000 },
    { id: 'BR-LKO-02', name: 'Sunrise Girls Campus, Gomti Nagar', board: 'CBSE', enrolledStudents: 1045, capacity: 1200, monthlyFeeCollected: 2390000, monthlyExpense: 1420000, pendingDues: 185000 },
    { id: 'BR-KNP-01', name: 'Sunrise Academy, Kakadeo Kanpur', board: 'UP Board', enrolledStudents: 890, capacity: 1100, monthlyFeeCollected: 1680000, monthlyExpense: 1140000, pendingDues: 245000 },
    { id: 'BR-VNS-01', name: 'Sunrise Public Academy, Varanasi', board: 'CBSE', enrolledStudents: 765, capacity: 950, monthlyFeeCollected: 1520000, monthlyExpense: 980000, pendingDues: 164000 },
  ],

  staff: [
    { id: 'STF-001', name: 'Dr. Arvind Kumar Mishra', designation: 'Principal', assignedClass: '', phone: '9415011001', subjects: ['Physics'] },
    { id: 'STF-018', name: 'Smt. Vandana Srivastava', designation: 'Vice Principal', assignedClass: '', phone: '9415011018', subjects: ['English'] },
    { id: 'STF-002', name: 'Shri Rajesh Kumar Sharma', designation: 'PGT Physics (10-A)', assignedClass: 'Class 10-A', phone: '9415011002', subjects: ['Physics', 'Science'] },
    { id: 'STF-003', name: 'Smt. Sunita Verma', designation: 'TGT Mathematics', assignedClass: 'Class 6-B', phone: '9415011003', subjects: ['Mathematics'] },
    { id: 'STF-004', name: 'Shri Alok Tripathi', designation: 'TGT Hindi & Sanskrit', assignedClass: 'Class 9-A', phone: '9415011004', subjects: ['Hindi', 'Sanskrit'] },
    { id: 'STF-006', name: 'Shri Vivek Kumar Yadav', designation: 'PGT Chemistry', assignedClass: 'Class 12-A', phone: '9415011006', subjects: ['Chemistry'] },
    { id: 'STF-007', name: 'Smt. Anjali Srivastava', designation: 'TGT English', assignedClass: 'Class 8-A', phone: '9415011007', subjects: ['English'] },
    { id: 'STF-008', name: 'Shri Mohd. Tariq Khan', designation: 'TGT Computer Science', assignedClass: 'Class 7-A', phone: '9415011008', subjects: ['Computer Science'] },
    { id: 'STF-010', name: 'Smt. Kavita Singh', designation: 'PTI / Social Science', assignedClass: '', phone: '9415011010', subjects: ['Social Science'] },
  ],

  students: [
    { id: 'STU-001', srNo: 'SPIC/2020/1042', pen: '22140987654', name: 'Aarav Tiwari', className: 'Class 10', section: 'A', rollNo: 1, category: 'General', rteFlag: false, concessionType: 'Sibling Discount', fatherName: 'Shri Rameshwar Prasad Tiwari', fatherMobile: '9415022334', transportRouteId: 'RT-01', transportStop: 'Aliganj Crossing' },
    { id: 'STU-002', srNo: 'SPIC/2023/1815', pen: '22140987912', name: 'Ananya Tiwari', className: 'Class 6', section: 'B', rollNo: 4, category: 'General', rteFlag: false, concessionType: 'Sibling Discount', fatherName: 'Shri Rameshwar Prasad Tiwari', fatherMobile: '9415022334', transportRouteId: 'RT-01', transportStop: 'Aliganj Crossing' },
    { id: 'STU-003', srNo: 'SPIC/2020/1048', pen: '22140987688', name: 'Aditya Narayan Verma', className: 'Class 10', section: 'A', rollNo: 2, category: 'OBC', rteFlag: false, concessionType: 'None', fatherName: 'Shri Hari Shankar Verma', fatherMobile: '9839011223', transportRouteId: 'RT-04', transportStop: 'BKT Highway Mod' },
    { id: 'STU-004', srNo: 'SPIC/2021/1290', pen: '22140988001', name: 'Khushi Gautam', className: 'Class 10', section: 'A', rollNo: 3, category: 'SC', rteFlag: true, concessionType: 'RTE 25% Free Seat', fatherName: 'Shri Ramsevak Gautam', fatherMobile: '9794501122', transportRouteId: '', transportStop: '' },
    { id: 'STU-005', srNo: 'SPIC/2020/1065', pen: '22140988109', name: 'Zaid Ahmad Siddiqui', className: 'Class 10', section: 'A', rollNo: 4, category: 'General', rteFlag: false, concessionType: 'None', fatherName: 'Shri Irfan Ahmad Siddiqui', fatherMobile: '9935012345', transportRouteId: 'RT-03', transportStop: 'Khurram Nagar Chauraha' },
    { id: 'STU-006', srNo: 'SPIC/2022/1504', pen: '22140988240', name: 'Prashant Singh Chauhan', className: 'Class 10', section: 'A', rollNo: 5, category: 'EWS', rteFlag: false, concessionType: 'EWS 50% Concession', fatherName: 'Shri Mahendra Singh Chauhan', fatherMobile: '9450123987', transportRouteId: 'RT-01', transportStop: 'Jankipuram Engineering College' },
  ],

  studentAttendance: {
    [TODAY]: { 'STU-001': 'Present', 'STU-002': 'Present', 'STU-003': 'Present', 'STU-004': 'Absent', 'STU-005': 'Present', 'STU-006': 'Late' },
    [YESTERDAY]: { 'STU-001': 'Present', 'STU-002': 'Present', 'STU-003': 'Absent', 'STU-004': 'Present', 'STU-005': 'Present', 'STU-006': 'Present' },
    [TWO_DAYS_AGO]: { 'STU-001': 'Present', 'STU-002': 'Absent', 'STU-003': 'Present', 'STU-004': 'Present', 'STU-005': 'Present', 'STU-006': 'Present' },
    [THREE_DAYS_AGO]: { 'STU-001': 'Present', 'STU-002': 'Present', 'STU-003': 'Present', 'STU-004': 'Present', 'STU-005': 'Late', 'STU-006': 'Present' },
    [FOUR_DAYS_AGO]: { 'STU-001': 'Present', 'STU-002': 'Present', 'STU-003': 'Present', 'STU-004': 'Present', 'STU-005': 'Present', 'STU-006': 'Present' },
    [FIVE_DAYS_AGO]: { 'STU-001': 'Late', 'STU-002': 'Present', 'STU-003': 'Present', 'STU-004': 'Present', 'STU-005': 'Present', 'STU-006': 'Present' },
  },

  staffAttendance: {
    [TODAY]: { 'STF-001': 'Present', 'STF-018': 'Present', 'STF-002': 'Present', 'STF-003': 'Present', 'STF-004': 'On Leave', 'STF-006': 'Present', 'STF-007': 'Present', 'STF-008': 'Present', 'STF-010': 'Present' },
  },

  leaveRequests: [
    { id: 'LV-001', applicantType: 'Staff', applicantId: 'STF-004', applicantName: 'Shri Alok Tripathi', classOrDept: 'TGT Hindi & Sanskrit', leaveType: 'CL (Casual Leave)', fromDate: TODAY, toDate: TODAY, reason: 'Urgent family ceremony at hometown Barabanki.', status: 'Approved' },
    { id: 'LV-002', applicantType: 'Staff', applicantId: 'STF-002', applicantName: 'Shri Rajesh Kumar Sharma', classOrDept: 'PGT Physics (10-A)', leaveType: 'EL (Earned Leave)', fromDate: getDaysAgoISO(-4), toDate: getDaysAgoISO(-5), reason: 'Attending NCERT Science Pedagogy Workshop in Prayagraj.', status: 'Pending' },
    { id: 'LV-003', applicantType: 'Student', applicantId: 'STU-004', applicantName: 'Khushi Gautam', classOrDept: 'Class 10-A', leaveType: 'Medical / Sick Leave', fromDate: TODAY, toDate: TODAY, reason: 'Viral fever and doctor advised 1 day rest.', status: 'Pending' },
  ],

  substitutions: [
    { id: 'SUBS-001', date: TODAY, absentTeacherId: 'STF-004', classSection: 'Class 10-A', period: 3, subject: 'Hindi', substituteTeacherId: 'STF-002', note: 'Cover Hindi Chapter 4 revision.' },
  ],

  feeStructures: [
    { id: 'FS-MID', classes: ['Class 6', 'Class 7', 'Class 8'], tuitionMonthly: 1850, examFeeAnnual: 1200, labFeeAnnual: 800, annualCharges: 2600 },
    { id: 'FS-SEC', classes: ['Class 9', 'Class 10'], tuitionMonthly: 2300, examFeeAnnual: 1500, labFeeAnnual: 1200, annualCharges: 3000 },
  ],

  feeTransactions: [
    { id: 'TXN-1001', receiptNo: 'RCPT/25-26/0101', studentId: 'STU-001', date: '2025-04-12', quarterLabel: 'Q1 (Apr–Jun) + Annual', netPaid: 13965, paymentMode: 'UPI (BHIM/GPay)', referenceNo: 'UPI-5092817263' },
    { id: 'TXN-1002', receiptNo: 'RCPT/25-26/0248', studentId: 'STU-001', date: '2025-07-15', quarterLabel: 'Q2 (Jul–Sep)', netPaid: 8265, paymentMode: 'Bank Transfer (NEFT)', referenceNo: 'SBI-NEFT-882910' },
    { id: 'TXN-1003', receiptNo: 'RCPT/25-26/0252', studentId: 'STU-002', date: '2025-07-15', quarterLabel: 'Q1 & Q2 (Apr–Sep) + Annual', netPaid: 18035, paymentMode: 'UPI (BHIM/GPay)', referenceNo: 'UPI-5092817999' },
  ],

  expenses: [
    { id: 'EXP-001', voucherNo: 'VCH/25-26/081', date: TODAY, category: 'Transport Fuel', description: 'Diesel refill for 4 school buses (IOCL Aliganj)', amount: 42500, requestedBy: 'Transport Incharge', status: 'Pending Manager Approval' },
    { id: 'EXP-002', voucherNo: 'VCH/25-26/082', date: YESTERDAY, category: 'Lab & Practicals', description: 'Chemistry reagents & Physics optical bench prisms', amount: 18400, requestedBy: 'Lab Assistant', status: 'Pending Manager Approval' },
    { id: 'EXP-003', voucherNo: 'VCH/25-26/079', date: FOUR_DAYS_AGO, category: 'Exam Printing', description: 'Pre-Board question papers & answer booklets', amount: 26000, requestedBy: 'Exam Cell', status: 'Approved' },
  ],

  payrollBatches: [
    { id: 'PAY-2025-12', month: 'December 2025', staffCount: 18, grossSalary: 778500, deductions: 18500, netPayable: 760000, preparedBy: 'Smt. Ritu Saxena (Accountant)', status: 'Pending Manager Approval' },
    { id: 'PAY-2025-11', month: 'November 2025', staffCount: 18, grossSalary: 778500, deductions: 22400, netPayable: 756100, preparedBy: 'Smt. Ritu Saxena (Accountant)', status: 'Approved & Paid' },
  ],

  concessionApprovals: [
    { id: 'CONR-001', studentName: 'Prashant Singh Chauhan', classSection: 'Class 10-A', requestedConcession: 'EWS 50% + Exam Fee Waiver', annualImpact: 15300, reason: 'Father hospitalized; EWS certificate verified.', status: 'Pending Manager Approval' },
  ],

  exams: [
    { id: 'EXM-02', name: 'Half-Yearly (Ardhvaarshik)', status: 'Published' },
    { id: 'EXM-03', name: 'Pre-Board Examination', status: 'Ongoing' },
  ],

  subjects: [
    { name: 'Hindi', code: 'HIN-01', theoryMax: 70, practicalMax: 30 },
    { name: 'English', code: 'ENG-02', theoryMax: 70, practicalMax: 30 },
    { name: 'Mathematics', code: 'MAT-03', theoryMax: 70, practicalMax: 30 },
    { name: 'Science', code: 'SCI-04', theoryMax: 70, practicalMax: 30 },
    { name: 'Social Science', code: 'SST-05', theoryMax: 70, practicalMax: 30 },
    { name: 'Computer Science', code: 'CMP-07', theoryMax: 70, practicalMax: 30 },
  ],

  examMarks: {
    'EXM-02::STU-001::Hindi': { theory: 62, practical: 28 },
    'EXM-02::STU-001::English': { theory: 64, practical: 27 },
    'EXM-02::STU-001::Mathematics': { theory: 67, practical: 29 },
    'EXM-02::STU-001::Science': { theory: 65, practical: 28 },
    'EXM-02::STU-001::Social Science': { theory: 60, practical: 27 },
    'EXM-02::STU-001::Computer Science': { theory: 66, practical: 29 },
    'EXM-02::STU-002::Hindi': { theory: 64, practical: 28 },
    'EXM-02::STU-002::English': { theory: 66, practical: 29 },
    'EXM-02::STU-002::Mathematics': { theory: 61, practical: 27 },
    'EXM-02::STU-002::Science': { theory: 63, practical: 28 },
    'EXM-02::STU-002::Social Science': { theory: 60, practical: 27 },
    'EXM-02::STU-002::Computer Science': { theory: 65, practical: 29 },
    'EXM-02::STU-003::Mathematics': { theory: 62, practical: 27 },
    'EXM-02::STU-004::Mathematics': { theory: 57, practical: 26 },
  },

  homework: [
    { id: 'HW-001', className: 'Class 10', section: 'A', subject: 'Science', teacherName: 'Shri Rajesh Kumar Sharma', title: 'Light – Reflection & Refraction Numericals', description: 'Solve NCERT Exercise Q1 to Q12 with neat ray diagrams.', dueDate: getDaysAgoISO(-2), completedByStudentIds: ['STU-001', 'STU-003'] },
    { id: 'HW-002', className: 'Class 10', section: 'A', subject: 'Mathematics', teacherName: 'Smt. Sunita Verma', title: 'Quadratic Equations Practice Set 4.3', description: 'Complete word problems using Sridharacharya formula.', dueDate: getDaysAgoISO(-1), completedByStudentIds: ['STU-001'] },
    { id: 'HW-003', className: 'Class 6', section: 'B', subject: 'Mathematics', teacherName: 'Smt. Sunita Verma', title: 'Fractions & Decimals Worksheet', description: 'Solve Page 84 Exercise 7.2 Q1 to Q8 in homework copy.', dueDate: getDaysAgoISO(-3), completedByStudentIds: [] },
    { id: 'HW-004', className: 'Class 6', section: 'B', subject: 'English', teacherName: 'Smt. Anjali Srivastava', title: 'Essay: Clean India Green India', description: 'Write a 200-word essay with intro, body & conclusion.', dueDate: getDaysAgoISO(-2), completedByStudentIds: ['STU-002'] },
  ],

  syllabusProgress: [
    { id: 'SYL-01', className: 'Class 10', subject: 'Science', teacherId: 'STF-002', totalChapters: 13, completedChapters: 11, currentTopic: 'Magnetic Effects of Electric Current' },
    { id: 'SYL-02', className: 'Class 10', subject: 'Mathematics', teacherId: 'STF-003', totalChapters: 14, completedChapters: 12, currentTopic: 'Surface Areas & Volumes Revision' },
    { id: 'SYL-04', className: 'Class 6', subject: 'Mathematics', teacherId: 'STF-003', totalChapters: 12, completedChapters: 9, currentTopic: 'Ratio & Proportion' },
  ],

  disciplineLogs: [
    { id: 'DSC-01', studentName: 'Zaid Ahmad Siddiqui', classSection: 'Class 10-A', type: 'Late Arrival', note: 'Arrived 15 mins after Winter Assembly bell; parent informed.', date: TODAY, status: 'Notified' },
    { id: 'DSC-02', studentName: 'Harshit Awasthi', classSection: 'Class 9-A', type: 'Uniform Advisory', note: 'Missing school blazer tie during inspection.', date: YESTERDAY, status: 'Resolved' },
  ],

  libraryIssues: [
    { id: 'LISS-001', bookTitle: 'Mathematics for Class 10 (R.D. Sharma)', borrowerId: 'STU-001', issueDate: FOUR_DAYS_AGO, dueDate: getDaysAgoISO(-10), status: 'Issued' },
    { id: 'LISS-003', bookTitle: 'Wren & Martin High School English Grammar', borrowerId: 'STU-002', issueDate: THREE_DAYS_AGO, dueDate: getDaysAgoISO(-11), status: 'Issued' },
  ],

  transportRoutes: [
    {
      id: 'RT-01',
      routeNo: 'Route 01',
      routeName: 'Aliganj – Jankipuram Express',
      vehicleNo: 'UP 32 CN 4521',
      driverName: 'Shri Ramashankar Yadav',
      driverPhone: '9839451120',
      tripStatus: 'Morning Completed • Afternoon Ready',
      delayAlert: '',
      stops: [
        { stopName: 'Aliganj Crossing', pickupTime: '07:15 AM', monthlyFee: 800 },
        { stopName: 'Purania Chauraha', pickupTime: '07:25 AM', monthlyFee: 800 },
        { stopName: 'Jankipuram Engineering College', pickupTime: '07:38 AM', monthlyFee: 950 },
      ],
    },
    {
      id: 'RT-02',
      routeNo: 'Route 02',
      routeName: 'Gomti Nagar – Chinhat Bus',
      vehicleNo: 'UP 32 FN 7810',
      driverName: 'Shri Mahendra Pal',
      driverPhone: '9936120987',
      tripStatus: 'On Route (Afternoon Drop)',
      delayAlert: '',
      stops: [
        { stopName: 'Chinhat Tiraha', pickupTime: '07:10 AM', monthlyFee: 1000 },
        { stopName: 'Patrakarpuram', pickupTime: '07:25 AM', monthlyFee: 950 },
      ],
    },
    {
      id: 'RT-03',
      routeNo: 'Route 03',
      routeName: 'Indira Nagar – Mahanagar Van',
      vehicleNo: 'UP 32 DN 2309',
      driverName: 'Shri Mohd. Saleem',
      driverPhone: '9793445511',
      tripStatus: 'Morning Completed • Afternoon Ready',
      delayAlert: '',
      stops: [
        { stopName: 'Munshi Pulia', pickupTime: '07:15 AM', monthlyFee: 850 },
        { stopName: 'Khurram Nagar Chauraha', pickupTime: '07:28 AM', monthlyFee: 800 },
      ],
    },
    {
      id: 'RT-04',
      routeNo: 'Route 04',
      routeName: 'Bakshi Ka Talab (BKT) Highway',
      vehicleNo: 'UP 32 HN 9104',
      driverName: 'Shri Dinesh Kumar Lodhi',
      driverPhone: '9451882233',
      tripStatus: 'Delayed by 10 mins (Highway Traffic)',
      delayAlert: 'Minor traffic near IIM Road Crossing; 10 mins late.',
      stops: [
        { stopName: 'BKT Tehsil Gate', pickupTime: '07:00 AM', monthlyFee: 1100 },
        { stopName: 'BKT Highway Mod', pickupTime: '07:12 AM', monthlyFee: 950 },
      ],
    },
  ],

  bellTimings: {
    activeSeason: 'Winter',
    winter: {
      label: 'Winter Timings (Nov – Mar)',
      assembly: '08:30 AM – 08:45 AM',
      lunch: '11:25 AM – 11:55 AM',
      periods: [
        { period: 1, time: '08:45 AM – 09:25 AM' },
        { period: 2, time: '09:25 AM – 10:05 AM' },
        { period: 3, time: '10:05 AM – 10:45 AM' },
        { period: 4, time: '10:45 AM – 11:25 AM' },
        { period: 5, time: '11:55 AM – 12:35 PM' },
        { period: 6, time: '12:35 PM – 01:15 PM' },
        { period: 7, time: '01:15 PM – 01:55 PM' },
        { period: 8, time: '01:55 PM – 02:30 PM' },
      ],
    },
    summer: {
      label: 'Summer Timings (Apr – Oct)',
      assembly: '07:30 AM – 07:45 AM',
      lunch: '10:25 AM – 10:55 AM',
      periods: [
        { period: 1, time: '07:45 AM – 08:25 AM' },
        { period: 2, time: '08:25 AM – 09:05 AM' },
        { period: 3, time: '09:05 AM – 09:45 AM' },
        { period: 4, time: '09:45 AM – 10:25 AM' },
        { period: 5, time: '10:55 AM – 11:35 AM' },
        { period: 6, time: '11:35 AM – 12:15 PM' },
        { period: 7, time: '12:15 PM – 12:55 PM' },
        { period: 8, time: '12:55 PM – 01:30 PM' },
      ],
    },
  },

  teacherTimetable: {
    'STF-002': [
      { period: 1, classSection: 'Class 10-A', subject: 'Science' },
      { period: 2, classSection: 'Class 12-A', subject: 'Physics' },
      { period: 6, classSection: 'Class 12-A', subject: 'Physics' },
    ],
    'STF-003': [
      { period: 1, classSection: 'Class 6-B', subject: 'Mathematics' },
      { period: 2, classSection: 'Class 10-A', subject: 'Mathematics' },
      { period: 4, classSection: 'Class 12-A', subject: 'Mathematics' },
      { period: 8, classSection: 'Class 6-B', subject: 'Mathematics' },
    ],
  },

  peonTasks: [
    { id: 'TSK-001', title: 'Distribute PTM Circular Register to Class 6–12 Teachers', assignedBy: 'Principal Office', location: 'All Classrooms (1st & 2nd Floor)', dueTime: '11:00 AM', priority: 'High', status: 'Pending' },
    { id: 'TSK-002', title: 'Deliver DIOS Lucknow Examiner Letter to Principal Desk', assignedBy: 'Office Clerk', location: 'Principal Chamber', dueTime: '10:30 AM', priority: 'High', status: 'Completed' },
    { id: 'TSK-003', title: 'Submit Pre-Matric Scholarship File at Office Counter', assignedBy: 'Office Clerk', location: 'Admin Office → Dispatch', dueTime: '01:00 PM', priority: 'Normal', status: 'In Progress' },
    { id: 'TSK-004', title: 'Refill Drinking Water Cooler & Tea Service for PTM', assignedBy: 'Vice Principal', location: 'Ground Floor Lobby', dueTime: '12:00 PM', priority: 'Normal', status: 'Pending' },
  ],

  peonChecklist: [
    { id: 'CHK-01', label: 'Main Gate Opened & Security Log Placed (07:45 AM)', done: true },
    { id: 'CHK-02', label: 'Morning Assembly Bell & Mic Tested (08:15 AM)', done: true },
    { id: 'CHK-03', label: 'Drinking Water Coolers & Washrooms Checked (09:00 AM)', done: true },
    { id: 'CHK-04', label: 'Lunch Bell & Half-Day Gate Verification (11:25 AM)', done: false },
    { id: 'CHK-05', label: 'All Classrooms & Labs Locked After Dispersal (02:45 PM)', done: false },
  ],

  notices: [
    { id: 'NTC-001', title: 'Parent-Teacher Meeting (PTM) & Half-Yearly Result', category: 'Academic', date: TODAY, issuedBy: 'Principal', content: 'PTM for Nursery to Class 12 will be held this Saturday 09:30 AM – 01:00 PM.' },
    { id: 'NTC-002', title: 'Winter School Timings & Compulsory Blazer Uniform', category: 'Administration', date: THREE_DAYS_AGO, issuedBy: 'School Office', content: 'School timings are 08:30 AM to 02:30 PM as per District Magistrate Lucknow order.' },
    { id: 'NTC-003', title: 'UP Board Class 10 & 12 Pre-Board Practical Schedule', category: 'Examination', date: FOUR_DAYS_AGO, issuedBy: 'Exam Cell', content: 'Practical assessments commence from 12 Jan; 75% attendance mandatory.' },
  ],

  holidays: [
    { id: 'HOL-01', name: 'Makar Sankranti', date: '2026-01-14', type: 'Gazetted' },
    { id: 'HOL-02', name: 'Republic Day Celebration', date: '2026-01-26', type: 'National' },
    { id: 'HOL-03', name: 'Holi Vacation', date: '2026-03-04', type: 'Festival' },
  ],
};

