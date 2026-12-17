import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Plus, Receipt, Send, Users, Wallet } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';

export default function AccountantFinancePortal() {
  const {
    data,
    getStudentFeeSummary,
    submitExpense,
    submitPayrollBatch,
    showToast,
  } = useSchool();

  const [tab, setTab] = useState('payroll');
  const [payrollMonth, setPayrollMonth] = useState('January 2026');
  const [expForm, setExpForm] = useState({
    category: 'Stationery & Office',
    description: '',
    amount: '',
  });

  const activeStudents = data.students.filter((s) => s.status === 'Active');
  const totalCollected = data.feeTransactions
    .filter((t) => t.session === data.activeSession)
    .reduce((s, t) => s + Number(t.netPaid || 0), 0);
  const defaulters = activeStudents
    .map((stu) => ({ stu, summary: getStudentFeeSummary(stu) }))
    .filter((x) => x.summary.pendingDues > 0);
  const totalDues = defaulters.reduce((s, d) => s + d.summary.pendingDues, 0);
  const monthlySalaryTotal = data.staff.reduce((s, st) => s + Number(st.salary || 0), 0);

  const handleSubmitExpense = (e) => {
    e.preventDefault();
    if (!expForm.description.trim() || !expForm.amount) return;
    submitExpense({
      ...expForm,
      requestedBy: 'Smt. Ritu Saxena (Accountant)',
    });
    setExpForm({ category: 'Stationery & Office', description: '', amount: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Accountant Desk — Payroll, Expenses & Fee Dues
          </h1>
          <p className="text-sm text-slate-500">
            Manage Staff Salary Payroll, Expense Vouchers (for Manager sanction), Fee Defaulters & Cashbook
          </p>
        </div>
        <Link
          to="/accountant/fees"
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
        >
          <Receipt className="h-4 w-4" /> Open Fee Counter & Dual Receipts
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Session Fee Collected</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">{formatINR(totalCollected)}</p>
          <p className="text-xs text-slate-500">{data.feeTransactions.length} verified receipts</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Pending Dues</p>
          <p className="mt-2 text-2xl font-extrabold text-rose-700">{formatINR(totalDues)}</p>
          <p className="text-xs text-slate-500">{defaulters.length} students with balance</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Monthly Staff Payroll</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{formatINR(monthlySalaryTotal)}</p>
          <p className="text-xs text-slate-500">{data.staff.length} active employees</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Expense Vouchers</p>
          <p className="mt-2 text-2xl font-extrabold text-amber-700">{(data.expenses || []).length}</p>
          <p className="text-xs text-slate-500">
            Pending Manager Approval:{' '}
            {(data.expenses || []).filter((e) => e.status === 'Pending Manager Approval').length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'payroll', label: 'Staff Salary & Payroll', icon: Users },
          { id: 'expenses', label: 'Expense Vouchers & Cashbook', icon: Wallet },
          { id: 'defaulters', label: `Fee Defaulters (${defaulters.length})`, icon: IndianRupee },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
                tab === t.id ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'payroll' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-700">Prepare Payroll Month:</label>
              <input
                value={payrollMonth}
                onChange={(e) => setPayrollMonth(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold"
              />
            </div>
            <button
              onClick={() => submitPayrollBatch(payrollMonth)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Send className="h-4 w-4" /> Submit Payroll to Manager for Sanction
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {(data.payrollBatches || []).map((b) => (
              <div key={b.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-xs">
                <div className="flex items-center justify-between">
                  <strong className="text-sm text-slate-900">{b.month}</strong>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      b.status === 'Approved & Paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <p className="mt-1 text-slate-500">
                  {b.staffCount} Staff • Gross: {formatINR(b.grossSalary)} • Net: {formatINR(b.netPayable)}
                </p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Emp Code</th>
                    <th className="px-4 py-3">Staff Name</th>
                    <th className="px-4 py-3">Designation</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Monthly Salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.staff.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-mono font-semibold">{st.empCode}</td>
                      <td className="px-4 py-2.5 font-bold text-slate-900">{st.name}</td>
                      <td className="px-4 py-2.5 text-slate-600">{st.designation}</td>
                      <td className="px-4 py-2.5">{st.roleCategory}</td>
                      <td className="px-4 py-2.5 text-right font-bold text-emerald-700">
                        {formatINR(st.salary)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'expenses' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleSubmitExpense} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900">Record Expense Voucher</h3>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Expense Head</label>
              <select
                value={expForm.category}
                onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                <option>Stationery & Office</option>
                <option>Transport Fuel</option>
                <option>Lab & Practicals</option>
                <option>Examination Printing</option>
                <option>Electricity & Maintenance</option>
                <option>Library Books</option>
              </select>
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Amount (₹) *</label>
              <input
                type="number"
                required
                value={expForm.amount}
                onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Particulars / Bill Details *</label>
              <textarea
                required
                rows={3}
                value={expForm.description}
                onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> Submit Voucher for Manager Approval
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">Expense Voucher Ledger</h3>
            {(data.expenses || []).map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    {e.voucherNo} • {e.category} ({formatINR(e.amount)})
                  </p>
                  <p className="text-slate-600">{e.description}</p>
                  <p className="text-[10px] text-slate-400">{formatDateIN(e.date)} • {e.requestedBy}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold ${
                    e.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : e.status === 'Rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'defaulters' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Student & SR No</th>
                  <th className="px-4 py-3">Class & Guardian Mobile</th>
                  <th className="px-4 py-3 text-right">Net Annual</th>
                  <th className="px-4 py-3 text-right">Paid</th>
                  <th className="px-4 py-3 text-right">Pending Dues</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {defaulters.map(({ stu, summary }) => (
                  <tr key={stu.id}>
                    <td className="px-4 py-3 font-bold text-slate-900">
                      {stu.name} <span className="font-mono text-[10px] text-slate-400">({stu.srNo})</span>
                    </td>
                    <td className="px-4 py-3">
                      {stu.className}-{stu.section} • +91 {stu.fatherMobile}
                    </td>
                    <td className="px-4 py-3 text-right">{formatINR(summary.netAnnual)}</td>
                    <td className="px-4 py-3 text-right text-emerald-700">{formatINR(summary.totalPaid)}</td>
                    <td className="px-4 py-3 text-right font-bold text-rose-700">
                      {formatINR(summary.pendingDues)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() =>
                          showToast(`Fee reminder SMS dispatched to +91 ${stu.fatherMobile} for ${stu.name}.`)
                        }
                        className="rounded-lg bg-amber-100 px-2.5 py-1 font-semibold text-amber-900 hover:bg-amber-200"
                      >
                        Send SMS Reminder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
