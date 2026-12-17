import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_SEED_DATA } from '../data/seedData';
import { getTodayISO } from '../utils/formatters';

const STORAGE_KEY = 'sms_up_school_erp_v2';
const AUTH_KEY = 'sms_up_school_auth_v2';

const SchoolContext = createContext(null);

function loadInitialData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.students && parsed.branches && parsed.schoolProfile) {
        return { ...INITIAL_SEED_DATA, ...parsed };
      }
    }
  } catch (err) {
    console.error('Failed to read localStorage seed data:', err);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED_DATA));
  return INITIAL_SEED_DATA;
}

function loadInitialUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return null;
}

export function SchoolProvider({ children }) {
  const [data, setData] = useState(loadInitialData);
  const [currentUser, setCurrentUser] = useState(loadInitialUser);
  const [selectedChildId, setSelectedChildId] = useState('STU-001');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }
  }, [data]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
      if (currentUser.role === 'parent' && currentUser.studentIds?.length) {
        setSelectedChildId((prev) =>
          currentUser.studentIds.includes(prev) ? prev : currentUser.studentIds[0]
        );
      }
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [currentUser]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3600);
  };

  const addAuditLog = (module, action, actorOverride) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const log = {
      id: `LOG-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      timestamp: `${getTodayISO()} ${timeStr}`,
      actor: actorOverride || (currentUser ? `${currentUser.name} (${currentUser.label || currentUser.role})` : 'System'),
      role: currentUser?.role || 'system',
      module,
      action,
    };
    setData((prev) => ({
      ...prev,
      auditLogs: [log, ...(prev.auditLogs || [])].slice(0, 100),
    }));
  };

  // --- AUTHENTICATION ---
  const loginWithCredentials = (username, password) => {
    const found = data.demoAccounts.find(
      (acc) =>
        acc.username.toLowerCase() === username.trim().toLowerCase() &&
        acc.password === password
    );
    if (!found) {
      return { ok: false, error: 'Invalid credentials. Select any role card below for instant demo login.' };
    }
    setCurrentUser(found);
    showToast(`Welcome, ${found.name}!`);
    return { ok: true, user: found };
  };

  const loginAsRole = (role) => {
    const found = data.demoAccounts.find((acc) => acc.role === role);
    if (!found) return null;
    setCurrentUser(found);
    showToast(`Signed in as ${found.label}`);
    return found;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Signed out successfully.', 'info');
  };

  // --- RESET DEMO DATA ---
  const resetDemoData = () => {
    const fresh = JSON.parse(JSON.stringify(INITIAL_SEED_DATA));
    setData(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    showToast('Demo data restored to initial UP School seed state!', 'info');
  };

  // --- WHITE-LABEL SCHOOL PROFILE ---
  const updateSchoolProfile = (updates) => {
    setData((prev) => ({
      ...prev,
      schoolProfile: { ...prev.schoolProfile, ...updates, systemName: 'School Management System' },
    }));
    addAuditLog('School Profile', `Updated school profile for ${updates.schoolName || data.schoolProfile.schoolName}`);
    showToast('School profile updated across all portals & print templates.');
  };

  // --- SESSION SWITCHER ---
  const setActiveSession = (sessionName) => {
    setData((prev) => ({ ...prev, activeSession: sessionName }));
    addAuditLog('Academic Session', `Switched active academic session to ${sessionName}`);
    showToast(`Academic Session switched to ${sessionName}`);
  };

  const addSession = (sessionObj) => {
    setData((prev) => ({
      ...prev,
      sessions: [...prev.sessions, sessionObj],
    }));
    addAuditLog('Master Setup', `Added academic session ${sessionObj.name}`);
    showToast(`Session ${sessionObj.name} added.`);
  };

  // --- MANAGER: BRANCHES, GLOBAL SETTINGS, PERMISSIONS, APPROVALS ---
  const saveBranch = (branch) => {
    setData((prev) => {
      const exists = prev.branches.some((b) => b.id === branch.id);
      const branches = exists
        ? prev.branches.map((b) => (b.id === branch.id ? branch : b))
        : [...prev.branches, { ...branch, id: branch.id || `BR-${Date.now()}` }];
      return { ...prev, branches };
    });
    addAuditLog('Branch Management', `Saved branch ${branch.name} (${branch.udiseCode})`);
    showToast(`Branch "${branch.name}" saved.`);
  };

  const updateGlobalSettings = (updates) => {
    setData((prev) => ({
      ...prev,
      globalSettings: { ...prev.globalSettings, ...updates },
    }));
    addAuditLog('Global Settings', 'Updated management master configuration');
    showToast('Global settings updated.');
  };

  const toggleRolePermission = (moduleName, roleKey) => {
    setData((prev) => ({
      ...prev,
      rolePermissions: prev.rolePermissions.map((row) =>
        row.module === moduleName ? { ...row, [roleKey]: !row[roleKey] } : row
      ),
    }));
    addAuditLog('Permission Matrix', `Toggled ${roleKey} access for ${moduleName}`);
  };

  // --- MASTER SETUP ---
  const saveClass = (clsObj) => {
    setData((prev) => {
      const exists = prev.classes.some((c) => c.id === clsObj.id);
      const classes = exists
        ? prev.classes.map((c) => (c.id === clsObj.id ? clsObj : c))
        : [...prev.classes, clsObj];
      return { ...prev, classes };
    });
    addAuditLog('Master Setup', `Updated class configuration for ${clsObj.name}`);
    showToast(`Class "${clsObj.name}" updated.`);
  };

  const saveSubject = (subObj) => {
    setData((prev) => {
      const exists = prev.subjects.some((s) => s.id === subObj.id);
      const subjects = exists
        ? prev.subjects.map((s) => (s.id === subObj.id ? subObj : s))
        : [...prev.subjects, { ...subObj, id: subObj.id || `SUB-${Date.now()}` }];
      return { ...prev, subjects };
    });
    addAuditLog('Master Setup', `Saved subject ${subObj.name} (${subObj.code})`);
    showToast(`Subject "${subObj.name}" saved.`);
  };

  const saveCategory = (catObj) => {
    setData((prev) => {
      const exists = prev.categories.some((c) => c.id === catObj.id);
      const categories = exists
        ? prev.categories.map((c) => (c.id === catObj.id ? catObj : c))
        : [...prev.categories, { ...catObj, id: catObj.id || `CAT-${Date.now()}` }];
      return { ...prev, categories };
    });
    showToast(`Category "${catObj.name}" saved.`);
  };

  // --- STUDENTS & TC ---
  const saveStudent = (student) => {
    const isNew = !student.id;
    const saved = {
      ...student,
      id: student.id || `STU-${String(Date.now()).slice(-5)}`,
      session: student.session || data.activeSession,
      status: student.status || 'Active',
    };
    setData((prev) => {
      const exists = prev.students.some((s) => s.id === saved.id);
      const students = exists
        ? prev.students.map((s) => (s.id === saved.id ? saved : s))
        : [saved, ...prev.students];
      return { ...prev, students };
    });
    addAuditLog('Student SIS', `${isNew ? 'Admitted' : 'Updated'} student ${saved.name} (SR: ${saved.srNo})`);
    showToast(`Student ${saved.name} ${isNew ? 'admitted' : 'updated'} successfully.`);
    return saved;
  };

  const issueStudentTC = (studentId, tcDetails) => {
    setData((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId ? { ...s, status: 'TC Issued', tcDetails } : s
      ),
    }));
    addAuditLog('TC Issued', `Issued Transfer Certificate ${tcDetails.tcNo} for student ID ${studentId}`);
    showToast('Transfer Certificate issued & student status updated.');
  };

  // --- ENQUIRIES, VISITORS & EARLY PICKUPS (RECEPTION -> CLERK) ---
  const saveEnquiry = (enq) => {
    const item = {
      ...enq,
      id: enq.id || `ENQ-${Date.now().toString().slice(-4)}`,
      date: enq.date || getTodayISO(),
      status: enq.status || 'Follow-up',
    };
    setData((prev) => {
      const exists = prev.enquiries.some((e) => e.id === item.id);
      const enquiries = exists
        ? prev.enquiries.map((e) => (e.id === item.id ? item : e))
        : [item, ...prev.enquiries];
      return { ...prev, enquiries };
    });
    addAuditLog('Front Desk', `Logged admission enquiry for ${item.studentName} (${item.targetClass})`);
    showToast(`Enquiry saved for ${item.studentName}.`);
  };

  const convertEnquiryToStudent = (enquiryId, extraDetails = {}) => {
    const enq = data.enquiries.find((e) => e.id === enquiryId);
    if (!enq) return null;
    const code = data.schoolProfile?.shortCode || 'SCH';
    const nextNum = 2025 + data.students.length;
    const newStu = saveStudent({
      srNo: extraDetails.srNo || `${code}/${data.activeSession.slice(0, 4)}/${nextNum}`,
      pen: extraDetails.pen || `2214098${Math.floor(1000 + Math.random() * 9000)}`,
      apaarId: extraDetails.apaarId || `APAAR-9081-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}`,
      aadhaarMasked: 'XXXX-XXXX-0000',
      name: enq.studentName,
      gender: extraDetails.gender || 'Male',
      dob: extraDetails.dob || '2013-05-15',
      bloodGroup: 'O+',
      className: enq.targetClass,
      section: extraDetails.section || 'A',
      rollNo: data.students.filter((s) => s.className === enq.targetClass).length + 1,
      stream: enq.targetClass === 'Class 11' || enq.targetClass === 'Class 12' ? 'Science (PCM)' : 'General (Up to Class 10)',
      category: enq.category === 'RTE 25%' ? 'SC' : enq.category || 'General',
      rteFlag: enq.category === 'RTE 25%',
      concessionType: enq.category === 'RTE 25%' ? 'RTE 25% Free Seat' : 'None',
      fatherName: enq.fatherName,
      fatherOccupation: 'Parent / Guardian',
      fatherMobile: enq.mobile,
      motherName: 'Smt. Guardian',
      motherOccupation: 'Homemaker',
      address: {
        villageMohalla: 'Aliganj Sector-C',
        post: 'Aliganj',
        tehsil: 'Lucknow Sadar',
        district: data.schoolProfile?.district || 'Lucknow',
        pinCode: '226024',
      },
      admissionDate: getTodayISO(),
      transportRouteId: '',
      transportStop: '',
      status: 'Active',
    });
    setData((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) =>
        e.id === enquiryId ? { ...e, status: 'Admitted' } : e
      ),
    }));
    addAuditLog('Admission Desk', `Converted enquiry ${enq.studentName} to admitted student ${newStu.srNo}`);
    return newStu;
  };

  const saveVisitor = (vis) => {
    const item = {
      ...vis,
      id: vis.id || `VIS-${Date.now().toString().slice(-4)}`,
      passNo: vis.passNo || `GP-${new Date().getFullYear()}-${100 + (data.visitors?.length || 0) + 1}`,
      date: vis.date || getTodayISO(),
      inTime: vis.inTime || new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      outTime: '',
      status: 'Inside Campus',
    };
    setData((prev) => ({ ...prev, visitors: [item, ...(prev.visitors || [])] }));
    addAuditLog('Gate Security', `Issued visitor pass ${item.passNo} to ${item.visitorName}`);
    showToast(`Gate Pass ${item.passNo} issued to ${item.visitorName}.`);
  };

  const checkoutVisitor = (visitorId) => {
    const outTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setData((prev) => ({
      ...prev,
      visitors: prev.visitors.map((v) =>
        v.id === visitorId ? { ...v, outTime, status: 'Checked Out' } : v
      ),
    }));
    showToast('Visitor checked out.');
  };

  const addEarlyPickup = (pkp) => {
    const item = {
      ...pkp,
      id: `PKP-${Date.now().toString().slice(-4)}`,
      date: getTodayISO(),
      pickupTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setData((prev) => ({ ...prev, earlyPickups: [item, ...(prev.earlyPickups || [])] }));
    addAuditLog('Early Pickup', `Issued half-day gate pass for ${item.studentName}`);
    showToast(`Early pickup gate pass issued for ${item.studentName}.`);
  };

  // --- CLERK: DAK REGISTER & UP SCHOLARSHIP ---
  const saveDakEntry = (dak) => {
    const item = {
      ...dak,
      id: dak.id || `DAK-${Date.now().toString().slice(-4)}`,
      date: dak.date || getTodayISO(),
    };
    setData((prev) => ({ ...prev, dakRegister: [item, ...(prev.dakRegister || [])] }));
    addAuditLog('Dak Register', `Logged ${item.type} dak ${item.refNo}: ${item.subject}`);
    showToast(`Dak entry ${item.refNo} logged.`);
  };

  const updateScholarshipStatus = (schId, status) => {
    setData((prev) => ({
      ...prev,
      scholarshipRecords: prev.scholarshipRecords.map((s) =>
        s.id === schId ? { ...s, status } : s
      ),
    }));
    addAuditLog('UP Scholarship', `Updated scholarship ${schId} status to ${status}`);
    showToast(`Scholarship status updated to ${status}.`);
  };

  // --- ATTENDANCE & LEAVES & SUBSTITUTION ---
  const saveStudentAttendance = (date, attendanceMap, sendSms = false) => {
    const code = data.schoolProfile?.shortCode || 'School';
    setData((prev) => {
      const existingDate = prev.studentAttendance[date] || {};
      const updatedDate = { ...existingDate, ...attendanceMap };
      let nextSmsLogs = prev.smsLogs || [];
      if (sendSms) {
        const absentees = Object.entries(attendanceMap).filter(([, st]) => st === 'Absent');
        const newSms = absentees.map(([stuId]) => {
          const stu = prev.students.find((s) => s.id === stuId);
          return {
            id: `SMS-${Date.now()}-${stuId}`,
            date,
            recipient: `${stu?.fatherMobile || 'N/A'} (Parent of ${stu?.name || stuId})`,
            message: `${code}: Dear Parent, your ward ${stu?.name || ''} (${stu?.className}-${stu?.section}) is marked Absent on ${date}. Regards, Principal.`,
          };
        });
        nextSmsLogs = [...newSms, ...nextSmsLogs].slice(0, 50);
      }
      return {
        ...prev,
        studentAttendance: { ...prev.studentAttendance, [date]: updatedDate },
        smsLogs: nextSmsLogs,
      };
    });
    addAuditLog('Attendance', `Saved student attendance for ${date}${sendSms ? ' with parent SMS alerts' : ''}`);
    showToast(`Student attendance saved for ${date}${sendSms ? ' & SMS alerts sent!' : '.'}`);
  };

  const saveStaffAttendance = (date, staffMap) => {
    setData((prev) => ({
      ...prev,
      staffAttendance: {
        ...prev.staffAttendance,
        [date]: { ...(prev.staffAttendance[date] || {}), ...staffMap },
      },
    }));
    addAuditLog('Staff Attendance', `Updated staff attendance roster for ${date}`);
    showToast(`Staff attendance saved for ${date}.`);
  };

  const submitLeaveRequest = (leaveObj) => {
    const newLeave = {
      ...leaveObj,
      id: `LV-${Date.now()}`,
      status: 'Pending',
      appliedOn: getTodayISO(),
      remark: '',
    };
    setData((prev) => ({
      ...prev,
      leaveRequests: [newLeave, ...prev.leaveRequests],
    }));
    addAuditLog('Leave Management', `${leaveObj.applicantName} applied for ${leaveObj.leaveType}`);
    showToast('Leave application submitted successfully.');
  };

  const updateLeaveStatus = (leaveId, status, remark = '') => {
    setData((prev) => ({
      ...prev,
      leaveRequests: prev.leaveRequests.map((lv) =>
        lv.id === leaveId ? { ...lv, status, remark } : lv
      ),
    }));
    addAuditLog('Leave Approval', `${status} leave request ${leaveId}`);
    showToast(`Leave request ${status.toLowerCase()}.`);
  };

  const assignSubstitution = (subObj) => {
    const record = {
      ...subObj,
      id: subObj.id || `SUBS-${Date.now()}`,
      status: 'Assigned',
    };
    setData((prev) => ({
      ...prev,
      substitutions: [record, ...prev.substitutions],
    }));
    addAuditLog('Proxy Roster', `Assigned proxy for ${record.classSection} Period ${record.period} (${record.date})`);
    showToast('Proxy teacher assigned successfully.');
  };

  const removeSubstitution = (id) => {
    setData((prev) => ({
      ...prev,
      substitutions: prev.substitutions.filter((s) => s.id !== id),
    }));
    showToast('Proxy assignment removed.', 'info');
  };

  // --- TIMETABLE & BELL TIMINGS ---
  const updateBellTimings = (bellTimings) => {
    setData((prev) => ({ ...prev, bellTimings }));
    addAuditLog('Timetable Master', `Updated bell timings (Active season: ${bellTimings.activeSeason})`);
    showToast('School bell timings saved.');
  };

  const updateTimetableSlot = (classSection, day, periodNum, subject, teacherId) => {
    setData((prev) => {
      const existingClass = prev.timetable[classSection] || {
        Mon: Array.from({ length: 8 }, (_, i) => ({ period: i + 1, subject: '', teacherId: '' })),
        Tue: Array.from({ length: 8 }, (_, i) => ({ period: i + 1, subject: '', teacherId: '' })),
        Wed: Array.from({ length: 8 }, (_, i) => ({ period: i + 1, subject: '', teacherId: '' })),
        Thu: Array.from({ length: 8 }, (_, i) => ({ period: i + 1, subject: '', teacherId: '' })),
        Fri: Array.from({ length: 8 }, (_, i) => ({ period: i + 1, subject: '', teacherId: '' })),
        Sat: Array.from({ length: 8 }, (_, i) => ({ period: i + 1, subject: '', teacherId: '' })),
      };
      const updatedDay = (existingClass[day] || []).map((slot) =>
        slot.period === periodNum ? { ...slot, subject, teacherId } : slot
      );
      return {
        ...prev,
        timetable: {
          ...prev.timetable,
          [classSection]: { ...existingClass, [day]: updatedDay },
        },
      };
    });
    showToast(`Updated ${classSection} • ${day} Period ${periodNum}.`);
  };

  // --- FEES, PAYROLL & EXPENSES (ACCOUNTANT <-> MANAGER) ---
  const saveFeeStructure = (fsObj) => {
    setData((prev) => ({
      ...prev,
      feeStructures: prev.feeStructures.map((fs) => (fs.id === fsObj.id ? fsObj : fs)),
    }));
    addAuditLog('Fee Structure', `Updated fee structure for ${fsObj.groupName}`);
    showToast(`Fee structure updated for ${fsObj.groupName}.`);
  };

  const collectFee = (txnInput) => {
    const count = (data.feeTransactions?.length || 0) + 101;
    const txn = {
      ...txnInput,
      id: `TXN-${Date.now()}`,
      receiptNo: `RCPT/${data.activeSession.replace('20', '')}/${String(count).padStart(4, '0')}`,
      session: data.activeSession,
      date: txnInput.date || getTodayISO(),
    };
    setData((prev) => ({
      ...prev,
      feeTransactions: [txn, ...prev.feeTransactions],
    }));
    addAuditLog('Fee Collection', `Collected ₹${txn.netPaid} (${txn.receiptNo}) via ${txn.paymentMode}`);
    showToast(`Fee Receipt ${txn.receiptNo} generated (₹${txn.netPaid.toLocaleString('en-IN')}).`);
    return txn;
  };

  const submitExpense = (exp) => {
    const item = {
      ...exp,
      id: `EXP-${Date.now().toString().slice(-4)}`,
      voucherNo: `VCH/25-26/0${(data.expenses?.length || 0) + 83}`,
      date: exp.date || getTodayISO(),
      amount: Number(exp.amount || 0),
      status: 'Pending Manager Approval',
    };
    setData((prev) => ({ ...prev, expenses: [item, ...(prev.expenses || [])] }));
    addAuditLog('Accounts', `Submitted expense voucher ${item.voucherNo} (₹${item.amount}) for Manager approval`);
    showToast(`Expense voucher ${item.voucherNo} sent to Manager.`);
  };

  const approveExpense = (expId, status) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === expId ? { ...e, status } : e)),
    }));
    addAuditLog('Manager Approval', `${status} expense voucher ${expId}`);
    showToast(`Expense voucher marked ${status}.`);
  };

  const submitPayrollBatch = (monthLabel) => {
    const gross = data.staff.reduce((s, st) => s + Number(st.salary || 0), 0);
    const ded = Math.round(gross * 0.025);
    const batch = {
      id: `PAY-${Date.now().toString().slice(-5)}`,
      month: monthLabel,
      staffCount: data.staff.length,
      grossSalary: gross,
      deductions: ded,
      netPayable: gross - ded,
      preparedBy: currentUser?.name || 'Accountant',
      submittedOn: getTodayISO(),
      status: 'Pending Manager Approval',
    };
    setData((prev) => ({ ...prev, payrollBatches: [batch, ...(prev.payrollBatches || [])] }));
    addAuditLog('Payroll', `Submitted ${monthLabel} payroll (₹${batch.netPayable.toLocaleString('en-IN')}) to Manager`);
    showToast(`Payroll for ${monthLabel} submitted for Manager approval.`);
  };

  const approvePayrollBatch = (batchId, status) => {
    setData((prev) => ({
      ...prev,
      payrollBatches: prev.payrollBatches.map((p) => (p.id === batchId ? { ...p, status } : p)),
    }));
    addAuditLog('Manager Approval', `Updated payroll batch ${batchId} to ${status}`);
    showToast(`Payroll batch marked ${status}.`);
  };

  const approveConcession = (id, status) => {
    setData((prev) => ({
      ...prev,
      concessionApprovals: prev.concessionApprovals.map((c) =>
        c.id === id ? { ...c, status } : c
      ),
    }));
    addAuditLog('Manager Approval', `Concession override ${id}: ${status}`);
    showToast(`Concession request ${status}.`);
  };

  // --- EXAMS, DATESHEET, SEATING PLAN & MARKS ---
  const saveExam = (examObj) => {
    setData((prev) => {
      const exists = prev.exams.some((e) => e.id === examObj.id);
      const exams = exists
        ? prev.exams.map((e) => (e.id === examObj.id ? examObj : e))
        : [...prev.exams, { ...examObj, id: examObj.id || `EXM-${Date.now()}`, marksLocked: false }];
      return { ...prev, exams };
    });
    addAuditLog('Examinations', `Saved exam ${examObj.name}`);
    showToast(`Exam "${examObj.name}" saved.`);
  };

  const toggleExamLock = (examId) => {
    setData((prev) => ({
      ...prev,
      exams: prev.exams.map((e) =>
        e.id === examId ? { ...e, marksLocked: !e.marksLocked } : e
      ),
    }));
    addAuditLog('Exam Cell', `Toggled marks lock for exam ${examId}`);
    showToast('Exam marks lock status updated.');
  };

  const updateExamStatus = (examId, status) => {
    setData((prev) => ({
      ...prev,
      exams: prev.exams.map((e) => (e.id === examId ? { ...e, status } : e)),
    }));
    addAuditLog('Exam Cell', `Changed exam ${examId} status to ${status}`);
    showToast(`Exam status updated to ${status}.`);
  };

  const saveDateSheet = (entry) => {
    const item = { ...entry, id: entry.id || `DS-${Date.now().toString().slice(-4)}` };
    setData((prev) => ({ ...prev, examDateSheets: [item, ...(prev.examDateSheets || [])] }));
    addAuditLog('Date Sheet', `Added ${item.className} ${item.subject} on ${item.examDate}`);
    showToast('Date sheet entry added.');
  };

  const saveSeatingPlan = (plan) => {
    const item = { ...plan, id: plan.id || `SEAT-${Date.now().toString().slice(-4)}` };
    setData((prev) => ({ ...prev, seatingPlans: [item, ...(prev.seatingPlans || [])] }));
    addAuditLog('Seating Plan', `Allotted ${item.roomNo} for ${item.classSection}`);
    showToast(`Room ${item.roomNo} allotted.`);
  };

  const saveExamMarksBatch = (examId, subjectName, marksByStudent) => {
    const ex = data.exams.find((e) => e.id === examId);
    if (ex?.marksLocked) {
      showToast('Marks entry is locked by Examination Incharge!', 'error');
      return;
    }
    setData((prev) => {
      const nextMarks = { ...prev.examMarks };
      Object.entries(marksByStudent).forEach(([studentId, val]) => {
        nextMarks[`${examId}::${studentId}::${subjectName}`] = {
          theory: Number(val.theory || 0),
          practical: Number(val.practical || 0),
        };
      });
      return { ...prev, examMarks: nextMarks };
    });
    addAuditLog('Marks Entry', `Saved ${subjectName} marks for exam ${examId}`);
    showToast(`Marks saved for ${subjectName}.`);
  };

  // --- HOMEWORK, SYLLABUS & DISCIPLINE ---
  const saveHomework = (hwObj) => {
    const hw = {
      ...hwObj,
      id: hwObj.id || `HW-${Date.now()}`,
      assignedDate: hwObj.assignedDate || getTodayISO(),
      completedByStudentIds: hwObj.completedByStudentIds || [],
    };
    setData((prev) => {
      const exists = prev.homework.some((h) => h.id === hw.id);
      const homework = exists
        ? prev.homework.map((h) => (h.id === hw.id ? hw : h))
        : [hw, ...prev.homework];
      return { ...prev, homework };
    });
    addAuditLog('Homework', `Assigned homework "${hw.title}" to ${hw.className}-${hw.section}`);
    showToast(`Homework "${hw.title}" saved.`);
  };

  const deleteHomework = (id) => {
    setData((prev) => ({
      ...prev,
      homework: prev.homework.filter((h) => h.id !== id),
    }));
    showToast('Homework removed.', 'info');
  };

  const toggleHomeworkDone = (hwId, studentId) => {
    setData((prev) => ({
      ...prev,
      homework: prev.homework.map((h) => {
        if (h.id !== hwId) return h;
        const set = new Set(h.completedByStudentIds || []);
        if (set.has(studentId)) set.delete(studentId);
        else set.add(studentId);
        return { ...h, completedByStudentIds: Array.from(set) };
      }),
    }));
  };

  const updateSyllabusProgress = (sylId, completedChapters, currentTopic) => {
    setData((prev) => ({
      ...prev,
      syllabusProgress: prev.syllabusProgress.map((s) =>
        s.id === sylId
          ? { ...s, completedChapters: Number(completedChapters), currentTopic, lastUpdated: getTodayISO() }
          : s
      ),
    }));
    addAuditLog('Syllabus', `Updated syllabus progress ${sylId}`);
    showToast('Syllabus progress updated.');
  };

  const addDisciplineLog = (entry) => {
    const item = {
      ...entry,
      id: `DSC-${Date.now().toString().slice(-4)}`,
      date: getTodayISO(),
      status: 'Notified',
    };
    setData((prev) => ({ ...prev, disciplineLogs: [item, ...(prev.disciplineLogs || [])] }));
    addAuditLog('Discipline', `Logged ${item.type} for ${item.studentName}`);
    showToast(`Discipline entry recorded for ${item.studentName}.`);
  };

  const resolveDisciplineLog = (id) => {
    setData((prev) => ({
      ...prev,
      disciplineLogs: prev.disciplineLogs.map((d) =>
        d.id === id ? { ...d, status: 'Resolved' } : d
      ),
    }));
    showToast('Discipline case marked resolved.');
  };

  // --- LIBRARY ---
  const addLibraryBook = (book) => {
    const item = {
      ...book,
      id: `LIB-${Date.now().toString().slice(-4)}`,
      totalCopies: Number(book.totalCopies || 1),
      availableCopies: Number(book.availableCopies ?? book.totalCopies ?? 1),
    };
    setData((prev) => ({ ...prev, libraryBooks: [item, ...(prev.libraryBooks || [])] }));
    addAuditLog('Library', `Cataloged book "${item.title}" (${item.accessionNo})`);
    showToast(`Book "${item.title}" added to catalog.`);
  };

  const issueLibraryBook = (bookId, studentId) => {
    const book = data.libraryBooks.find((b) => b.id === bookId);
    const stu = data.students.find((s) => s.id === studentId);
    if (!book || book.availableCopies <= 0 || !stu) {
      showToast('Book unavailable or invalid student selected.', 'error');
      return;
    }
    const due = new Date();
    due.setDate(due.getDate() + 14);
    const issueRec = {
      id: `LISS-${Date.now().toString().slice(-4)}`,
      bookId,
      borrowerType: 'Student',
      borrowerId: stu.id,
      borrowerName: `${stu.name} (${stu.className.replace('Class ', '')}-${stu.section})`,
      issueDate: getTodayISO(),
      dueDate: due.toISOString().slice(0, 10),
      returnDate: '',
      status: 'Issued',
      fineAmount: 0,
    };
    setData((prev) => ({
      ...prev,
      libraryBooks: prev.libraryBooks.map((b) =>
        b.id === bookId ? { ...b, availableCopies: Math.max(0, b.availableCopies - 1) } : b
      ),
      libraryIssues: [issueRec, ...(prev.libraryIssues || [])],
    }));
    addAuditLog('Library Issue', `Issued "${book.title}" to ${stu.name}`);
    showToast(`Book issued to ${stu.name} (Due: ${issueRec.dueDate}).`);
  };

  const returnLibraryBook = (issueId) => {
    const rec = data.libraryIssues.find((i) => i.id === issueId);
    if (!rec || rec.status === 'Returned') return;
    setData((prev) => ({
      ...prev,
      libraryBooks: prev.libraryBooks.map((b) =>
        b.id === rec.bookId ? { ...b, availableCopies: b.availableCopies + 1 } : b
      ),
      libraryIssues: prev.libraryIssues.map((i) =>
        i.id === issueId ? { ...i, returnDate: getTodayISO(), status: 'Returned' } : i
      ),
    }));
    addAuditLog('Library Return', `Returned book issue ${issueId}`);
    showToast('Book marked as returned.');
  };

  // --- LAB ASSISTANT ---
  const saveLabItem = (item) => {
    const obj = { ...item, id: item.id || `LAB-${Date.now().toString().slice(-4)}`, quantity: Number(item.quantity || 0) };
    setData((prev) => {
      const exists = prev.labItems.some((l) => l.id === obj.id);
      const labItems = exists
        ? prev.labItems.map((l) => (l.id === obj.id ? obj : l))
        : [obj, ...(prev.labItems || [])];
      return { ...prev, labItems };
    });
    addAuditLog('Lab Inventory', `Updated ${obj.labName}: ${obj.itemName} (${obj.quantity} ${obj.unit})`);
    showToast(`Lab inventory saved for ${obj.itemName}.`);
  };

  const saveLabPractical = (prac) => {
    const obj = { ...prac, id: prac.id || `PRAC-${Date.now().toString().slice(-4)}` };
    setData((prev) => {
      const exists = prev.labPracticals.some((p) => p.id === obj.id);
      const labPracticals = exists
        ? prev.labPracticals.map((p) => (p.id === obj.id ? obj : p))
        : [obj, ...(prev.labPracticals || [])];
      return { ...prev, labPracticals };
    });
    addAuditLog('Lab Practicals', `Scheduled ${obj.labName} practical for ${obj.classSection}`);
    showToast(`Lab practical saved (${obj.status}).`);
  };

  // --- TRANSPORT & NOTICES ---
  const saveTransportRoute = (routeObj) => {
    setData((prev) => {
      const exists = prev.transportRoutes.some((r) => r.id === routeObj.id);
      const transportRoutes = exists
        ? prev.transportRoutes.map((r) => (r.id === routeObj.id ? routeObj : r))
        : [...prev.transportRoutes, { ...routeObj, id: routeObj.id || `RT-${Date.now()}` }];
      return { ...prev, transportRoutes };
    });
    addAuditLog('Transport', `Saved bus/van route ${routeObj.routeNo} (${routeObj.vehicleNo})`);
    showToast(`Route "${routeObj.routeName}" saved.`);
  };

  const updateTransportTripStatus = (routeId, tripStatus, delayAlert = '') => {
    setData((prev) => ({
      ...prev,
      transportRoutes: prev.transportRoutes.map((r) =>
        r.id === routeId ? { ...r, tripStatus, delayAlert } : r
      ),
    }));
    addAuditLog('Transport Live', `Updated ${routeId} status: ${tripStatus}`);
    showToast(`Bus trip status updated: ${tripStatus}`);
  };

  const deleteTransportRoute = (id) => {
    setData((prev) => ({
      ...prev,
      transportRoutes: prev.transportRoutes.filter((r) => r.id !== id),
    }));
    showToast('Transport route deleted.', 'info');
  };

  const saveNotice = (noticeObj) => {
    const n = {
      ...noticeObj,
      id: noticeObj.id || `NTC-${Date.now()}`,
      date: noticeObj.date || getTodayISO(),
      issuedBy: noticeObj.issuedBy || currentUser?.name || 'Principal Office',
    };
    setData((prev) => {
      const exists = prev.notices.some((x) => x.id === n.id);
      const notices = exists
        ? prev.notices.map((x) => (x.id === n.id ? n : x))
        : [n, ...prev.notices];
      return { ...prev, notices };
    });
    addAuditLog('Notice Board', `Published circular "${n.title}"`);
    showToast(`Notice "${n.title}" published.`);
  };

  const deleteNotice = (id) => {
    setData((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
    showToast('Notice deleted.', 'info');
  };

  // --- PEON TASKS & CHECKLIST ---
  const addPeonTask = (task) => {
    const item = {
      ...task,
      id: `TSK-${Date.now().toString().slice(-4)}`,
      assignedBy: task.assignedBy || currentUser?.label || 'Office',
      status: 'Pending',
    };
    setData((prev) => ({ ...prev, peonTasks: [item, ...(prev.peonTasks || [])] }));
    addAuditLog('Peon Dispatch', `Assigned task "${item.title}" to Peon`);
    showToast('Task assigned to Peon.');
  };

  const updatePeonTaskStatus = (taskId, status) => {
    setData((prev) => ({
      ...prev,
      peonTasks: prev.peonTasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
    }));
    addAuditLog('Peon Task', `Peon marked task ${taskId} as ${status}`);
    showToast(`Task marked ${status}.`);
  };

  const togglePeonChecklist = (chkId) => {
    setData((prev) => ({
      ...prev,
      peonChecklist: prev.peonChecklist.map((c) =>
        c.id === chkId ? { ...c, done: !c.done } : c
      ),
    }));
  };

  // Helper: compute annual fee summary for a student
  const getStudentFeeSummary = (student) => {
    if (!student) return { annualTotal: 0, concessionDiscount: 0, netAnnual: 0, totalPaid: 0, pendingDues: 0, transportMonthly: 0 };
    const fs = data.feeStructures.find((f) => f.classes.includes(student.className)) || data.feeStructures[1];
    const route = data.transportRoutes.find((r) => r.id === student.transportRouteId);
    const stop = route?.stops.find((s) => s.stopName === student.transportStop);
    const transportMonthly = stop ? stop.monthlyFee : 0;

    const tuitionAnnual = fs.tuitionMonthly * 12;
    const transportAnnual = transportMonthly * 12;
    const baseAnnual = tuitionAnnual + fs.examFeeAnnual + fs.labFeeAnnual + fs.annualCharges + transportAnnual;

    let concessionDiscount = 0;
    if (student.rteFlag || student.concessionType === 'RTE 25% Free Seat') {
      concessionDiscount = tuitionAnnual + fs.examFeeAnnual + fs.labFeeAnnual + fs.annualCharges;
    } else if (student.concessionType === 'Sibling Discount') {
      concessionDiscount = Math.round(tuitionAnnual * 0.15);
    } else if (student.concessionType === 'Staff Ward' || student.concessionType === 'EWS 50% Concession') {
      concessionDiscount = Math.round(tuitionAnnual * 0.5);
    }

    const netAnnual = Math.max(0, baseAnnual - concessionDiscount);
    const txns = data.feeTransactions.filter((t) => t.studentId === student.id && t.session === data.activeSession);
    const totalPaid = txns.reduce((sum, t) => sum + Number(t.netPaid || 0), 0);
    const pendingDues = Math.max(0, netAnnual - totalPaid);

    return {
      feeStructure: fs,
      transportMonthly,
      tuitionMonthly: fs.tuitionMonthly,
      annualTotal: baseAnnual,
      concessionDiscount,
      netAnnual,
      totalPaid,
      pendingDues,
      transactions: txns,
    };
  };

  return (
    <SchoolContext.Provider
      value={{
        data,
        currentUser,
        selectedChildId,
        setSelectedChildId,
        toast,
        showToast,
        loginWithCredentials,
        loginAsRole,
        logout,
        resetDemoData,
        updateSchoolProfile,
        setActiveSession,
        addSession,
        saveBranch,
        updateGlobalSettings,
        toggleRolePermission,
        saveClass,
        saveSubject,
        saveCategory,
        saveStudent,
        issueStudentTC,
        saveEnquiry,
        convertEnquiryToStudent,
        saveVisitor,
        checkoutVisitor,
        addEarlyPickup,
        saveDakEntry,
        updateScholarshipStatus,
        saveStudentAttendance,
        saveStaffAttendance,
        submitLeaveRequest,
        updateLeaveStatus,
        assignSubstitution,
        removeSubstitution,
        updateBellTimings,
        updateTimetableSlot,
        saveFeeStructure,
        collectFee,
        submitExpense,
        approveExpense,
        submitPayrollBatch,
        approvePayrollBatch,
        approveConcession,
        saveExam,
        toggleExamLock,
        updateExamStatus,
        saveDateSheet,
        saveSeatingPlan,
        saveExamMarksBatch,
        saveHomework,
        deleteHomework,
        toggleHomeworkDone,
        updateSyllabusProgress,
        addDisciplineLog,
        resolveDisciplineLog,
        addLibraryBook,
        issueLibraryBook,
        returnLibraryBook,
        saveLabItem,
        saveLabPractical,
        saveTransportRoute,
        updateTransportTripStatus,
        deleteTransportRoute,
        saveNotice,
        deleteNotice,
        addPeonTask,
        updatePeonTaskStatus,
        togglePeonChecklist,
        getStudentFeeSummary,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error('useSchool must be used inside SchoolProvider');
  return ctx;
}
