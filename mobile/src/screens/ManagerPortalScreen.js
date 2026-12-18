import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MobileHeader from '../components/MobileHeader';
import BottomTabs from '../components/BottomTabs';
import { useMobileSchool } from '../context/MobileSchoolContext';
import { COLORS } from '../theme/colors';
import { formatDateIN, formatINR, getTodayISO } from '../utils/formatters';

const TABS = [
  { id: 'overview', label: 'Executive', icon: '📊' },
  { id: 'approvals', label: 'Approvals', icon: '✓' },
  { id: 'branches', label: 'Campuses', icon: '🏫' },
];

export default function ManagerPortalScreen() {
  const {
    data,
    approveExpense,
    approvePayrollBatch,
    approveConcession,
    updateLeaveStatus,
  } = useMobileSchool();
  const [tab, setTab] = useState('overview');
  const today = getTodayISO();

  const totalRev = data.branches.reduce((s, b) => s + Number(b.monthlyFeeCollected || 0), 0);
  const totalExp = data.branches.reduce((s, b) => s + Number(b.monthlyExpense || 0), 0);
  const totalDues = data.branches.reduce((s, b) => s + Number(b.pendingDues || 0), 0);
  const totalStudents = data.branches.reduce((s, b) => s + Number(b.enrolledStudents || 0), 0);

  const todayStuAtt = data.studentAttendance[today] || {};
  const stuPresent = data.students.filter(
    (s) => todayStuAtt[s.id] === 'Present' || todayStuAtt[s.id] === 'Late'
  ).length;
  const stuPct = data.students.length ? Math.round((stuPresent / data.students.length) * 100) : 0;

  const pendingPayrolls = data.payrollBatches.filter((p) => p.status === 'Pending Manager Approval');
  const pendingExpenses = data.expenses.filter((e) => e.status === 'Pending Manager Approval');
  const pendingConcessions = data.concessionApprovals.filter((c) => c.status === 'Pending Manager Approval');
  const pendingLeaves = data.leaveRequests.filter((l) => l.applicantType === 'Staff' && l.status === 'Pending');
  const pendingCount =
    pendingPayrolls.length + pendingExpenses.length + pendingConcessions.length + pendingLeaves.length;

  return (
    <View style={styles.root}>
      <MobileHeader
        title="Manager Executive App"
        subtitle={`${data.schoolProfile.schoolName} • Top-Level Management`}
      />

      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {tab === 'overview' && (
          <>
            <View style={styles.heroCard}>
              <Text style={styles.heroTag}>MANAGEMENT COMMAND OVERVIEW</Text>
              <Text style={styles.heroAmount}>{formatINR(totalRev - totalExp)}</Text>
              <Text style={styles.heroSub}>Monthly Net Group Surplus ({data.branches.length} Campuses)</Text>
              <View style={styles.heroMetrics}>
                <View style={styles.heroBox}>
                  <Text style={styles.heroBoxLbl}>Revenue/Mo</Text>
                  <Text style={styles.heroBoxVal}>{formatINR(totalRev)}</Text>
                </View>
                <View style={styles.heroBox}>
                  <Text style={styles.heroBoxLbl}>Expenses/Mo</Text>
                  <Text style={styles.heroBoxVal}>{formatINR(totalExp)}</Text>
                </View>
              </View>
            </View>

            <View style={styles.kpiGrid}>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>Enrolled Cohort</Text>
                <Text style={styles.kpiVal}>{totalStudents.toLocaleString('en-IN')}</Text>
                <Text style={styles.kpiSub}>Today Att: {stuPct}%</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>Pending Dues</Text>
                <Text style={[styles.kpiVal, { color: COLORS.rose }]}>{formatINR(totalDues)}</Text>
                <Text style={styles.kpiSub}>Across branches</Text>
              </View>
              <TouchableOpacity style={styles.kpiCard} onPress={() => setTab('approvals')}>
                <Text style={styles.kpiLbl}>Action Required</Text>
                <Text style={[styles.kpiVal, { color: COLORS.primary }]}>{pendingCount}</Text>
                <Text style={styles.kpiSub}>Tap to review</Text>
              </TouchableOpacity>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>RTE 25% Students</Text>
                <Text style={[styles.kpiVal, { color: COLORS.emerald }]}>
                  {data.students.filter((s) => s.rteFlag).length}
                </Text>
                <Text style={styles.kpiSub}>Active quota seats</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Departmental Status Snapshot</Text>
              <View style={styles.snapRow}>
                <Text style={styles.rowTitle}>Pending Payroll Batches</Text>
                <Text style={styles.badge}>{pendingPayrolls.length}</Text>
              </View>
              <View style={styles.snapRow}>
                <Text style={styles.rowTitle}>Pending Expense Vouchers</Text>
                <Text style={styles.badge}>{pendingExpenses.length}</Text>
              </View>
              <View style={styles.snapRow}>
                <Text style={styles.rowTitle}>Concession Overrides</Text>
                <Text style={styles.badge}>{pendingConcessions.length}</Text>
              </View>
              <View style={styles.snapRow}>
                <Text style={styles.rowTitle}>Pending Staff Leaves</Text>
                <Text style={styles.badge}>{pendingLeaves.length}</Text>
              </View>
            </View>
          </>
        )}

        {tab === 'approvals' && (
          <>
            {pendingPayrolls.map((b) => (
              <View key={b.id} style={styles.card}>
                <Text style={styles.tagPurple}>PAYROLL SANCTION</Text>
                <Text style={styles.cardTitle}>{b.month} Staff Salary ({b.staffCount} Staff)</Text>
                <Text style={styles.rowSub}>
                  Net Payable: {formatINR(b.netPayable)} • By {b.preparedBy}
                </Text>
                <View style={styles.btnRow}>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.emerald }]}
                    onPress={() => approvePayrollBatch(b.id, 'Approved & Paid')}
                  >
                    <Text style={styles.btnText}>Approve & Pay</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.rose }]}
                    onPress={() => approvePayrollBatch(b.id, 'On Hold')}
                  >
                    <Text style={styles.btnText}>Hold</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {pendingExpenses.map((e) => (
              <View key={e.id} style={styles.card}>
                <Text style={styles.tagAmber}>EXPENSE • {e.voucherNo}</Text>
                <Text style={styles.cardTitle}>
                  {e.category} — {formatINR(e.amount)}
                </Text>
                <Text style={styles.rowSub}>{e.description} ({e.requestedBy})</Text>
                <View style={styles.btnRow}>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.emerald }]}
                    onPress={() => approveExpense(e.id, 'Approved')}
                  >
                    <Text style={styles.btnText}>Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.rose }]}
                    onPress={() => approveExpense(e.id, 'Rejected')}
                  >
                    <Text style={styles.btnText}>Reject</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {pendingConcessions.map((c) => (
              <View key={c.id} style={styles.card}>
                <Text style={styles.tagBlue}>FEE CONCESSION OVERRIDE</Text>
                <Text style={styles.cardTitle}>
                  {c.studentName} ({c.classSection})
                </Text>
                <Text style={styles.rowSub}>
                  {c.requestedConcession} • Impact: {formatINR(c.annualImpact)}/yr • {c.reason}
                </Text>
                <View style={styles.btnRow}>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.emerald }]}
                    onPress={() => approveConcession(c.id, 'Approved')}
                  >
                    <Text style={styles.btnText}>Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.rose }]}
                    onPress={() => approveConcession(c.id, 'Rejected')}
                  >
                    <Text style={styles.btnText}>Decline</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {pendingLeaves.map((lv) => (
              <View key={lv.id} style={styles.card}>
                <Text style={styles.tagAmber}>STAFF LEAVE</Text>
                <Text style={styles.cardTitle}>
                  {lv.applicantName} ({lv.classOrDept})
                </Text>
                <Text style={styles.rowSub}>
                  {lv.leaveType} • {formatDateIN(lv.fromDate)} — {lv.reason}
                </Text>
                <View style={styles.btnRow}>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.emerald }]}
                    onPress={() => updateLeaveStatus(lv.id, 'Approved')}
                  >
                    <Text style={styles.btnText}>Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: COLORS.rose }]}
                    onPress={() => updateLeaveStatus(lv.id, 'Rejected')}
                  >
                    <Text style={styles.btnText}>Reject</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {pendingCount === 0 && (
              <View style={styles.card}>
                <Text style={[styles.cardTitle, { color: COLORS.emerald }]}>
                  All Manager Approvals Cleared ✓
                </Text>
                <Text style={styles.rowSub}>No pending payrolls, expenses, concessions or leaves.</Text>
              </View>
            )}
          </>
        )}

        {tab === 'branches' && (
          <>
            {data.branches.map((b) => (
              <View key={b.id} style={styles.card}>
                <View style={styles.snapRow}>
                  <Text style={[styles.cardTitle, { flex: 1 }]}>{b.name}</Text>
                  <Text style={styles.badge}>{b.board}</Text>
                </View>
                <Text style={styles.rowSub}>
                  Strength: {b.enrolledStudents} / {b.capacity}
                </Text>
                <View style={styles.heroMetrics}>
                  <View>
                    <Text style={styles.kpiLbl}>Collected/Mo</Text>
                    <Text style={[styles.rowTitle, { color: COLORS.emerald }]}>{formatINR(b.monthlyFeeCollected)}</Text>
                  </View>
                  <View>
                    <Text style={styles.kpiLbl}>Pending Dues</Text>
                    <Text style={[styles.rowTitle, { color: COLORS.rose }]}>{formatINR(b.pendingDues)}</Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>

      <BottomTabs tabs={TABS} activeTab={tab} onChange={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  body: { flex: 1 },
  content: { padding: 14, gap: 12, paddingBottom: 30 },
  heroCard: { backgroundColor: COLORS.dark, borderRadius: 18, padding: 18 },
  heroTag: { color: '#fbbf24', fontSize: 10, fontWeight: '800' },
  heroAmount: { color: '#34d399', fontSize: 26, fontWeight: '800', marginTop: 6 },
  heroSub: { color: '#cbd5e1', fontSize: 12, marginTop: 2 },
  heroMetrics: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, gap: 10 },
  heroBox: { flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: 10 },
  heroBoxLbl: { color: '#94a3b8', fontSize: 10 },
  heroBoxVal: { color: '#fff', fontSize: 13, fontWeight: '800', marginTop: 2 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { width: '48%', backgroundColor: '#fff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  kpiLbl: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase' },
  kpiVal: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  kpiSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  snapRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  rowTitle: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted },
  badge: { backgroundColor: COLORS.primaryLight, color: COLORS.primary, fontSize: 11, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  tagPurple: { alignSelf: 'flex-start', backgroundColor: COLORS.purpleLight, color: COLORS.purple, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  tagAmber: { alignSelf: 'flex-start', backgroundColor: COLORS.amberLight, color: COLORS.amber, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  tagBlue: { alignSelf: 'flex-start', backgroundColor: COLORS.blueLight, color: COLORS.blue, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  btn: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '800' },
});

