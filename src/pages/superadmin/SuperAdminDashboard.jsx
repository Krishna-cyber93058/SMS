import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  IndianRupee,
  Users,
  UserCheck,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useSchool } from '../../context/SchoolContext';
import { formatINR } from '../../utils/formatters';

export default function SuperAdminDashboard() {
  const { data } = useSchool();

  const totalStudents = data.branches.reduce((sum, b) => sum + Number(b.enrolledStudents || 0), 0);
  const totalStaff = data.branches.reduce((sum, b) => sum + Number(b.totalStaff || 0), 0);
  const totalCollected = data.branches.reduce(
    (sum, b) => sum + Number(b.monthlyFeeCollected || 0),
    0
  );
  const totalDues = data.branches.reduce((sum, b) => sum + Number(b.pendingDues || 0), 0);

  const chartData = data.branches.map((b) => ({
    name: b.city + ' (' + b.board + ')',
    short: b.shortName.split(',')[0],
    collectedLakhs: Number((b.monthlyFeeCollected / 100000).toFixed(2)),
    duesLakhs: Number((b.pendingDues / 100000).toFixed(2)),
    enrolled: b.enrolledStudents,
    capacity: b.capacity,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Trust & Multi-Branch Overview
          </h1>
          <p className="text-sm text-slate-500">
            {data.globalSettings.trustName} • Session {data.activeSession}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/superadmin/branches"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Building2 className="h-4 w-4" /> Manage Branches
          </Link>
          <Link
            to="/superadmin/settings"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ShieldCheck className="h-4 w-4" /> Permissions & Logs
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Enrolled Students
            </span>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {totalStudents.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-600">
            <TrendingUp className="h-3.5 w-3.5" /> Across {data.branches.length} UP School Branches
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Teaching & Admin Staff
            </span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <UserCheck className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">{totalStaff}</p>
          <p className="mt-1 text-xs text-slate-500">UDISE+ Verified Faculty Roster</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Monthly Fee Collected
            </span>
            <div className="rounded-xl bg-orange-50 p-2 text-orange-600">
              <IndianRupee className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {formatINR(totalCollected)}
          </p>
          <p className="mt-1 text-xs text-amber-700">
            Pending Dues: <strong>{formatINR(totalDues)}</strong>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Institutions
            </span>
            <div className="rounded-xl bg-purple-50 p-2 text-purple-600">
              <Building2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {data.branches.filter((b) => b.status === 'Active').length} / {data.branches.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">UP Board & CBSE Affiliated</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Branch Fee Collection vs Pending Dues (₹ Lakhs)
              </h3>
              <p className="text-xs text-slate-500">Monthly trust-wide revenue comparison</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="short" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => `₹${val} Lakhs`} />
                <Legend />
                <Bar dataKey="collectedLakhs" name="Collected (₹ L)" fill="#ea580c" radius={[6, 6, 0, 0]} />
                <Bar dataKey="duesLakhs" name="Pending Dues (₹ L)" fill="#94a3b8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Student Enrollment vs Campus Capacity
              </h3>
              <p className="text-xs text-slate-500">Seat utilization across UP districts</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="short" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="enrolled" name="Enrolled Students" fill="#0f172a" radius={[6, 6, 0, 0]} />
                <Bar dataKey="capacity" name="Sanctioned Capacity" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Branch Directory Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-bold text-slate-900">Branch Performance Matrix</h3>
          <Link
            to="/superadmin/branches"
            className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            Add / Edit Branch <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">School Branch</th>
                <th className="px-4 py-3">UDISE Code</th>
                <th className="px-4 py-3">Board</th>
                <th className="px-4 py-3">Principal</th>
                <th className="px-4 py-3 text-right">Students</th>
                <th className="px-4 py-3 text-right">Fee Collected</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.branches.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-slate-900">{b.name}</p>
                    <p className="text-xs text-slate-500">{b.district}, Uttar Pradesh</p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-slate-700">{b.udiseCode}</td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {b.board}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-700">{b.principal}</td>
                  <td className="px-4 py-3.5 text-right font-semibold">
                    {b.enrolledStudents} / {b.capacity}
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold text-emerald-700">
                    {formatINR(b.monthlyFeeCollected)}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        b.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
