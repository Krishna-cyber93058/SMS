# School Management System — Platform & Role Allocation Document (Web Portal vs Android Mobile App)

**System Name:** School Management System  
**Target Domain:** Configurable (White-Label) ERP & Mobile Suite for Uttar Pradesh & Indian Schools (UP Board / CBSE / ICSE — Nursery to Class 12)  
**Architecture Mode:** Frontend End-to-End Stateful Demo (LocalStorage on Web / AsyncStorage & In-Memory State on React Native Android), structured for seamless future REST/GraphQL API integration.

---

## 1. Platform Decision Summary: Who Uses Web vs Who Uses Mobile App?

In real-world Uttar Pradesh (UP) schools, desktop-heavy office, accounting, printing, and register roles operate best on the **Web Portal**, while field staff, parents, teachers, support staff, and top leadership require instant **Android Mobile App** access alongside Web oversight.

| # | Role | UP School Designation | Web Portal | Android Mobile App | Primary Rationale |
|---|------|-----------------------|------------|--------------------|-------------------|
| 1 | **Manager** | Prabandhak / Managing Committee Head | ✅ Full Executive Portal | ✅ Executive Mobile Dashboard | Reviews daily revenue, attendance, branch KPIs & approves Payroll / Expenses / Fee Waivers on the move. |
| 2 | **Principal** | Pradhanacharya | ✅ Full Admin Portal | ✅ Campus Command App | Approves leaves, TC/Admissions, publishes exam results, broadcasts circulars & monitors attendance anywhere. |
| 3 | **Vice Principal** | Up-Pradhanacharya | ✅ Academic Ops Portal | ✅ Academic Ops App | Manages daily proxy teacher substitution, discipline logs, syllabus progress & teacher supervision. |
| 4 | **Class Teacher** | Kaksha Adhyapak | ✅ Full Class Portal | ✅ Classroom App | Marks morning attendance in seconds, triggers absent SMS, approves class leaves, assigns homework & reviews class marks. |
| 5 | **Subject Teacher** | Vishay Adhyapak | ✅ Teaching Portal | ✅ Teaching Companion App | Views daily period & proxy timetable, posts homework, enters theory/practical marks & updates syllabus status. |
| 6 | **Office Clerk** | Babu / Lipik | ✅ **Web Primary** | ❌ Web-Only Desk Role | Requires desktop keyboard & A4 printer for Scholar Register (SR), UDISE+ PEN/APAAR, TC, CC, ID Cards, RTE/Scholarship forms & Dak register. |
| 7 | **Accountant** | Lekhakar | ✅ **Web Primary** | ❌ Web-Only Desk Role | Operates fee counter, dual-copy receipt printing, cashbook reconciliation, salary payroll sheets & expense vouchers. |
| 8 | **Examination Incharge** | Pariksha Prabhari | ✅ **Web Primary** | ❌ Web-Only Desk Role | Builds date sheets, seating plans, invigilation charts, prints admit cards, locks marks & verifies cross-list tabulation registers. |
| 9 | **Librarian** | Pustakalayadhyaksh | ✅ **Web Primary** | ❌ Web-Only Desk Role | Manages ISBN catalog, rack inventory, fast issue/return counter, overdue fines & book procurement requests. |
| 10 | **Lab Assistant** | Prayogshala Sahayak | ✅ **Web Primary** | ❌ Web-Only Desk Role | Maintains Physics/Chemistry/Biology/Computer stock, chemical expiry/breakage logs, practical schedules & apparatus issue. |
| 11 | **Transport Incharge** | Parivahan Prabhari | ✅ Fleet & Compliance Web | ✅ **Field Ops App** | Updates live bus trip status (Start/At Stop/Completed), triggers delay alerts & calls drivers from the bus stand. |
| 12 | **Front Desk / Receptionist** | Swagat Kaksh | ✅ **Web Primary** | ❌ Web-Only Desk Role | Logs walk-in admission enquiries, prints Visitor Gate Passes, Student Early Pickup Passes, calls & couriers at reception desk. |
| 13 | **Peon** | Chaprasi / Anuchar | ✅ Web Companion | ✅ **Mobile App Primary** | Support staff do not sit at office PCs; they use the Android App for bell schedules, circular delivery, dak movement & campus readiness checklists. |
| 14 | **Parent** | Abhibhavak / Guardian | ✅ Web Portal | ✅ **Mobile App Primary** | Checks attendance, applies for child leave, pays fees via UPI, tracks homework/report cards, views issued library books & live bus status. |

