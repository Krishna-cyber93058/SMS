import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Repeat,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';

export default function VicePrincipalDashboard() {
  const { data, resolveDisciplineLog } = useSchool();
  const today = getTodayISO();
  const todayStaffAtt = data.staffAttendance[today] || {};
  const absentStaff = data.staff.filter(
    (st) => todayStaffAtt[st.id] === 'Absent' || todayStaffAtt[st.id] === 'On Leave'
  );
  const pendingLeaves = data.leaveRequests.filter((l) => l.status === 'Pending');
  const openDiscipline = (data.disciplineLogs || []).filter((d) => d.status !== 'Resolved');

  const avgSyllabus = data.syllabusProgress?.length
    ? Math.round(
        data.syllabusProgress.reduce(
          (acc, s) => acc + (s.completedChapters / Math.max(1, s.totalChapters)) * 100,
          0
        ) / data.syllabusProgress.length
      )
    : 80;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Vice Principal — Academic & Discipline Operations
          </h1>
          <p className="text-sm text-slate-500">
            {data.schoolProfile.schoolName} • Proxy Substitution, Syllabus Monitoring & Campus Discipline
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/vice-principal/attendance"
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
          >
            <Repeat className="h-4 w-4" /> Proxy Roster
          </Link>
          <Link
            to="/vice-principal/academics"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <ShieldAlert className="h-4 w-4" /> Discipline & Syllabus
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">Faculty Absent Today</span>
            <Users className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-amber-700">{absentStaff.length}</p>
          <p className="mt-1 text-xs text-slate-500">
            {data.substitutions.filter((s) => s.date === today).length} proxy period(s) assigned
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">Avg. Syllabus Completion</span>
            <BookOpen className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-emerald-700">{avgSyllabus}%</p>
          <p className="mt-1 text-xs text-slate-500">Tracked across {(data.syllabusProgress || []).length} courses</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">Pending Leave Queue</span>
            <CalendarCheck className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{pendingLeaves.length}</p>
          <p className="mt-1 text-xs text-slate-500">Staff & student leave requests</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">Open Discipline Alerts</span>
            <AlertTriangle className="h-5 w-5 text-rose-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-rose-700">{openDiscipline.length}</p>
          <p className="mt-1 text-xs text-slate-500">Late arrivals & uniform advisories</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Syllabus Progress */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Syllabus Completion Monitor</h3>
            <Link to="/vice-principal/academics" className="text-xs font-semibold text-orange-600">
              Manage →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {(data.syllabusProgress || []).map((sy) => {
              const pct = Math.round((sy.completedChapters / Math.max(1, sy.totalChapters)) * 100);
              const t = data.staff.find((s) => s.id === sy.teacherId);
              return (
                <div key={sy.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900">
                      {sy.className} • {sy.subject}
                    </strong>
                    <span className="font-bold text-emerald-700">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-emerald-600" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    Topic: {sy.currentTopic} • Teacher: {t?.name || sy.teacherId}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Discipline & Timetable */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Recent Discipline & Late Logs</h3>
              <Link to="/vice-principal/academics" className="text-xs font-semibold text-orange-600">
                Log Entry →
              </Link>
            </div>
            <div className="mt-3 space-y-2.5">
              {(data.disciplineLogs || []).map((d) => (
                <div key={d.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">
                      {d.studentName} ({d.classSection}) •{' '}
                      <span className="text-orange-700">{d.type}</span>
                    </p>
                    <p className="text-slate-600">{d.note}</p>
                    <p className="text-[10px] text-slate-400">{formatDateIN(d.date)}</p>
                  </div>
                  {d.status === 'Resolved' ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                      Resolved
                    </span>
                  ) : (
                    <button
                      onClick={() => resolveDisciplineLog(d.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 font-semibold text-white hover:bg-slate-800"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Resolve
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <CalendarClock className="h-4 w-4 text-orange-600" /> Active Bell Schedule
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Season: <strong>{data.bellTimings.activeSeason}</strong> • Assembly:{' '}
              {data.bellTimings[data.bellTimings.activeSeason === 'Summer' ? 'summer' : 'winter'].assembly}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
