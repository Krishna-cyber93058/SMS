import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MobileHeader from '../components/MobileHeader';
import BottomTabs from '../components/BottomTabs';
import { useMobileSchool } from '../context/MobileSchoolContext';
import { COLORS } from '../theme/colors';
import { getDaysAgoISO, getTodayISO } from '../utils/formatters';

const TABS = [
  { id: 'schedule', label: 'Schedule', icon: '📅' },
  { id: 'attendance', label: 'Attendance', icon: '✓' },
  { id: 'academics', label: 'HW & Marks', icon: '📝' },
  { id: 'leave', label: 'Leave', icon: '🗓' },
];

export default function TeacherPortalScreen() {
  const {
    data,
    currentUser,
    saveStudentAttendance,
    updateLeaveStatus,
    addHomework,
    saveStudentMarks,
    incrementSyllabus,
    submitLeaveRequest,
  } = useMobileSchool();

  const [tab, setTab] = useState('schedule');
  const isClassTeacher = currentUser?.role === 'class_teacher';
  const teacherId = currentUser?.staffId || (isClassTeacher ? 'STF-002' : 'STF-003');
  const today = getTodayISO();

  const class10A = data.students.filter((s) => s.className === 'Class 10' && s.section === 'A');
  const [attDraft, setAttDraft] = useState(() => {
    const existing = data.studentAttendance[today] || {};
    const map = {};
    class10A.forEach((s) => {
      map[s.id] = existing[s.id] || 'Present';
    });
    return map;
  });

  const [hwTitle, setHwTitle] = useState('');
  const [hwDesc, setHwDesc] = useState('');
  const [leaveReason, setLeaveReason] = useState('');

  const [marksDraft, setMarksDraft] = useState(() => {
    const map = {};
    class10A.forEach((s) => {
      const m = data.examMarks[`EXM-02::${s.id}::Mathematics`] || { theory: 60, practical: 27 };
      map[s.id] = { theory: String(m.theory), practical: String(m.practical) };
    });
    return map;
  });

  const myPeriods = data.teacherTimetable[teacherId] || [];
  const myProxies = data.substitutions.filter((s) => s.substituteTeacherId === teacherId);
  const mySyllabus = data.syllabusProgress.filter((s) => s.teacherId === teacherId);
  const classLeaves = data.leaveRequests.filter(
    (l) => l.applicantType === 'Student' && l.classOrDept === 'Class 10-A'
  );

  const handlePublishHW = () => {
    if (!hwTitle.trim()) return;
    addHomework({
      className: 'Class 10',
      section: 'A',
      subject: isClassTeacher ? 'Science' : 'Mathematics',
      title: hwTitle.trim(),
      description: hwDesc.trim() || 'Complete in fair copy.',
      dueDate: getDaysAgoISO(-2),
    });
    setHwTitle('');
    setHwDesc('');
  };

  const handleSaveMarks = () => {
    const payload = {};
    Object.entries(marksDraft).forEach(([id, v]) => {
      payload[id] = { theory: Number(v.theory || 0), practical: Number(v.practical || 0) };
    });
    saveStudentMarks('EXM-02', 'Mathematics', payload);
  };

  const handleApplyLeave = () => {
    if (!leaveReason.trim()) return;
    submitLeaveRequest({
      applicantType: 'Staff',
      applicantId: teacherId,
      applicantName: currentUser?.name,
      classOrDept: currentUser?.designation,
      leaveType: 'CL (Casual Leave)',
      fromDate: today,
      toDate: today,
      reason: leaveReason.trim(),
    });
    setLeaveReason('');
  };

  return (
    <View style={styles.root}>
      <MobileHeader
        title={isClassTeacher ? 'Class Teacher (10-A)' : 'Subject Teacher App'}
        subtitle={currentUser?.designation}
      />

      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {tab === 'schedule' && (
          <>
            {myProxies.length > 0 && (
              <View style={styles.proxyBox}>
                <Text style={styles.proxyTitle}>Proxy Alert Assigned Today</Text>
                {myProxies.map((px) => (
                  <Text key={px.id} style={styles.proxyText}>
                    Period {px.period} • {px.classSection} ({px.subject}) — {px.note}
                  </Text>
                ))}
              </View>
            )}

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Today&apos;s Teaching Periods</Text>
              {myPeriods.map((p, idx) => (
                <View key={idx} style={styles.rowBorder}>
                  <Text style={styles.rowTitle}>Period {p.period} • {p.classSection}</Text>
                  <Text style={styles.rowSub}>Subject: {p.subject}</Text>
                </View>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>My Syllabus Progress</Text>
              {mySyllabus.map((sy) => (
                <View key={sy.id} style={styles.rowBorder}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.rowTitle}>{sy.className} • {sy.subject}</Text>
                    <Text style={{ color: COLORS.emerald, fontWeight: '800', fontSize: 12 }}>
                      {sy.completedChapters}/{sy.totalChapters} Ch
                    </Text>
                  </View>
                  <Text style={styles.rowSub}>{sy.currentTopic}</Text>
                  <TouchableOpacity
                    style={[styles.smallBtn, { alignSelf: 'flex-start', marginTop: 4 }]}
                    onPress={() => incrementSyllabus(sy.id)}
                  >
                    <Text style={styles.btnText}>+1 Chapter Done</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        )}

        {tab === 'attendance' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Class 10-A Daily Attendance</Text>
              {class10A.map((stu) => {
                const st = attDraft[stu.id] || 'Present';
                return (
                  <View key={stu.id} style={[styles.rowBorder, styles.rowBetween]}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.rowTitle}>{stu.rollNo}. {stu.name}</Text>
                      <Text style={styles.rowSub}>{stu.srNo}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 6 }}>
                      {['Present', 'Absent', 'Late'].map((opt) => (
                        <TouchableOpacity
                          key={opt}
                          style={[
                            styles.attPill,
                            st === opt && {
                              backgroundColor:
                                opt === 'Present' ? COLORS.emerald : opt === 'Absent' ? COLORS.rose : COLORS.amber,
                              borderColor: 'transparent',
                            },
                          ]}
                          onPress={() => setAttDraft({ ...attDraft, [stu.id]: opt })}
                        >
                          <Text style={[styles.attText, st === opt && { color: '#fff' }]}>{opt[0]}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                );
              })}
              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: COLORS.emerald }]}
                onPress={() => saveStudentAttendance(today, attDraft)}
              >
                <Text style={styles.btnText}>Save Attendance & Trigger Absent SMS</Text>
              </TouchableOpacity>
            </View>

            {isClassTeacher && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Student Leave Approvals (10-A)</Text>
                {classLeaves.map((lv) => (
                  <View key={lv.id} style={styles.rowBorder}>
                    <Text style={styles.rowTitle}>{lv.applicantName} • {lv.leaveType}</Text>
                    <Text style={styles.rowSub}>{lv.reason}</Text>
                    {lv.status === 'Pending' ? (
                      <TouchableOpacity
                        style={[styles.smallBtn, { backgroundColor: COLORS.emerald, alignSelf: 'flex-start', marginTop: 4 }]}
                        onPress={() => updateLeaveStatus(lv.id, 'Approved')}
                      >
                        <Text style={styles.btnText}>Approve Leave</Text>
                      </TouchableOpacity>
                    ) : (
                      <Text style={{ fontSize: 11, fontWeight: '800', color: COLORS.emerald }}>Status: {lv.status}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}
          </>
        )}

        {tab === 'academics' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Assign Homework (Class 10-A)</Text>
              <TextInput
                style={styles.input}
                value={hwTitle}
                onChangeText={setHwTitle}
                placeholder="Homework Title..."
              />
              <TextInput
                style={styles.input}
                value={hwDesc}
                onChangeText={setHwDesc}
                placeholder="Instructions / Exercise..."
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={handlePublishHW}>
                <Text style={styles.btnText}>Publish Homework</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Half-Yearly Marks Entry (Math 10-A)</Text>
              {class10A.map((stu) => (
                <View key={stu.id} style={[styles.rowBorder, styles.rowBetween]}>
                  <Text style={[styles.rowTitle, { flex: 1 }]}>{stu.name}</Text>
                  <TextInput
                    style={styles.markInput}
                    keyboardType="numeric"
                    value={marksDraft[stu.id]?.theory}
                    onChangeText={(v) =>
                      setMarksDraft({ ...marksDraft, [stu.id]: { ...marksDraft[stu.id], theory: v } })
                    }
                    placeholder="Th"
                  />
                  <TextInput
                    style={styles.markInput}
                    keyboardType="numeric"
                    value={marksDraft[stu.id]?.practical}
                    onChangeText={(v) =>
                      setMarksDraft({ ...marksDraft, [stu.id]: { ...marksDraft[stu.id], practical: v } })
                    }
                    placeholder="Pr"
                  />
                </View>
              ))}
              <TouchableOpacity style={styles.darkBtn} onPress={handleSaveMarks}>
                <Text style={styles.btnText}>Save Marks Batch</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {tab === 'leave' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Apply for Staff Leave</Text>
            <TextInput
              style={styles.input}
              value={leaveReason}
              onChangeText={setLeaveReason}
              placeholder="Reason for CL / SL / EL..."
            />
            <TouchableOpacity style={styles.primaryBtn} onPress={handleApplyLeave}>
              <Text style={styles.btnText}>Submit Leave Application</Text>
            </TouchableOpacity>
            {data.leaveRequests
              .filter((l) => l.applicantId === teacherId)
              .map((lv) => (
                <View key={lv.id} style={styles.rowBorder}>
                  <Text style={styles.rowTitle}>{lv.leaveType} • {lv.status}</Text>
                  <Text style={styles.rowSub}>{lv.reason}</Text>
                </View>
              ))}
          </View>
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
  proxyBox: { backgroundColor: COLORS.amberLight, borderWidth: 1, borderColor: '#fcd34d', borderRadius: 14, padding: 14 },
  proxyTitle: { fontSize: 13, fontWeight: '800', color: '#92400e' },
  proxyText: { fontSize: 12, color: '#78350f', marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  rowBorder: { paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f1f5f9', gap: 3 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowTitle: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted },
  attPill: { width: 30, height: 30, borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' },
  attText: { fontSize: 11, fontWeight: '800', color: COLORS.text },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 12 },
  markInput: { width: 48, backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, paddingVertical: 6, textAlign: 'center', fontSize: 12, fontWeight: '700' },
  primaryBtn: { backgroundColor: COLORS.primary, borderRadius: 10, paddingVertical: 11, alignItems: 'center', marginTop: 4 },
  darkBtn: { backgroundColor: COLORS.dark, borderRadius: 10, paddingVertical: 11, alignItems: 'center', marginTop: 4 },
  smallBtn: { backgroundColor: COLORS.dark, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '800' },
});

