import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR, getTodayISO } from '../../utils/formatters';

const MONTHLY_FINANCE = [
  { month: 'Apr', income: 1480000, expense: 890000 },
  { month: 'May', income: 1120000, expense: 840000 },
  { month: 'Jun', income: 940000, expense: 810000 },
  { month: 'Jul', income: 1620000, expense: 920000 },
  { month: 'Aug', income: 1390000, expense: 905000 },
  { month: 'Sep', income: 1450000, expense: 915000 },
  { month: 'Oct', income: 1710000, expense: 980000 },
  { month: 'Nov', income: 1510000, expense: 930000 },
  { month: 'Dec', income: 1420000, expense: 945000 },
];

const PIE_COLORS = ['#ea580c', '#0f172a', '#10b981', '#6366f1', '#f59e0b', '#ec4899'];

export default function ManagerDashboard() {
  const {
    data,
    getStudentFeeSummary,
    approveExpense,
    approvePayrollBatch,
    approveConcession,
    updateLeaveStatus,
  } = useSchool();

  const today = getTodayISO();
  const profile = data.schoolProfile;

  const totalBranchStudents = data.branches.reduce((s, b) => s + Number(b.enrolledStudents || 0), 0);
  const totalBranchStaff = data.branches.reduce((s, b) => s + Number(b.totalStaff || 0), 0);
  const totalBranchCollected = data.branches.reduce((s, b) => s + Number(b.monthlyFeeCollected || 0), 0);
  const totalBranchExpenses = data.branches.reduce((s, b) => s + Number(b.monthlyExpense || 0), 0);
  const totalBranchDues = data.branches.reduce((s, b) => s + Number(b.pendingDues || 0), 0);

  const activeStudents = data.students.filter((s) => s.status === 'Active');
  const todayStuAtt = data.studentAttendance[today] || {};
  const stuPresent = activeStudents.filter(
    (s) => todayStuAtt[s.id] === 'Present' || todayStuAtt[s.id] === 'Late'
  ).length;
  const stuAttPct = activeStudents.length ? Math.round((stuPresent / activeStudents.length) * 100) : 0;

  const todayStaffAtt = data.staffAttendance[today] || {};
  const staffPresent = data.staff.filter((st) => todayStaffAtt[st.id] === 'Present').length;
  const staffAttPct = data.staff.length ? Math.round((staffPresent / data.staff.length) * 100) : 0;

  const campusCollected = data.feeTransactions
    .filter((t) => t.session === data.activeSession)
    .reduce((sum, t) => sum + Number(t.netPaid || 0), 0);
  const campusDues = activeStudents.reduce((sum, s) => sum + getStudentFeeSummary(s).pendingDues, 0);

  const pendingExpenses = (data.expenses || []).filter((e) => e.status === 'Pending Manager Approval');
  const pendingPayrolls = (data.payrollBatches || []).filter((p) => p.status === 'Pending Manager Approval');
  const pendingConcessions = (data.concessionApprovals || []).filter((c) => c.status === 'Pending Manager Approval');
  const pendingStaffLeaves = (data.leaveRequests || []).filter(
    (l) => l.applicantType === 'Staff' && l.status === 'Pending'
  );
  const totalApprovalsCount =
    pendingExpenses.length + pendingPayrolls.length + pendingConcessions.length + pendingStaffLeaves.length;

  const branchChartData = data.branches.map((b) => ({
    name: b.shortName.split(',')[0],
    collectedL: Number((b.monthlyFeeCollected / 100000).toFixed(2)),
    expenseL: Number(((b.monthlyExpense || 900000) / 100000).toFixed(2)),
    duesL: Number((b.pendingDues / 100000).toFixed(2)),
  }));

  const categoryCounts = ['General', 'OBC', 'SC', 'ST', 'EWS'].map((cat) => ({
    name: cat,
    value: activeStudents.filter((s) => s.category === cat).length,
  })).filter((c) => c.value > 0);

  const readyAdmissions = (data.enquiries || []).filter((e) => e.status === 'Ready for Admission').length;

  return (
    <div className="space-y-6">
      {/* Executive Hero Banner */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" /> Top-Level Manager / Prabandhak Executive Console
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {profile.schoolName} — Management Command Center
            </h1>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {profile.trustName} • Session {data.activeSession} • {data.branches.length} Campuses • UDISE:{' '}
              {profile.udiseCode}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/manager/approvals"
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-orange-600"
            >
              <ClipboardCheck className="h-4 w-4" /> Approvals ({totalApprovalsCount})
            </Link>
            <Link
              to="/manager/settings"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              Configure School Profile
            </Link>
          </div>
        </div>

        {/* Executive Quick Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] text-slate-300">Group Net Surplus (Mo)</p>
            <p className="mt-1 text-lg font-extrabold text-emerald-300">
              {formatINR(totalBranchCollected - totalBranchExpenses)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] text-slate-300">Today Attendance (Stu / Staff)</p>
            <p className="mt-1 text-lg font-extrabold text-amber-300">
              {stuAttPct}% / {staffAttPct}%
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] text-slate-300">Pending Manager Sanctions</p>
            <p className="mt-1 text-lg font-extrabold text-orange-300">{totalApprovalsCount} Items</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] text-slate-300">Admission Pipeline</p>
            <p className="mt-1 text-lg font-extrabold text-sky-300">{readyAdmissions} Ready Leads</p>
          </div>
        </div>
      </div>

      {/* Top 4 Financial & Operational KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Trust Monthly Revenue
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <IndianRupee className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {formatINR(totalBranchCollected)}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-emerald-700">
            <TrendingUp className="h-3.5 w-3.5" /> Main Campus Session: {formatINR(campusCollected)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Monthly Operating Expense
            </span>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {formatINR(totalBranchExpenses)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Pending Vouchers: <strong className="text-amber-700">{pendingExpenses.length}</strong> • Payrolls:{' '}
            <strong>{pendingPayrolls.length}</strong>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Total Enrolled / Staff
            </span>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {totalBranchStudents.toLocaleString('en-IN')}{' '}
            <span className="text-sm font-semibold text-slate-500">/ {totalBranchStaff} Staff</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            RTE 25%: {activeStudents.filter((s) => s.rteFlag).length} • Scholarships:{' '}
            {(data.scholarshipRecords || []).length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-slate-500">
              Outstanding Fee Dues
            </span>
            <div className="rounded-xl bg-rose-50 p-2 text-rose-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-rose-700">
            {formatINR(totalBranchDues)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Main Campus Ledger Dues: {formatINR(campusDues)}
          </p>
        </div>
      </div>

      {/* Live Executive Approval Queue */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <FileCheck2 className="h-5 w-5 text-orange-600" /> Manager Approval Queue (Action Required)
            </h2>
            <p className="text-xs text-slate-500">
              Sanction staff salary payrolls, expense vouchers, fee concession overrides & senior leaves directly
            </p>
          </div>
          <Link
            to="/manager/approvals"
            className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline"
          >
            Open Full Approval Desk <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {pendingPayrolls.map((batch) => (
            <div
              key={batch.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-200 bg-purple-50/70 p-3.5 text-xs"
            >
              <div>
                <span className="rounded bg-purple-700 px-2 py-0.5 text-[10px] font-bold text-white">
                  PAYROLL BATCH
                </span>
                <p className="mt-1 font-bold text-slate-900">
                  {batch.month} Staff Salary ({batch.staffCount} Employees)
                </p>
                <p className="text-slate-600">
                  Net Payout: <strong className="text-purple-900">{formatINR(batch.netPayable)}</strong> • By{' '}
                  {batch.preparedBy}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => approvePayrollBatch(batch.id, 'Approved & Paid')}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Sanction
                </button>
                <button
                  onClick={() => approvePayrollBatch(batch.id, 'On Hold')}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 font-semibold text-red-700 hover:bg-red-50"
                >
                  <XCircle className="h-3.5 w-3.5" /> Hold
                </button>
              </div>
            </div>
          ))}

          {pendingExpenses.map((exp) => (
            <div
              key={exp.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs"
            >
              <div>
                <span className="rounded bg-amber-700 px-2 py-0.5 text-[10px] font-bold text-white">
                  EXPENSE VOUCHER • {exp.voucherNo}
                </span>
                <p className="mt-1 font-bold text-slate-900">
                  {exp.category}: {formatINR(exp.amount)}
                </p>
                <p className="text-slate-600">
                  {exp.description} ({exp.requestedBy})
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => approveExpense(exp.id, 'Approved')}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                </button>
                <button
                  onClick={() => approveExpense(exp.id, 'Rejected')}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 font-semibold text-red-700 hover:bg-red-50"
                >
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </button>
              </div>
            </div>
          ))}

          {pendingConcessions.map((con) => (
            <div
              key={con.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs"
            >
              <div>
                <span className="rounded bg-blue-700 px-2 py-0.5 text-[10px] font-bold text-white">
                  FEE CONCESSION OVERRIDE
                </span>
                <p className="mt-1 font-bold text-slate-900">
                  {con.studentName} ({con.classSection}) — {con.requestedConcession}
                </p>
                <p className="text-slate-600">
                  Annual Impact: <strong>{formatINR(con.annualImpact)}</strong> • {con.reason}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => approveConcession(con.id, 'Approved')}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                </button>
                <button
                  onClick={() => approveConcession(con.id, 'Rejected')}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 font-semibold text-red-700 hover:bg-red-50"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}

          {pendingStaffLeaves.map((lv) => (
            <div
              key={lv.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs"
            >
              <div>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-white">
                  STAFF LEAVE
                </span>
                <p className="mt-1 font-bold text-slate-900">
                  {lv.applicantName} ({lv.classOrDept})
                </p>
                <p className="text-slate-600">
                  {lv.leaveType} • {formatDateIN(lv.fromDate)} — {lv.reason}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => updateLeaveStatus(lv.id, 'Approved', 'Approved by Manager')}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                >
                  Approve
                </button>
                <button
                  onClick={() => updateLeaveStatus(lv.id, 'Rejected', 'Declined by Manager')}
                  className="rounded-lg border border-red-200 bg-white px-2.5 py-1.5 font-semibold text-red-700 hover:bg-red-50"
                >
                  Decline
                </button>
              </div>
            </div>
          ))}

          {totalApprovalsCount === 0 && (
            <div className="col-span-full rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-xs font-semibold text-emerald-800">
              All pending Payrolls, Expense Vouchers, Fee Concessions & Staff Leaves have been cleared!
            </div>
          )}
        </div>
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h3 className="text-base font-bold text-slate-900">
            Income vs Expense Trend ({data.activeSession})
          </h3>
          <p className="mb-4 text-xs text-slate-500">Monthly cashflow health across school operations</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_FINANCE}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Legend />
                <Area type="monotone" dataKey="income" name="Fee Income" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                <Area type="monotone" dataKey="expense" name="Expenses & Payroll" stroke="#ea580c" fill="#ea580c" fillOpacity={0.18} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <h3 className="text-base font-bold text-slate-900">
            Branch Revenue vs Expenses (₹ Lakhs)
          </h3>
          <p className="mb-4 text-xs text-slate-500">Campus-wise financial comparison</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(val) => `₹${val} Lakhs`} />
                <Legend />
                <Bar dataKey="collectedL" name="Revenue (₹L)" fill="#0f172a" radius={[5, 5, 0, 0]} />
                <Bar dataKey="expenseL" name="Expense (₹L)" fill="#ea580c" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-3">
          <h3 className="text-base font-bold text-slate-900">Social Category Mix</h3>
          <p className="mb-4 text-xs text-slate-500">UP Quota & Scholarship cohorts</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryCounts} dataKey="value" nameKey="name" cx="50%" cy="46%" outerRadius={78} label>
                  {categoryCounts.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Department Health & Branch Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Building2 className="h-5 w-5 text-orange-600" /> Campus & Branch Performance Matrix
            </h3>
            <Link to="/manager/branches" className="text-xs font-semibold text-orange-600 hover:underline">
              Manage Branches →
            </Link>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-2.5">Campus</th>
                  <th className="px-3 py-2.5">Board / UDISE</th>
                  <th className="px-3 py-2.5 text-right">Strength</th>
                  <th className="px-3 py-2.5 text-right">Collected</th>
                  <th className="px-3 py-2.5 text-right">Pending Dues</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.branches.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-3 py-3">
                      <p className="font-bold text-slate-900">{b.name}</p>
                      <p className="text-[11px] text-slate-500">Principal: {b.principal}</p>
                    </td>
                    <td className="px-3 py-3">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold">{b.board}</span>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-400">{b.udiseCode}</p>
                    </td>
                    <td className="px-3 py-3 text-right font-semibold">
                      {b.enrolledStudents} / {b.capacity}
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-emerald-700">
                      {formatINR(b.monthlyFeeCollected)}
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-rose-700">
                      {formatINR(b.pendingDues)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Departmental Audit Feed */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <UserCheck className="h-5 w-5 text-emerald-600" /> Live Activity Trail
            </h3>
            <Link to="/manager/settings" className="text-xs font-semibold text-orange-600 hover:underline">
              All Logs →
            </Link>
          </div>
          <div className="mt-3 space-y-2.5">
            {(data.auditLogs || []).slice(0, 6).map((log) => (
              <div key={log.id} className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                    {log.module}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{log.timestamp}</span>
                </div>
                <p className="mt-1 font-medium text-slate-800">{log.action}</p>
                <p className="text-[10px] text-slate-500">By: {log.actor}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
