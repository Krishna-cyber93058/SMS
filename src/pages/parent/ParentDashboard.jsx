import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Bus,
  CalendarCheck,
  GraduationCap,
  IndianRupee,
  Megaphone,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';
import ChildSelectorBar from './ChildSelectorBar';

export default function ParentDashboard() {
  const { data, selectedChildId, getStudentFeeSummary } = useSchool();
  const child = data.students.find((s) => s.id === selectedChildId) || data.students[0];
  const feeSummary = getStudentFeeSummary(child);

  // Compute attendance percentage across recorded dates
  const attEntries = Object.entries(data.studentAttendance);
  let totalMarked = 0;
  let presentCount = 0;
  attEntries.forEach(([, map]) => {
    if (map[child.id]) {
      totalMarked += 1;
      if (map[child.id] === 'Present' || map[child.id] === 'Late') presentCount += 1;
    }
  });
  const attPct = totalMarked > 0 ? Math.round((presentCount / totalMarked) * 100) : 100;

  const myHomework = data.homework.filter(
    (h) => h.className === child.className && h.section === child.section
  );
  const route = data.transportRoutes.find((r) => r.id === child.transportRouteId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Parent & Student Dashboard</h1>
        <p className="text-sm text-slate-500">
          Track attendance, pay school fees online, download marksheets & view homework
        </p>
      </div>

      <ChildSelectorBar />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Link
          to="/parent/attendance"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">Attendance</span>
            <CalendarCheck className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{attPct}%</p>
          <p className="mt-1 text-xs text-slate-500">
            {presentCount} of {totalMarked} school days present
          </p>
        </Link>

        <Link
          to="/parent/fees"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Pending Fee Dues
            </span>
            <IndianRupee className="h-5 w-5 text-orange-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-rose-700">
            {formatINR(feeSummary.pendingDues)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Paid: {formatINR(feeSummary.totalPaid)} • Click to Pay Online
          </p>
        </Link>

        <Link
          to="/parent/academics"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Pending Homework
            </span>
            <BookOpen className="h-5 w-5 text-blue-600" />
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{myHomework.length}</p>
          <p className="mt-1 text-xs text-slate-500">
            Assignments for {child.className}-{child.section}
          </p>
        </Link>

        <Link
          to="/parent/notices-transport"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-purple-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">School Bus</span>
            <Bus className="h-5 w-5 text-purple-600" />
          </div>
          <p className="mt-3 text-lg font-extrabold text-slate-900">
            {route ? route.routeNo : 'Self Drop'}
          </p>
          <p className="mt-1 truncate text-xs text-slate-500">
            {route ? `${child.transportStop} • ${route.vehicleNo}` : 'No bus route opted'}
          </p>
        </Link>
      </div>

      {/* Homework + Circulars */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <GraduationCap className="h-5 w-5 text-orange-600" /> Latest Homework (
              {child.className}-{child.section})
            </h3>
            <Link to="/parent/academics" className="text-xs font-semibold text-orange-600">
              View Report Cards →
            </Link>
          </div>
          <div className="mt-3 space-y-2.5">
            {myHomework.length === 0 ? (
              <p className="text-xs text-slate-500">No homework posted yet.</p>
            ) : (
              myHomework.map((hw) => (
                <div key={hw.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-orange-100 px-2 py-0.5 font-bold text-orange-800">
                      {hw.subject}
                    </span>
                    <span className="text-slate-400">Due: {formatDateIN(hw.dueDate)}</span>
                  </div>
                  <p className="mt-1.5 font-bold text-slate-900">{hw.title}</p>
                  <p className="mt-0.5 text-slate-600">{hw.description}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Megaphone className="h-5 w-5 text-blue-600" /> School Circulars & PTM Notices
            </h3>
            <Link to="/parent/notices-transport" className="text-xs font-semibold text-orange-600">
              All Notices →
            </Link>
          </div>
          <div className="mt-3 space-y-2.5">
            {data.notices.slice(0, 3).map((n) => (
              <div key={n.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <strong className="text-slate-900">{n.title}</strong>
                  <span className="text-[11px] text-slate-400">{formatDateIN(n.date)}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-slate-600">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
