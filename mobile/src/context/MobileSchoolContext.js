import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOBILE_SEED_DATA } from '../data/seedData';
import { getTodayISO } from '../utils/formatters';

const STORAGE_KEY = 'sms_mobile_erp_v1';
const AUTH_KEY = 'sms_mobile_auth_v1';

const MobileSchoolContext = createContext(null);

export function MobileSchoolProvider({ children }) {
  const [data, setData] = useState(MOBILE_SEED_DATA);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedChildId, setSelectedChildId] = useState('STU-001');
  const [toast, setToast] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [rawData, rawAuth] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(AUTH_KEY),
        ]);
        if (rawData) {
          const parsed = JSON.parse(rawData);
          if (parsed && parsed.students && parsed.schoolProfile) {
            setData({ ...MOBILE_SEED_DATA, ...parsed });
          }
        }
        if (rawAuth) {
          setCurrentUser(JSON.parse(rawAuth));
        }
      } catch {
        // Fallback silently to in-memory seed
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
  }, [data, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (currentUser) {
      AsyncStorage.setItem(AUTH_KEY, JSON.stringify(currentUser)).catch(() => {});
      if (currentUser.role === 'parent' && currentUser.studentIds?.length) {
        setSelectedChildId(currentUser.studentIds[0]);
      }
    } else {
      AsyncStorage.removeItem(AUTH_KEY).catch(() => {});
    }
  }, [currentUser, hydrated]);

  const showToast = (message) => {
    const id = Date.now();
    setToast({ id, message });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 2800);
  };

  const loginWithCredentials = (username, password) => {
    const found = data.mobileAccounts.find(
      (acc) =>
        acc.username.toLowerCase() === username.trim().toLowerCase() &&
        acc.password === password
    );
    if (!found) {
      return { ok: false, error: 'Invalid credentials. Tap any mobile role card below for demo access.' };
    }
    setCurrentUser(found);
    showToast(`Welcome, ${found.name}`);
    return { ok: true, user: found };
  };

  const loginAsRole = (role) => {
    const found = data.mobileAccounts.find((acc) => acc.role === role);
    if (!found) return null;
    setCurrentUser(found);
    showToast(`Signed in as ${found.label}`);
    return found;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Signed out');
  };

  const resetDemoData = async () => {
    const fresh = JSON.parse(JSON.stringify(MOBILE_SEED_DATA));
    setData(fresh);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(fresh)).catch(() => {});
    showToast('Demo data restored to initial UP School state');
  };

  // --- PARENT ACTIONS ---
  const submitLeaveRequest = (leaveObj) => {
    const rec = {
      ...leaveObj,
      id: `LV-${Date.now().toString().slice(-4)}`,
      status: 'Pending',
    };
    setData((prev) => ({ ...prev, leaveRequests: [rec, ...prev.leaveRequests] }));
    showToast('Leave application submitted');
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

  const payStudentFeeOnline = (studentId, amount, mode) => {
    const count = (data.feeTransactions?.length || 0) + 101;
    const txn = {
      id: `TXN-${Date.now().toString().slice(-5)}`,
      receiptNo: `RCPT/25-26/${String(count).padStart(4, '0')}`,
      studentId,
      date: getTodayISO(),
      quarterLabel: 'Online App Installment',
      netPaid: Number(amount),
      paymentMode: mode,
      referenceNo: `UPI-${Date.now().toString().slice(-7)}`,
    };
    setData((prev) => ({ ...prev, feeTransactions: [txn, ...prev.feeTransactions] }));
    showToast(`Paid ₹${Number(amount).toLocaleString('en-IN')} • Receipt ${txn.receiptNo}`);
    return txn;
  };

  const getStudentFeeSummary = (student) => {
    if (!student) return { netAnnual: 0, totalPaid: 0, pendingDues: 0, transactions: [] };
    const fs = data.feeStructures.find((f) => f.classes.includes(student.className)) || data.feeStructures[1];
    const route = data.transportRoutes.find((r) => r.id === student.transportRouteId);
    const stop = route?.stops.find((s) => s.stopName === student.transportStop);
    const transportAnnual = (stop ? stop.monthlyFee : 0) * 12;
    const tuitionAnnual = fs.tuitionMonthly * 12;
    const baseAnnual = tuitionAnnual + fs.examFeeAnnual + fs.labFeeAnnual + fs.annualCharges + transportAnnual;

    let discount = 0;
    if (student.rteFlag) discount = tuitionAnnual + fs.examFeeAnnual + fs.labFeeAnnual + fs.annualCharges;
    else if (student.concessionType === 'Sibling Discount') discount = Math.round(tuitionAnnual * 0.15);
    else if (student.concessionType === 'EWS 50% Concession') discount = Math.round(tuitionAnnual * 0.5);

    const netAnnual = Math.max(0, baseAnnual - discount);
    const txns = data.feeTransactions.filter((t) => t.studentId === student.id);
    const totalPaid = txns.reduce((s, t) => s + Number(t.netPaid || 0), 0);
    return {
      netAnnual,
      totalPaid,
      pendingDues: Math.max(0, netAnnual - totalPaid),
      transactions: txns,
    };
  };

  // --- MANAGER APPROVALS ---
  const approveExpense = (expId, status) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === expId ? { ...e, status } : e)),
    }));
    showToast(`Expense voucher ${status}`);
  };

  const approvePayrollBatch = (batchId, status) => {
    setData((prev) => ({
      ...prev,
      payrollBatches: prev.payrollBatches.map((p) => (p.id === batchId ? { ...p, status } : p)),
    }));
    showToast(`Payroll marked ${status}`);
  };

  const approveConcession = (id, status) => {
    setData((prev) => ({
      ...prev,
      concessionApprovals: prev.concessionApprovals.map((c) => (c.id === id ? { ...c, status } : c)),
    }));
    showToast(`Concession ${status}`);
  };

  // --- PRINCIPAL & VICE PRINCIPAL ---
  const updateLeaveStatus = (leaveId, status) => {
    setData((prev) => ({
      ...prev,
      leaveRequests: prev.leaveRequests.map((l) => (l.id === leaveId ? { ...l, status } : l)),
    }));
    showToast(`Leave ${status}`);
  };

  const assignSubstitution = (sub) => {
    const rec = { ...sub, id: `SUBS-${Date.now().toString().slice(-4)}`, date: getTodayISO() };
    setData((prev) => ({ ...prev, substitutions: [rec, ...prev.substitutions] }));
    showToast(`Proxy assigned for ${sub.classSection}`);
  };

  const publishNotice = (notice) => {
    const item = {
      ...notice,
      id: `NTC-${Date.now().toString().slice(-4)}`,
      date: getTodayISO(),
      issuedBy: currentUser?.name || 'Principal',
    };
    setData((prev) => ({ ...prev, notices: [item, ...prev.notices] }));
    showToast('Circular published to Parents & Staff');
  };

  const addDisciplineLog = (entry) => {
    const item = {
      ...entry,
      id: `DSC-${Date.now().toString().slice(-4)}`,
      date: getTodayISO(),
      status: 'Notified',
    };
    setData((prev) => ({ ...prev, disciplineLogs: [item, ...prev.disciplineLogs] }));
    showToast('Discipline remark recorded');
  };

  const resolveDisciplineLog = (id) => {
    setData((prev) => ({
      ...prev,
      disciplineLogs: prev.disciplineLogs.map((d) => (d.id === id ? { ...d, status: 'Resolved' } : d)),
    }));
    showToast('Discipline case resolved');
  };

  // --- TEACHERS ---
  const saveStudentAttendance = (date, map) => {
    setData((prev) => ({
      ...prev,
      studentAttendance: {
        ...prev.studentAttendance,
        [date]: { ...(prev.studentAttendance[date] || {}), ...map },
      },
    }));
    const abs = Object.values(map).filter((v) => v === 'Absent').length;
    showToast(`Attendance saved (${abs} Absent SMS sent)`);
  };

  const addHomework = (hw) => {
    const item = {
      ...hw,
      id: `HW-${Date.now().toString().slice(-4)}`,
      teacherName: currentUser?.name || 'Faculty',
      completedByStudentIds: [],
    };
    setData((prev) => ({ ...prev, homework: [item, ...prev.homework] }));
    showToast('Homework published to Parent App');
  };

  const saveStudentMarks = (examId, subjectName, marksMap) => {
    setData((prev) => {
      const next = { ...prev.examMarks };
      Object.entries(marksMap).forEach(([stuId, val]) => {
        next[`${examId}::${stuId}::${subjectName}`] = {
          theory: Number(val.theory || 0),
          practical: Number(val.practical || 0),
        };
      });
      return { ...prev, examMarks: next };
    });
    showToast(`Marks saved for ${subjectName}`);
  };

  const incrementSyllabus = (sylId) => {
    setData((prev) => ({
      ...prev,
      syllabusProgress: prev.syllabusProgress.map((s) =>
        s.id === sylId
          ? { ...s, completedChapters: Math.min(s.totalChapters, s.completedChapters + 1) }
          : s
      ),
    }));
    showToast('Syllabus chapter marked completed');
  };

  // --- TRANSPORT INCHARGE ---
  const updateTransportTripStatus = (routeId, tripStatus, delayAlert = '') => {
    setData((prev) => ({
      ...prev,
      transportRoutes: prev.transportRoutes.map((r) =>
        r.id === routeId ? { ...r, tripStatus, delayAlert } : r
      ),
    }));
    showToast(`Bus status updated: ${tripStatus}`);
  };

  // --- PEON ---
  const updatePeonTaskStatus = (taskId, status) => {
    setData((prev) => ({
      ...prev,
      peonTasks: prev.peonTasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
    }));
    showToast(`Task marked ${status}`);
  };

  const togglePeonChecklist = (chkId) => {
    setData((prev) => ({
      ...prev,
      peonChecklist: prev.peonChecklist.map((c) => (c.id === chkId ? { ...c, done: !c.done } : c)),
    }));
  };

  return (
    <MobileSchoolContext.Provider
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
        submitLeaveRequest,
        toggleHomeworkDone,
        payStudentFeeOnline,
        getStudentFeeSummary,
        approveExpense,
        approvePayrollBatch,
        approveConcession,
        updateLeaveStatus,
        assignSubstitution,
        publishNotice,
        addDisciplineLog,
        resolveDisciplineLog,
        saveStudentAttendance,
        addHomework,
        saveStudentMarks,
        incrementSyllabus,
        updateTransportTripStatus,
        updatePeonTaskStatus,
        togglePeonChecklist,
      }}
    >
      {children}
    </MobileSchoolContext.Provider>
  );
}

export function useMobileSchool() {
  const ctx = useContext(MobileSchoolContext);
  if (!ctx) throw new Error('useMobileSchool must be used inside MobileSchoolProvider');
  return ctx;
}