> **Demo Accessibility Note:**  
> - **Web Portal** provides full logins and complete workflows for **all 14 roles** so administrators and evaluators can test every single cross-department flow end-to-end from a browser.  
> - **Android Mobile App (React Native)** provides full native mobile workflows for the **8 Mobile-Enabled Roles** (`Parent`, `Manager`, `Principal`, `Vice Principal`, `Class Teacher`, `Subject Teacher`, `Transport Incharge`, `Peon`) and clearly documents the 6 Desktop/Web-Primary office roles in its Platform Guide.

---

## 2. Detailed UP School Role Responsibilities & Modules

### 1. Manager (Top-Level Executive / Prabandhak)
- **Executive Dashboard:** Real-time financial snapshot (Collected vs Budget vs Expenses vs Pending Dues), Campus & Multi-Branch KPIs, Student/Staff attendance rates, RTE 25% & Scholarship summary, Category-wise strength, Collection vs Expense monthly charts.
- **Approval Queue:** Approve/Reject Staff Payroll batches, Major Expense Vouchers (lab equipment, bus fuel, infrastructure), Fee Concession overrides, and Senior Staff leaves.
- **White-Label School Profile & Governance:** Configure School Name, Short Code, Trust/Samiti Name, UDISE Code, Affiliation No., Board (UP Board / CBSE / ICSE), Branch Management, Role Permissions Matrix & System Audit Trail.

### 2. Principal (Pradhanacharya)
- **Campus Command Dashboard:** Student & staff daily attendance %, absent teacher proxy alerts, pending admission & TC approvals, pending leave approvals, discipline cases, upcoming exams/PTM.
- **Admissions & TC Final Approval:** Approve newly registered students from Office Clerk and sign off Transfer Certificate issuance.
- **Academic & Master Governance:** Classes/Sections/Streams, Subjects, Bell Timings (Summer/Winter), Timetable oversight, Exam Result Publishing approval, Circular/Notice broadcasting, Grievance/Discipline resolution.

### 3. Vice Principal (Up-Pradhanacharya)
- **Daily Proxy & Substitution Desk:** Spot absent teachers immediately and assign free faculty to uncovered periods without timetable clashes.
- **Syllabus & Academic Monitoring:** Track subject-wise syllabus completion percentages across classes (`Class 1` to `Class 12`), review teacher lesson progress.
- **Discipline & Late Arrival Register:** Record student discipline remarks, uniform warnings, or late-comer logs with parent visibility/escalation.
- **Co-Curricular & Leave Screening:** Recommend/approve student & staff leaves and manage PTM/Assembly events.

### 4. Class Teacher (Kaksha Adhyapak)
- **My Class Roster (`Class 10-A` etc.):** View full student profiles (SR No., PEN, APAAR, Parent Mobile, Transport Stop, Fee Status).
- **Daily Attendance & SMS Alert:** Mark Present/Absent/Late/Half-Day; auto-dispatch Absentee SMS log to parents.
- **Student Leave Approvals:** Approve or reject leave applications submitted by parents of their assigned class.
- **Class Academics & PTM Remarks:** Enter/review class consolidated marks, add class teacher remarks on report cards, assign homework & view class timetable.

