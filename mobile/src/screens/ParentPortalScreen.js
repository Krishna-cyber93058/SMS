import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import MobileHeader from '../components/MobileHeader';
import BottomTabs from '../components/BottomTabs';
import { useMobileSchool } from '../context/MobileSchoolContext';
import { COLORS } from '../theme/colors';
import { calculateDivision, calculateGrade, formatDateIN, formatINR, getTodayISO } from '../utils/formatters';

const TABS = [
  { id: 'home', label: 'Overview', icon: '🏠' },
  { id: 'academics', label: 'Academics', icon: '📚' },
  { id: 'fees', label: 'Fees & Pay', icon: '₹' },
  { id: 'bus', label: 'Bus & Info', icon: '🚌' },
];

export default function ParentPortalScreen() {
  const {
    data,
    currentUser,
    selectedChildId,
    setSelectedChildId,
    submitLeaveRequest,
    toggleHomeworkDone,
    payStudentFeeOnline,
    getStudentFeeSummary,
  } = useMobileSchool();

  const [tab, setTab] = useState('home');
  const [leaveReason, setLeaveReason] = useState('');
  const [payMode, setPayMode] = useState('UPI (GPay / PhonePe)');

  const children = data.students.filter((s) => (currentUser?.studentIds || ['STU-001']).includes(s.id));
  const child = data.students.find((s) => s.id === selectedChildId) || children[0];
  const feeSummary = getStudentFeeSummary(child);

  const attEntries = Object.entries(data.studentAttendance);
  let marked = 0;
  let present = 0;
  attEntries.forEach(([, map]) => {
    if (map[child.id]) {
      marked += 1;
      if (map[child.id] === 'Present' || map[child.id] === 'Late') present += 1;
    }
  });
  const attPct = marked ? Math.round((present / marked) * 100) : 100;

  const myHomework = data.homework.filter(
    (h) => h.className === child.className && h.section === child.section
  );
  const myBooks = data.libraryIssues.filter((i) => i.borrowerId === child.id && i.status !== 'Returned');
  const route = data.transportRoutes.find((r) => r.id === child.transportRouteId);
  const myLeaves = data.leaveRequests.filter((l) => l.applicantId === child.id);

  // Marks summary for Half-Yearly
  const examId = 'EXM-02';
  let grandMax = 0;
  let grandObt = 0;
  const markRows = data.subjects.map((sub) => {
    const entry = data.examMarks[`${examId}::${child.id}::${sub.name}`] || { theory: 0, practical: 0 };
    const max = sub.theoryMax + sub.practicalMax;
    const obt = entry.theory + entry.practical;
    grandMax += max;
    grandObt += obt;
    return {
      name: sub.name,
      theory: entry.theory,
      practical: entry.practical,
      obt,
      max,
      grade: calculateGrade((obt / max) * 100),
    };
  });
  const overallPct = grandMax ? (grandObt / grandMax) * 100 : 0;

  const handleApplyLeave = () => {
    if (!leaveReason.trim()) return;
    submitLeaveRequest({
      applicantType: 'Student',
      applicantId: child.id,
      applicantName: child.name,
      classOrDept: `${child.className}-${child.section}`,
      leaveType: 'Medical / Parent Request',
      fromDate: getTodayISO(),
      toDate: getTodayISO(),
      reason: leaveReason.trim(),
    });
    setLeaveReason('');
  };

  return (
    <View style={styles.root}>
      <MobileHeader
        title="Parent App Portal"
        subtitle={`${data.schoolProfile.schoolName} • Session ${data.activeSession}`}
      />

      {/* Multi-Child Switcher Bar */}
      <View style={styles.childBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {children.map((ch) => {
            const active = ch.id === child.id;
            return (
              <TouchableOpacity
                key={ch.id}
                style={[styles.childPill, active && styles.childPillActive]}
                onPress={() => setSelectedChildId(ch.id)}
              >
                <Text style={[styles.childName, active && { color: '#ffffff' }]}>
                  {ch.name} ({ch.className.replace('Class ', '')}-{ch.section})
                </Text>
                <Text style={[styles.childSr, active && { color: '#fed7aa' }]}>SR: {ch.srNo}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {tab === 'home' && (
          <>
            <View style={styles.kpiGrid}>
              <TouchableOpacity style={styles.kpiCard} onPress={() => setTab('academics')}>
                <Text style={styles.kpiLabel}>Attendance</Text>
                <Text style={[styles.kpiVal, { color: COLORS.emerald }]}>{attPct}%</Text>
                <Text style={styles.kpiSub}>{present}/{marked} days</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.kpiCard} onPress={() => setTab('fees')}>
                <Text style={styles.kpiLabel}>Pending Dues</Text>
                <Text style={[styles.kpiVal, { color: COLORS.rose }]}>{formatINR(feeSummary.pendingDues)}</Text>
                <Text style={styles.kpiSub}>Tap to pay UPI</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.kpiCard} onPress={() => setTab('academics')}>
                <Text style={styles.kpiLabel}>Homework</Text>
                <Text style={styles.kpiVal}>{myHomework.length}</Text>
                <Text style={styles.kpiSub}>Active tasks</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.kpiCard} onPress={() => setTab('bus')}>
                <Text style={styles.kpiLabel}>School Bus</Text>
                <Text style={[styles.kpiVal, { fontSize: 15 }]}>{route ? route.routeNo : 'Self'}</Text>
                <Text style={styles.kpiSub} numberOfLines={1}>{child.transportStop || 'Walk-in'}</Text>
              </TouchableOpacity>
            </View>

            {/* Quick Leave Application */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Apply Leave for {child.name}</Text>
              <TextInput
                style={styles.input}
                value={leaveReason}
                onChangeText={setLeaveReason}
                placeholder="Reason (e.g. Fever / Family Function)..."
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={handleApplyLeave}>
                <Text style={styles.primaryBtnText}>Send Leave Request to Class Teacher</Text>
              </TouchableOpacity>
              {myLeaves.map((lv) => (
                <View key={lv.id} style={styles.listRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{lv.leaveType} • {formatDateIN(lv.fromDate)}</Text>
                    <Text style={styles.rowSub}>{lv.reason}</Text>
                  </View>
                  <Text style={styles.badgeAmber}>{lv.status}</Text>
                </View>
              ))}
            </View>

            {/* Latest Circulars */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>School Circulars & PTM Notices</Text>
              {data.notices.slice(0, 3).map((n) => (
                <View key={n.id} style={styles.noticeItem}>
                  <Text style={styles.noticeCat}>{n.category} • {formatDateIN(n.date)}</Text>
                  <Text style={styles.rowTitle}>{n.title}</Text>
                  <Text style={styles.rowSub}>{n.content}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {tab === 'academics' && (
          <>
            {/* Homework Checklist */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Daily Homework ({child.className}-{child.section})</Text>
              {myHomework.map((hw) => {
                const done = (hw.completedByStudentIds || []).includes(child.id);
                return (
                  <View key={hw.id} style={styles.listRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.noticeCat}>{hw.subject} • Due {formatDateIN(hw.dueDate)}</Text>
                      <Text style={styles.rowTitle}>{hw.title}</Text>
                      <Text style={styles.rowSub}>{hw.description}</Text>
                    </View>
                    <TouchableOpacity
                      style={[styles.smallBtn, done && { backgroundColor: COLORS.emerald }]}
                      onPress={() => toggleHomeworkDone(hw.id, child.id)}
                    >
                      <Text style={styles.smallBtnText}>{done ? 'Done ✓' : 'Mark Done'}</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>

            {/* Report Card Summary */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Half-Yearly Report Card</Text>
              <Text style={styles.rowSub}>
                Total: {grandObt}/{grandMax} ({overallPct.toFixed(1)}%) • {calculateDivision(overallPct)}
              </Text>
              {markRows.map((r) => (
                <View key={r.name} style={styles.markRow}>
                  <Text style={[styles.rowTitle, { flex: 1 }]}>{r.name}</Text>
                  <Text style={styles.rowSub}>Th:{r.theory} + Pr:{r.practical}</Text>
                  <Text style={styles.markTotal}>{r.obt}/{r.max} ({r.grade})</Text>
                </View>
              ))}
            </View>

            {/* Library Issued Books */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Library Books Issued</Text>
              {myBooks.length === 0 ? (
                <Text style={styles.rowSub}>No books currently issued.</Text>
              ) : (
                myBooks.map((b) => (
                  <View key={b.id} style={styles.listRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.rowTitle}>{b.bookTitle}</Text>
                      <Text style={styles.rowSub}>Due: {formatDateIN(b.dueDate)}</Text>
                    </View>
                    <Text style={styles.badgeAmber}>{b.status}</Text>
                  </View>
                ))
              )}
            </View>
          </>
        )}

        {tab === 'fees' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Fee Summary — {child.name}</Text>
              <View style={styles.feeGrid}>
                <View>
                  <Text style={styles.kpiLabel}>Net Annual</Text>
                  <Text style={styles.rowTitle}>{formatINR(feeSummary.netAnnual)}</Text>
                </View>
                <View>
                  <Text style={styles.kpiLabel}>Paid</Text>
                  <Text style={[styles.rowTitle, { color: COLORS.emerald }]}>{formatINR(feeSummary.totalPaid)}</Text>
                </View>
                <View>
                  <Text style={styles.kpiLabel}>Pending</Text>
                  <Text style={[styles.rowTitle, { color: COLORS.rose }]}>{formatINR(feeSummary.pendingDues)}</Text>
                </View>
              </View>

              {feeSummary.pendingDues > 0 ? (
                <>
                  <View style={styles.modeRow}>
                    {['UPI (GPay / PhonePe)', 'Debit/Credit Card', 'NetBanking'].map((m) => (
                      <TouchableOpacity
                        key={m}
                        style={[styles.modePill, payMode === m && styles.modePillActive]}
                        onPress={() => setPayMode(m)}
                      >
                        <Text style={[styles.modeText, payMode === m && { color: '#fff' }]}>{m.split(' ')[0]}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: COLORS.emerald }]}
                    onPress={() => payStudentFeeOnline(child.id, feeSummary.pendingDues, payMode)}
                  >
                    <Text style={styles.primaryBtnText}>
                      Pay {formatINR(feeSummary.pendingDues)} Now via {payMode.split(' ')[0]}
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <Text style={[styles.badgeAmber, { backgroundColor: COLORS.emeraldLight, color: COLORS.emerald, alignSelf: 'flex-start', marginTop: 10 }]}>
                  All Session Fees Cleared ✓
                </Text>
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Paid Receipts ({feeSummary.transactions.length})</Text>
              {feeSummary.transactions.map((t) => (
                <View key={t.id} style={styles.listRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{t.receiptNo}</Text>
                    <Text style={styles.rowSub}>{t.quarterLabel} • {t.paymentMode}</Text>
                    <Text style={styles.rowSub}>{formatDateIN(t.date)}</Text>
                  </View>
                  <Text style={[styles.rowTitle, { color: COLORS.emerald }]}>{formatINR(t.netPaid)}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {tab === 'bus' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Live Bus & Transport Status</Text>
              {route ? (
                <>
                  <Text style={styles.rowTitle}>{route.routeNo} • {route.vehicleNo}</Text>
                  <Text style={styles.rowSub}>{route.routeName} • Stop: {child.transportStop}</Text>
                  <View style={styles.liveBox}>
                    <Text style={styles.liveStatus}>Live Trip: {route.tripStatus}</Text>
                    {route.delayAlert ? <Text style={styles.delayText}>{route.delayAlert}</Text> : null}
                  </View>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: COLORS.blue }]}
                    onPress={() => Linking.openURL(`tel:${route.driverPhone}`)}
                  >
                    <Text style={styles.primaryBtnText}>Call Driver: {route.driverName} (+91 {route.driverPhone})</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <Text style={styles.rowSub}>Registered as Private / Self-Drop commuter.</Text>
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>UP School Holiday List</Text>
              {data.holidays.map((h) => (
                <View key={h.id} style={styles.listRow}>
                  <Text style={styles.rowTitle}>{h.name}</Text>
                  <Text style={styles.noticeCat}>{formatDateIN(h.date)}</Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      <BottomTabs tabs={TABS} activeTab={tab} onChange={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  childBar: { backgroundColor: '#ffffff', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  childPill: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  childPillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  childName: { fontSize: 12, fontWeight: '800', color: COLORS.text },
  childSr: { fontSize: 10, color: COLORS.textMuted },
  body: { flex: 1 },
  bodyContent: { padding: 14, gap: 12, paddingBottom: 30 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { width: '48%', backgroundColor: '#fff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  kpiLabel: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase' },
  kpiVal: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  kpiSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 12 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 10, paddingVertical: 11, alignItems: 'center', marginTop: 4 },
  primaryBtnText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  listRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  rowTitle: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 1 },
  badgeAmber: { backgroundColor: COLORS.amberLight, color: COLORS.amber, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 99 },
  noticeItem: { paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f1f5f9', gap: 2 },
  noticeCat: { fontSize: 10, fontWeight: '800', color: COLORS.primary },
  smallBtn: { backgroundColor: COLORS.dark, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  smallBtnText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  markRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  markTotal: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  feeGrid: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  modeRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  modePill: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
  modePillActive: { backgroundColor: COLORS.dark, borderColor: COLORS.dark },
  modeText: { fontSize: 11, fontWeight: '700', color: COLORS.text },
  liveBox: { backgroundColor: COLORS.emeraldLight, borderRadius: 10, padding: 10, marginTop: 4 },
  liveStatus: { fontSize: 12, fontWeight: '800', color: COLORS.emerald },
  delayText: { fontSize: 11, color: COLORS.rose, marginTop: 2, fontWeight: '600' },
});

