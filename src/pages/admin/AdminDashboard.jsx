import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  IndianRupee,
  Users,
  UserCheck,
  Megaphone,
  FileSpreadsheet,
  UserPlus,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR, getTodayISO } from '../../utils/formatters';

const MONTHLY_FEE_SERIES = [
  { month: 'Apr', collected: 485000 },
  { month: 'May', collected: 310000 },
  { month: 'Jun', collected: 245000 },
  { month: 'Jul', collected: 412000 },
  { month: 'Aug', collected: 365000 },
  { month: 'Sep', collected: 390000 },
  { month: 'Oct', collected: 448000 },
  { month: 'Nov', collected: 382000 },
  { month: 'Dec', collected: 340000 },
];

export default function AdminDashboard() {
  const { data, getStudentFeeSummary } = useSchool();
  const today = getTodayISO();

  const activeStudents = data.students.filter((s) => s.status === 'Active');
  const todayStuAtt = data.studentAttendance[today] || {};
  const stuPresentCount = activeStudents.filter(
    (s) => todayStuAtt[s.id] === 'Present' || todayStuAtt[s.id] === 'Late'
  ).length;
  const stuAttPct =
    activeStudents.length > 0 ? Math.round((stuPresentCount / activeStudents.length) * 100) : 0;

  const todayStaffAtt = data.staffAttendance[today] || {};
  const staffPresentCount = data.staff.filter(
    (st) => todayStaffAtt[st.id] === 'Present'
  ).length;
  const staffAttPct =
    data.staff.length > 0 ? Math.round((staffPresentCount / data.staff.length) * 100) : 0;

  const totalFeeCollected = data.feeTransactions
    .filter((t) => t.session === data.activeSession)
    .reduce((sum, t) => sum + Number(t.netPaid || 0), 0);

  const totalPendingDues = activeStudents.reduce(
    (sum, s) => sum + getStudentFeeSummary(s).pendingDues,
    0
  );

  const rteCount = activeStudents.filter((s) => s.rteFlag).length;
  const pendingLeaves = data.leaveRequests.filter((l) => l.status === 'Pending');
  const absentTeachersToday = data.staff.filter(
    (st) => todayStaffAtt[st.id] === 'Absent' || todayStaffAtt[st.id] === 'On Leave'
  );

  // Class strength chart data
  const classBuckets = ['Class 3', 'Class 6', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
  const classChartData = classBuckets.map((cls) => ({
    name: cls.replace('Class ', 'Cl '),
    students: activeStudents.filter((s) => s.className === cls).length,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Principal Dashboard (Pradhanacharya)
          </h1>
          <p className="text-sm text-slate-500">
            {data.schoolProfile.schoolName}, {data.schoolProfile.city} • Session {data.activeSession} •{' '}
            {data.bellTimings.activeSeason} Timings
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/principal/students"
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
          >
            <UserPlus className="h-4 w-4" /> New Admission
          </Link>
          <Link
            to="/principal/fees"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <IndianRupee className="h-4 w-4" /> Fee Counter
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Today&apos;s Student Attendance
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{stuAttPct}%</p>
          <p className="mt-1 text-xs text-slate-500">
            {stuPresentCount} of {activeStudents.length} active students • RTE 25%: {rteCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Today&apos;s Staff Attendance
            </span>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <UserCheck className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{staffAttPct}%</p>
          <p className="mt-1 text-xs text-slate-500">
            {staffPresentCount}/{data.staff.length} Present •{' '}
            <span className="font-semibold text-amber-700">
              {absentTeachersToday.length} on Leave/Absent
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Fee Collected ({data.activeSession})
            </span>
            <div className="rounded-xl bg-orange-50 p-2 text-orange-600">
              <IndianRupee className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {formatINR(totalFeeCollected)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {data.feeTransactions.length} verified receipts issued
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pending Fee Dues
            </span>
            <div className="rounded-xl bg-rose-50 p-2 text-rose-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-rose-700">
            {formatINR(totalPendingDues)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {pendingLeaves.length} pending leave approvals
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="text-base font-bold text-slate-900">Monthly Fee Collection Trend (₹)</h3>
          <p className="mb-4 text-xs text-slate-500">Academic Session {data.activeSession}</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_FEE_SERIES}>
                <defs>
                  <linearGradient id="feeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ea580c" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Area
                  type="monotone"
                  dataKey="collected"
                  stroke="#ea580c"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#feeGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h3 className="text-base font-bold text-slate-900">Class-Wise Active SIS Strength</h3>
          <p className="mb-4 text-xs text-slate-500">Sample seeded cohort across wings</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="students" name="Students" fill="#0f172a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Operational Widgets */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Pending Leaves & Proxy Alert */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <CalendarCheck className="h-4 w-4 text-orange-600" /> Leave & Proxy Action Queue
            </h3>
            <Link
              to="/principal/attendance"
              className="text-xs font-semibold text-orange-600 hover:underline"
            >
              Open Roster →
            </Link>
          </div>
          <div className="mt-3 space-y-2.5">
            {absentTeachersToday.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-amber-900">
                    Absent Teacher: {t.name} ({t.assignedClass || t.department})
                  </p>
                  <p className="text-amber-700">Check Substitution / Proxy Roster for free teachers</p>
                </div>
                <Link
                  to="/principal/attendance"
                  className="rounded-lg bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700"
                >
                  Assign Proxy
                </Link>
              </div>
            ))}

            {pendingLeaves.map((lv) => (
              <div
                key={lv.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">
                    {lv.applicantName}{' '}
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px]">
                      {lv.applicantType}
                    </span>
                  </p>
                  <p className="text-slate-500">
                    {lv.leaveType} • {formatDateIN(lv.fromDate)} — {lv.reason}
                  </p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming PTM / Circulars & Quick Links */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Megaphone className="h-4 w-4 text-blue-600" /> Upcoming Events & Circulars
            </h3>
            <Link
              to="/principal/transport-notices"
              className="text-xs font-semibold text-orange-600 hover:underline"
            >
              Manage Notices →
            </Link>
          </div>
          <div className="mt-3 space-y-2.5">
            {data.notices.slice(0, 3).map((n) => (
              <div key={n.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{n.title}</span>
                  <span className="text-[11px] text-slate-400">{formatDateIN(n.date)}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-slate-600">{n.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 pt-2">
            <Link
              to="/principal/timetable"
              className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Clock className="h-4 w-4 text-orange-600" /> Bell & Timetable Master
            </Link>
            <Link
              to="/principal/exams"
              className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-600" /> Exams & Marksheets
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