### 5. Subject Teacher (Vishay Adhyapak)
- **My Teaching Schedule & Proxy Alerts:** View period-wise weekly timetable plus any proxy periods assigned by Vice Principal/Principal.
- **Homework & Assignments:** Post subject homework with due dates and track student completion.
- **Subject Marks Entry:** Enter Theory + Practical/Internal marks for assigned exams (`UT-1`, `Half-Yearly`, `Pre-Board`, `Annual`).
- **Syllabus Progress & Lab Requests:** Update chapter completion % and request lab practical batches from Lab Assistant.
- **Own Leave Application:** Apply for CL/SL/EL and track approval status.

### 6. Office Clerk (Babu / Lipik) — *Web Primary*
- **Admission Desk (Enquiry → Admission):** Convert qualified Front Desk enquiries into enrolled students with auto-generated Scholar Register (SR No.), PEN, and APAAR ID.
- **Certificates & ID Card Printing:** Draft & print A4 Transfer Certificate (TC), Character Certificate (CC), Bonafide Certificate, and Student Identity Cards.
- **UP Scholarship & RTE 25% Register:** Track RTE 25% admissions and UP Govt. Pre-Matric / Post-Matric Scholarship verification status (Pending / Verified / Forwarded).
- **Inward/Outward Dak & Dispatch Register:** Log official BSA / DIOS / UPMSP / Parent letters and assign physical delivery tasks to Peon.

### 7. Accountant (Lekhakar) — *Web Primary*
- **Fee Counter & Dual-Copy Receipts:** Collect quarterly/monthly fees (Cash, UPI, NEFT, Cheque) with automatic Sibling/RTE/EWS/Staff concessions & late fine calculation; print Office + Student copy receipts.
- **Fee Structure & Defaulters:** Configure class-group fee slabs, view pending fee defaulter list, and trigger fee reminder SMS.
- **Staff Payroll / Salary Register:** Prepare monthly salary payout (Basic + Allowances - Deductions/Leaves) and submit to **Manager** for approval.
- **Expense Vouchers & Cashbook:** Record school expenses (Diesel, Electricity, Stationery, Repairs) and submit high-value vouchers for Manager sanction.

### 8. Examination Incharge (Pariksha Prabhari) — *Web Primary*
- **Exam & Date Sheet Builder:** Create exams (`UT-1`, `Half-Yearly`, `Pre-Board`, `Annual`) and configure subject-wise exam dates & shifts.
- **Seating Plan & Invigilation Duty:** Assign exam rooms, roll-number ranges, and teacher invigilation duties.
- **Admit Card Generation:** Generate & print student Exam Admit Cards (with attendance eligibility check).
- **Marks Moderation, Lock & Tabulation:** Review teacher marks entry, lock/unlock marks, generate class-wise cross-list tabulation, and publish results with Principal approval.
- **UPMSP Board Checklist:** Track Class 10 & 12 board form verification, internal assessment, and practical schedules.

### 9. Librarian (Pustakalayadhyaksh) — *Web Primary*
- **Book Catalog (Accession Register):** Manage books by Accession No., ISBN, Title, Author, Category, Rack No., Total/Available copies.
- **Issue & Return Counter:** Issue books to students (SR No.) or staff and process returns with automatic overdue fine computation (`₹5/day` beyond due date).
- **Procurement & Damage Log:** Raise book purchase requests (for Manager/Principal approval) and mark damaged/lost books.

### 10. Lab Assistant (Prayogshala Sahayak) — *Web Primary*
- **Multi-Lab Stock Inventory:** Manage Physics, Chemistry, Biology, and Computer Lab equipment & reagents with quantity, unit, and low-stock/expiry alerts.
- **Practical Batch Schedule:** View/schedule class practical slots requested by Subject Teachers.
- **Apparatus Issue & Breakage Register:** Issue apparatus kits for practicals, record returns, and log broken/condemned items.
- **Lab Safety Checklist:** Daily fire extinguisher, fume hood, first-aid, and electrical safety log.

