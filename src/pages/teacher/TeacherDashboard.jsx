import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Repeat,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function TeacherDashboard() {
  const { data, currentUser, updateLeaveStatus, updateSyllabusProgress } = useSchool();
  const isClassTeacher = currentUser?.role === 'class_teacher';
  const basePath = isClassTeacher ? '/class-teacher' : '/subject-teacher';

  const teacherId = currentUser?.staffId || (isClassTeacher ? 'STF-002' : 'STF-003');
  const teacher = data.staff.find((s) => s.id === teacherId) || data.staff[1];
  const today = getTodayISO();
  const dayRaw = DAYS[new Date(today).getDay()] || 'Mon';
  const todayDay = dayRaw === 'Sun' ? 'Mon' : dayRaw;

  const activeBellKey = data.bellTimings.activeSeason === 'Summer' ? 'summer' : 'winter';
  const bellCfg = data.bellTimings[activeBellKey];
  const periodTimes = [...bellCfg.periods, ...bellCfg.afterLunchPeriods];

  const todaysPeriods = [];
  Object.entries(data.timetable).forEach(([classSec, weekObj]) => {
    (weekObj[todayDay] || []).forEach((slot) => {
      if (slot.teacherId === teacherId && slot.subject) {
        const timeInfo = periodTimes.find((p) => p.period === slot.period);
        todaysPeriods.push({
          period: slot.period,
          time: timeInfo?.time || '',
          classSection: classSec,
          subject: slot.subject,
        });
      }
    });
  });
  todaysPeriods.sort((a, b) => a.period - b.period);

  const myProxies = data.substitutions.filter(
    (s) => s.substituteTeacherId === teacherId && s.date === today
  );

  const assignedClass = currentUser?.assignedClass || teacher.assignedClass || 'Class 10-A';
  const [clsName, secName] = assignedClass.split('-');
  const myClassStudents = data.students.filter(
    (s) => s.status === 'Active' && s.className === clsName && s.section === secName
  );
  const classPendingLeaves = data.leaveRequests.filter(
    (lv) => lv.applicantType === 'Student' && lv.classOrDept === `${clsName}-${secName}` && lv.status === 'Pending'
  );

  const mySyllabus = (data.syllabusProgress || []).filter((s) => s.teacherId === teacherId);
  const myLeaves = data.leaveRequests.filter((lv) => lv.applicantId === teacherId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-[11px] font-bold text-emerald-800">
            {isClassTeacher ? `Class Teacher Portal • ${assignedClass}` : 'Subject Teacher Portal'}
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
            Namaste, {teacher.name}
          </h1>
          <p className="text-sm text-slate-500">
            {teacher.designation} • Subjects: {teacher.subjects?.join(', ') || 'General'} • {bellCfg.label}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isClassTeacher ? (
            <Link
              to={`${basePath}/attendance`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <UserCheck className="h-4 w-4" /> Mark {assignedClass} Attendance
            </Link>
          ) : (
            <Link
              to={`${basePath}/marks`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <ClipboardList className="h-4 w-4" /> Enter Subject Marks
            </Link>
          )}
          <Link
            to={`${basePath}/homework`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <BookOpen className="h-4 w-4" /> Assign Homework
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Today&apos;s Periods ({todayDay})
            </span>
            <CalendarClock className="h-5 w-5 text-orange-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{todaysPeriods.length}</p>
          <p className="mt-1 text-xs text-slate-500">Regular scheduled classes</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Proxy / Substitution Alerts
            </span>
            <Repeat className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-amber-700">{myProxies.length}</p>
          <p className="mt-1 text-xs text-slate-500">Assigned for {formatDateIN(today)}</p>
        </div>

        {isClassTeacher ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                {assignedClass} Strength
              </span>
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <p className="mt-3 text-2xl font-extrabold text-slate-900">{myClassStudents.length}</p>
            <p className="mt-1 text-xs text-amber-700">
              Pending Student Leaves: {classPendingLeaves.length}
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Syllabus Courses
              </span>
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <p className="mt-3 text-2xl font-extrabold text-slate-900">{mySyllabus.length}</p>
            <p className="mt-1 text-xs text-slate-500">Active subject batches</p>
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              My Leave Requests
            </span>
            <ClipboardList className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{myLeaves.length}</p>
          <p className="mt-1 text-xs text-slate-500">
            Pending: {myLeaves.filter((l) => l.status === 'Pending').length}
          </p>
        </div>
      </div>

      {/* Proxy Alert Banner */}
      {myProxies.length > 0 && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-900">
            <Repeat className="h-4 w-4" /> Today&apos;s Proxy / Substitution Assignments
          </h3>
          <div className="mt-2 space-y-2">
            {myProxies.map((px) => {
              const absT = data.staff.find((s) => s.id === px.absentTeacherId);
              return (
                <div
                  key={px.id}
                  className="flex flex-wrap items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs shadow-sm"
                >
                  <div>
                    <strong className="text-slate-900">
                      Period {px.period} • {px.classSection} ({px.subject})
                    </strong>
                    <p className="text-slate-500">
                      Covering for {absT?.name || px.absentTeacherId} — {px.note}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800">
                    Assigned Proxy
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Role-Specific Section: Class Teacher Leave Queue OR Subject Teacher Syllabus */}
      {isClassTeacher && classPendingLeaves.length > 0 && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
          <h3 className="text-sm font-extrabold text-blue-900">
            Pending Parent Leave Requests for {assignedClass}
          </h3>
          <div className="mt-2 space-y-2">
            {classPendingLeaves.map((lv) => (
              <div key={lv.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 text-xs shadow-sm">
                <div>
                  <strong className="text-slate-900">
                    {lv.applicantName} ({lv.leaveType})
                  </strong>
                  <p className="text-slate-500">
                    {formatDateIN(lv.fromDate)} — {lv.reason}
                  </p>
                </div>
                <button
                  onClick={() => updateLeaveStatus(lv.id, 'Approved', 'Approved by Class Teacher')}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve Leave
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isClassTeacher && mySyllabus.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-base font-bold text-slate-900">My Subject Syllabus Progress</h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {mySyllabus.map((sy) => {
              const pct = Math.round((sy.completedChapters / Math.max(1, sy.totalChapters)) * 100);
              return (
                <div key={sy.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900">{sy.className} • {sy.subject}</strong>
                    <span className="font-bold text-emerald-700">{pct}% ({sy.completedChapters}/{sy.totalChapters})</span>
                  </div>
                  <p className="mt-1 text-slate-500">Current Topic: {sy.currentTopic}</p>
                  <button
                    onClick={() =>
                      updateSyllabusProgress(
                        sy.id,
                        Math.min(sy.totalChapters, sy.completedChapters + 1),
                        sy.currentTopic
                      )
                    }
                    className="mt-2 rounded-lg bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white"
                  >
                    + Mark Next Chapter Completed
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Today's Lecture Schedule */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">
            Today&apos;s Teaching Schedule ({todayDay})
          </h3>
          <Link
            to={`${basePath}/leave-timetable`}
            className="text-xs font-semibold text-orange-600 hover:underline"
          >
            Full Weekly Timetable →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {todaysPeriods.map((p, idx) => (
            <div
              key={`${p.period}-${idx}`}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-900 px-2 py-0.5 font-bold text-white">
                  Period {p.period}
                </span>
                <span className="text-[11px] font-medium text-slate-500">{p.time}</span>
              </div>
              <p className="mt-2 text-sm font-extrabold text-slate-900">{p.classSection}</p>
              <p className="text-xs font-semibold text-orange-700">{p.subject}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
