import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Repeat,
  Save,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AttendanceLeaveRoster() {
  const {
    data,
    saveStudentAttendance,
    saveStaffAttendance,
    updateLeaveStatus,
    assignSubstitution,
    removeSubstitution,
  } = useSchool();

  const [tab, setTab] = useState('students');
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [selectedClass, setSelectedClass] = useState('Class 10');
  const [selectedSection, setSelectedSection] = useState('A');

  const classStudents = data.students.filter(
    (s) => s.status === 'Active' && s.className === selectedClass && s.section === selectedSection
  );

  const [stuDraft, setStuDraft] = useState({});
  useEffect(() => {
    const existing = data.studentAttendance[selectedDate] || {};
    const map = {};
    classStudents.forEach((s) => {
      map[s.id] = existing[s.id] || 'Present';
    });
    setStuDraft(map);
  }, [selectedDate, selectedClass, selectedSection, data.studentAttendance]);

  const [staffDraft, setStaffDraft] = useState({});
  useEffect(() => {
    const existing = data.staffAttendance[selectedDate] || {};
    const map = {};
    data.staff.forEach((st) => {
      map[st.id] = existing[st.id] || 'Present';
    });
    setStaffDraft(map);
  }, [selectedDate, data.staffAttendance, data.staff]);

  // Substitution Roster helpers
  const dayName = DAYS[new Date(selectedDate).getDay()] || 'Mon';
  const effectiveDay = dayName === 'Sun' ? 'Mon' : dayName;
  const absentStaff = data.staff.filter(
    (st) => staffDraft[st.id] === 'Absent' || staffDraft[st.id] === 'On Leave'
  );

  // Find all periods taught by absent staff on effectiveDay
  const affectedPeriods = [];
  absentStaff.forEach((teacher) => {
    Object.entries(data.timetable).forEach(([classSec, weekObj]) => {
      const slots = weekObj[effectiveDay] || [];
      slots.forEach((slot) => {
        if (slot.teacherId === teacher.id && slot.subject) {
          affectedPeriods.push({
            absentTeacher: teacher,
            classSection: classSec,
            period: slot.period,
            subject: slot.subject,
          });
        }
      });
    });
  });

  // Check if a teacher is busy in a given period on effectiveDay
  const isTeacherBusy = (teacherId, periodNum) => {
    if (staffDraft[teacherId] === 'Absent' || staffDraft[teacherId] === 'On Leave') return true;
    for (const weekObj of Object.values(data.timetable)) {
      const slot = (weekObj[effectiveDay] || []).find((p) => p.period === periodNum);
      if (slot && slot.teacherId === teacherId) return true;
    }
    return false;
  };

  const [proxyPick, setProxyPick] = useState({});

  const tabs = [
    { id: 'students', label: 'Student Attendance Override', icon: Users },
    { id: 'staff', label: 'Staff Attendance Roster', icon: UserCheck },
    { id: 'leaves', label: 'Leave Requests Approval', icon: CalendarCheck },
    { id: 'proxy', label: 'Teacher Substitution / Proxy Roster', icon: Repeat },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Attendance, Leave & Proxy Substitution Roster
          </h1>
          <p className="text-sm text-slate-500">
            Override student attendance, track staff presence, approve leaves & assign proxy periods
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs">
          <span className="font-semibold text-slate-500">Date:</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="font-bold text-slate-800 focus:outline-none"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Student Attendance Override */}
      {tab === 'students' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
              >
                {data.classes.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const all = {};
                  classStudents.forEach((s) => (all[s.id] = 'Present'));
                  setStuDraft(all);
                }}
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                Mark All Present
              </button>
              <button
                onClick={() => saveStudentAttendance(selectedDate, stuDraft, true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
              >
                <Save className="h-4 w-4" /> Save Attendance
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {classStudents.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">
                No students in {selectedClass} - Section {selectedSection}. Try Class 10-A, Class 6-B, or Class 12-A.
              </p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Roll & SR No</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3 text-right">Attendance Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {classStudents.map((stu) => (
                    <tr key={stu.id}>
                      <td className="px-5 py-3 text-xs">
                        <span className="font-bold text-slate-900">Roll {stu.rollNo}</span>
                        <p className="text-slate-400">{stu.srNo}</p>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{stu.name}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1.5">
                          {['Present', 'Absent', 'Late', 'Half-Day'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setStuDraft({ ...stuDraft, [stu.id]: st })}
                              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                stuDraft[stu.id] === st
                                  ? st === 'Present'
                                    ? 'bg-emerald-600 text-white'
                                    : st === 'Absent'
                                    ? 'bg-red-600 text-white'
                                    : 'bg-amber-500 text-white'
                                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Staff Attendance */}
      {tab === 'staff' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-600">
              Mark staff attendance for <strong>{formatDateIN(selectedDate)}</strong>. Staff marked{' '}
              <em>Absent</em> or <em>On Leave</em> automatically appear in the Substitution Roster.
            </p>
            <button
              onClick={() => saveStaffAttendance(selectedDate, staffDraft)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Save className="h-4 w-4" /> Save Staff Roster
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Emp Code & Name</th>
                  <th className="px-4 py-3">Designation</th>
                  <th className="px-4 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.staff.map((st) => (
                  <tr key={st.id}>
                    <td className="px-5 py-3">
                      <p className="font-bold text-slate-900">{st.name}</p>
                      <p className="text-xs text-slate-500">{st.empCode}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {st.designation} {st.assignedClass && `• ${st.assignedClass}`}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        {['Present', 'Absent', 'Half-Day', 'On Leave'].map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setStaffDraft({ ...staffDraft, [st.id]: status })}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                              staffDraft[st.id] === status
                                ? status === 'Present'
                                  ? 'bg-emerald-600 text-white'
                                  : status === 'Absent' || status === 'On Leave'
                                  ? 'bg-red-600 text-white'
                                  : 'bg-amber-500 text-white'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Leave Requests Approval */}
      {tab === 'leaves' && (
        <div className="space-y-3">
          {data.leaveRequests.map((lv) => (
            <div
              key={lv.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{lv.applicantName}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                    {lv.applicantType} • {lv.classOrDept}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      lv.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : lv.status === 'Rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {lv.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  <strong>{lv.leaveType}</strong> • {formatDateIN(lv.fromDate)} to{' '}
                  {formatDateIN(lv.toDate)}
                </p>
                <p className="mt-1 text-xs text-slate-500">Reason: {lv.reason}</p>
              </div>

              {lv.status === 'Pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => updateLeaveStatus(lv.id, 'Approved', 'Approved by Principal')}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <Check className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => updateLeaveStatus(lv.id, 'Rejected', 'Declined by Principal')}
                    className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <X className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Teacher Substitution / Proxy Roster */}
      {tab === 'proxy' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 text-xs text-orange-900">
            Showing scheduled periods for absent/on-leave teachers on{' '}
            <strong>
              {formatDateIN(selectedDate)} ({effectiveDay})
            </strong>
            . Only teachers who are <strong>Present and Free</strong> during that period are
            highlighted for proxy assignment.
          </div>

          {affectedPeriods.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              All scheduled teachers are Present on {formatDateIN(selectedDate)}! Mark a teacher as
              Absent/On Leave in the Staff Attendance tab to assign proxies.
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Absent Teacher</th>
                    <th className="px-4 py-3">Class & Period</th>
                    <th className="px-4 py-3">Subject</th>
                    <th className="px-4 py-3">Assign Free Proxy Teacher</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {affectedPeriods.map((item) => {
                    const key = `${item.classSection}-${item.period}`;
                    const existingSub = data.substitutions.find(
                      (s) =>
                        s.date === selectedDate &&
                        s.classSection === item.classSection &&
                        s.period === item.period
                    );
                    const freeTeachers = data.staff.filter(
                      (st) => !isTeacherBusy(st.id, item.period)
                    );
                    const subTeacher = existingSub
                      ? data.staff.find((s) => s.id === existingSub.substituteTeacherId)
                      : null;

                    return (
                      <tr key={key}>
                        <td className="px-5 py-3">
                          <p className="font-bold text-red-700">{item.absentTeacher.name}</p>
                          <p className="text-[11px] text-slate-500">
                            {item.absentTeacher.designation}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-slate-800">
                          {item.classSection} • Period {item.period}
                        </td>
                        <td className="px-4 py-3 text-xs font-medium text-slate-700">
                          {item.subject}
                        </td>
                        <td className="px-4 py-3">
                          {existingSub ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Proxy: {subTeacher?.name || existingSub.substituteTeacherId}
                            </span>
                          ) : (
                            <select
                              value={proxyPick[key] || ''}
                              onChange={(e) =>
                                setProxyPick({ ...proxyPick, [key]: e.target.value })
                              }
                              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                            >
                              <option value="">-- Select Free Teacher ({freeTeachers.length}) --</option>
                              {freeTeachers.map((ft) => (
                                <option key={ft.id} value={ft.id}>
                                  {ft.name} ({ft.subjects.join(', ')})
                                </option>
                              ))}
                            </select>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {existingSub ? (
                            <button
                              onClick={() => removeSubstitution(existingSub.id)}
                              className="rounded-lg border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                            >
                              Remove
                            </button>
                          ) : (
                            <button
                              disabled={!proxyPick[key]}
                              onClick={() =>
                                assignSubstitution({
                                  date: selectedDate,
                                  absentTeacherId: item.absentTeacher.id,
                                  classSection: item.classSection,
                                  period: item.period,
                                  subject: item.subject,
                                  substituteTeacherId: proxyPick[key],
                                  note: `Cover ${item.subject} class.`,
                                })
                              }
                              className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
                            >
                              Assign Proxy
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