### 11. Transport Incharge (Parivahan Prabhari) — *Web + Mobile App*
- **Fleet & Route Master:** Manage Bus/Van numbers (`UP 32 ...`), stoppages, pickup/drop timings, and monthly transport fee slabs.
- **Compliance Tracker:** Monitor Driver DL, Vehicle Fitness, Insurance, Permit, and PUC expiry dates with alerts.
- **Live Trip Status & Delay Alerts:** Start/Complete morning & afternoon trips and post bus delay/breakdown alerts visible instantly on the **Parent App**.
- **Student Bus Mapping & Fuel Log:** Assign students to routes/stops and log diesel/maintenance bills.

### 12. Front Desk / Receptionist (Swagat Kaksh) — *Web Primary*
- **Walk-in Admission Enquiry:** Capture parent enquiries (child name, target class, previous school, mobile, follow-up date) and forward ready leads to **Office Clerk**.
- **Visitor Gate Pass Register:** Log campus visitors (parent/vendor/inspector), purpose, whom to meet, In/Out timestamps, and pass number.
- **Student Early Pickup Pass:** Verify guardian request and issue half-day / early leave gate pass.
- **Phone Call & Courier Log:** Maintain incoming parent helpdesk calls and parcel receipts.

### 13. Peon (Chaprasi / Support Staff) — *Mobile App Primary + Web*
- **Bell Timing Schedule:** Live view of active season (Summer/Winter) bell schedule showing current and next bell to ring.
- **Assigned Tasks & Circular/Dak Delivery:** Receive circular distribution, office file movement, and parcel delivery tasks from Principal/Office Clerk; update status (`Pending` → `In Progress` → `Delivered`).
- **Campus Readiness Checklist:** Daily check-off for Main Gate open, Drinking Water tanks, Classroom cleanliness, Staffroom tea/water, and Closing Lock check.
- **Own Leave & Shift View:** View assigned duty post and apply for casual/medical leave.

### 14. Parent / Guardian (Abhibhavak) — *Mobile App Primary + Web*
- **Multi-Child Switcher:** Switch seamlessly between enrolled siblings.
- **Attendance & Leave Request:** View daily/monthly attendance % and submit student leave requests directly to the **Class Teacher**.
- **Fees & Online Payment:** Inspect net annual fee, concessions, paid receipts, and pay pending dues via UPI/Card with instant receipt.
- **Academics, Homework & Library:** Toggle homework completion, view/print official Report Cards, view class timetable, and see library books currently issued to the child.
- **Live Bus & Notices:** Check live bus trip status, driver phone number, school circulars, and UP holiday list.

---

## 3. End-to-End Cross-Role Process Flows (Working in Demo)

1. **Enquiry → Admission → Fee → Parent:**  
   `Receptionist` creates Admission Enquiry → Marks *Ready for Admission* → `Office Clerk` converts to Student with SR/PEN/APAAR → `Principal` approves → `Accountant` collects admission fee → `Parent` immediately sees student & receipt.
2. **Leave → Attendance → Proxy → Teacher:**  
   `Parent` applies child leave → `Class Teacher` approves & marks attendance (Absent triggers SMS log) → `Principal/VP` marks staff leave → Assigns Proxy to free `Subject Teacher` → `Subject Teacher` sees Proxy Alert immediately.
3. **Exam Setup → Marks Entry → Tabulation → Parent Report Card:**  
   `Exam Incharge` schedules exam, seating plan & unlocks marks → `Subject Teacher` / `Class Teacher` enters Theory + Practical marks → `Exam Incharge` locks & publishes → `Parent` views & prints Report Card.
4. **Fee Collection → Payroll/Expense → Manager Approval:**  
   `Accountant` collects fees & submits Staff Payroll / Expense Voucher → `Manager` reviews & approves on Executive Dashboard → Financial KPIs & Audit Logs update live.
5. **Transport, Library, Lab, Dak & Peon Flow:**  
   `Transport Incharge` updates trip status → `Parent` sees live bus update. `Librarian` issues book → `Parent` sees due date. `Office Clerk` assigns Dak/Circular task → `Peon` marks Delivered on Android App.
