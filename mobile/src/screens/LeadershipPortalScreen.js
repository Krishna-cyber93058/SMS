import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MobileHeader from '../components/MobileHeader';
import BottomTabs from '../components/BottomTabs';
import { useMobileSchool } from '../context/MobileSchoolContext';
import { COLORS } from '../theme/colors';
import { formatDateIN, getTodayISO } from '../utils/formatters';

const TABS = [
  { id: 'overview', label: 'Campus', icon: '🏫' },
  { id: 'proxy', label: 'Proxy/Leaves', icon: '🔄' },
  { id: 'notices', label: 'Circulars', icon: '📢' },
];

export default function LeadershipPortalScreen() {
  const {
    data,
    currentUser,
    updateLeaveStatus,
    assignSubstitution,
    publishNotice,
    addDisciplineLog,
    resolveDisciplineLog,
  } = useMobileSchool();

  const [tab, setTab] = useState('overview');
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeBody, setNoticeBody] = useState('');
  const [discNote, setDiscNote] = useState('');

  const isVP = currentUser?.role === 'vice_principal';
  const today = getTodayISO();
  const todayStu = data.studentAttendance[today] || {};
  const stuPresent = data.students.filter(
    (s) => todayStu[s.id] === 'Present' || todayStu[s.id] === 'Late'
  ).length;
  const todayStaff = data.staffAttendance[today] || {};
  const absentTeachers = data.staff.filter(
    (st) => todayStaff[st.id] === 'Absent' || todayStaff[st.id] === 'On Leave'
  );
  const pendingLeaves = data.leaveRequests.filter((l) => l.status === 'Pending');

  const handlePublishNotice = () => {
    if (!noticeTitle.trim() || !noticeBody.trim()) return;
    publishNotice({ title: noticeTitle.trim(), category: 'Administration', content: noticeBody.trim() });
    setNoticeTitle('');
    setNoticeBody('');
  };

  const handleAddDiscipline = () => {
    if (!discNote.trim()) return;
    const stu = data.students[0];
    addDisciplineLog({
      studentName: stu.name,
      classSection: `${stu.className}-${stu.section}`,
      type: 'Campus Advisory',
      note: discNote.trim(),
    });
    setDiscNote('');
  };

  return (
    <View style={styles.root}>
      <MobileHeader
        title={isVP ? 'Vice Principal App' : 'Principal Command App'}
        subtitle={`${data.schoolProfile.schoolName} • ${data.bellTimings.activeSeason} Bell`}
      />

      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {tab === 'overview' && (
          <>
            <View style={styles.kpiGrid}>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>Student Attendance</Text>
                <Text style={[styles.kpiVal, { color: COLORS.emerald }]}>
                  {Math.round((stuPresent / data.students.length) * 100)}%
                </Text>
                <Text style={styles.kpiSub}>{stuPresent}/{data.students.length} present</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>Absent Teachers</Text>
                <Text style={[styles.kpiVal, { color: COLORS.amber }]}>{absentTeachers.length}</Text>
                <Text style={styles.kpiSub}>{data.substitutions.length} proxy set</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>Pending Leaves</Text>
                <Text style={[styles.kpiVal, { color: COLORS.primary }]}>{pendingLeaves.length}</Text>
                <Text style={styles.kpiSub}>Staff & students</Text>
              </View>
              <View style={styles.kpiCard}>
                <Text style={styles.kpiLbl}>Discipline Cases</Text>
                <Text style={[styles.kpiVal, { color: COLORS.rose }]}>
                  {data.disciplineLogs.filter((d) => d.status !== 'Resolved').length}
                </Text>
                <Text style={styles.kpiSub}>Open advisories</Text>
              </View>
            </View>

            {/* Syllabus Monitor */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Syllabus Completion Monitor</Text>
              {data.syllabusProgress.map((sy) => {
                const pct = Math.round((sy.completedChapters / sy.totalChapters) * 100);
                return (
                  <View key={sy.id} style={styles.rowBorder}>
                    <View style={styles.rowBetween}>
                      <Text style={styles.rowTitle}>{sy.className} • {sy.subject}</Text>
                      <Text style={{ fontWeight: '800', color: COLORS.emerald, fontSize: 12 }}>{pct}%</Text>
                    </View>
                    <Text style={styles.rowSub}>Topic: {sy.currentTopic}</Text>
                  </View>
                );
              })}
            </View>

            {/* Discipline Log */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Campus Discipline Log</Text>
              <TextInput
                style={styles.input}
                value={discNote}
                onChangeText={setDiscNote}
                placeholder="Log late arrival / uniform note for Class 10-A..."
              />
              <TouchableOpacity style={styles.darkBtn} onPress={handleAddDiscipline}>
                <Text style={styles.btnText}>Add Discipline Record</Text>
              </TouchableOpacity>
              {data.disciplineLogs.map((d) => (
                <View key={d.id} style={[styles.rowBorder, styles.rowBetween]}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{d.studentName} ({d.classSection}) • {d.type}</Text>
                    <Text style={styles.rowSub}>{d.note}</Text>
                  </View>
                  {d.status !== 'Resolved' ? (
                    <TouchableOpacity style={styles.smallBtn} onPress={() => resolveDisciplineLog(d.id)}>
                      <Text style={styles.btnText}>Resolve</Text>
                    </TouchableOpacity>
                  ) : (
                    <Text style={{ color: COLORS.emerald, fontWeight: '800', fontSize: 11 }}>Resolved</Text>
                  )}
                </View>
              ))}
            </View>
          </>
        )}

        {tab === 'proxy' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Absent Teachers & Quick Proxy</Text>
              {absentTeachers.map((t) => (
                <View key={t.id} style={styles.rowBorder}>
                  <Text style={styles.rowTitle}>Absent: {t.name} ({t.assignedClass})</Text>
                  <Text style={styles.rowSub}>Assign free faculty for Class 10-A Period 3</Text>
                  <TouchableOpacity
                    style={[styles.darkBtn, { backgroundColor: COLORS.amber, marginTop: 6 }]}
                    onPress={() =>
                      assignSubstitution({
                        absentTeacherId: t.id,
                        classSection: 'Class 10-A',
                        period: 4,
                        subject: 'Hindi Revision',
                        substituteTeacherId: 'STF-003',
                        note: 'Assigned via Mobile App',
                      })
                    }
                  >
                    <Text style={styles.btnText}>Assign Smt. Sunita Verma as Proxy</Text>
                  </TouchableOpacity>
                </View>
              ))}
              {data.substitutions.map((s) => (
                <View key={s.id} style={styles.rowBorder}>
                  <Text style={styles.rowTitle}>Active Proxy: P{s.period} • {s.classSection} ({s.subject})</Text>
                  <Text style={styles.rowSub}>{s.note}</Text>
                </View>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Leave Approvals ({pendingLeaves.length} Pending)</Text>
              {data.leaveRequests.map((lv) => (
                <View key={lv.id} style={styles.rowBorder}>
                  <Text style={styles.rowTitle}>{lv.applicantName} ({lv.applicantType})</Text>
                  <Text style={styles.rowSub}>{lv.leaveType} • {formatDateIN(lv.fromDate)} — {lv.reason}</Text>
                  {lv.status === 'Pending' ? (
                    <View style={styles.btnRow}>
                      <TouchableOpacity
                        style={[styles.smallBtn, { backgroundColor: COLORS.emerald, flex: 1, alignItems: 'center' }]}
                        onPress={() => updateLeaveStatus(lv.id, 'Approved')}
                      >
                        <Text style={styles.btnText}>Approve</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.smallBtn, { backgroundColor: COLORS.rose, flex: 1, alignItems: 'center' }]}
                        onPress={() => updateLeaveStatus(lv.id, 'Rejected')}
                      >
                        <Text style={styles.btnText}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <Text style={{ fontSize: 11, fontWeight: '800', color: COLORS.emerald, marginTop: 4 }}>
                      Status: {lv.status}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </>
        )}

        {tab === 'notices' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Broadcast New Circular</Text>
              <TextInput
                style={styles.input}
                value={noticeTitle}
                onChangeText={setNoticeTitle}
                placeholder="Circular Headline..."
              />
              <TextInput
                style={[styles.input, { height: 70, textAlignVertical: 'top' }]}
                multiline
                value={noticeBody}
                onChangeText={setNoticeBody}
                placeholder="Circular message for Parents & Teachers..."
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={handlePublishNotice}>
                <Text style={styles.btnText}>Publish Circular Now</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Recent Circulars ({data.notices.length})</Text>
              {data.notices.map((n) => (
                <View key={n.id} style={styles.rowBorder}>
                  <Text style={{ fontSize: 10, fontWeight: '800', color: COLORS.primary }}>
                    {n.category} • {formatDateIN(n.date)}
                  </Text>
                  <Text style={styles.rowTitle}>{n.title}</Text>
                  <Text style={styles.rowSub}>{n.content}</Text>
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
  body: { flex: 1 },
  content: { padding: 14, gap: 12, paddingBottom: 30 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { width: '48%', backgroundColor: '#fff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  kpiLbl: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, textTransform: 'uppercase' },
  kpiVal: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  kpiSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  rowBorder: { paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f1f5f9', gap: 3 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowTitle: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 12 },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 10, paddingVertical: 11, alignItems: 'center' },
  darkBtn: { backgroundColor: COLORS.dark, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  smallBtn: { backgroundColor: COLORS.emerald, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '800' },
});

