import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, IndianRupee, Users, Wallet, XCircle } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';

export default function ManagerApprovals() {
  const {
    data,
    approveExpense,
    approvePayrollBatch,
    approveConcession,
    updateLeaveStatus,
  } = useSchool();
  const [tab, setTab] = useState('payroll');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Executive Sanctions & Approvals Desk
        </h1>
        <p className="text-sm text-slate-500">
          Review and sanction Staff Payrolls, Expense Vouchers, Fee Concessions & Staff Leaves submitted by Accountant and Principal
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'payroll', label: `Payroll Batches (${(data.payrollBatches || []).length})`, icon: Users },
          { id: 'expenses', label: `Expense Vouchers (${(data.expenses || []).length})`, icon: Wallet },
          { id: 'concessions', label: `Fee Concessions (${(data.concessionApprovals || []).length})`, icon: IndianRupee },
          { id: 'leaves', label: `Staff Leaves (${data.leaveRequests.filter((l) => l.applicantType === 'Staff').length})`, icon: ClipboardCheck },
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
        <div className="space-y-3">
          {(data.payrollBatches || []).map((b) => (
            <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <p className="text-base font-bold text-slate-900">{b.month} — Staff Salary Register</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Staff Count: {b.staffCount} • Gross: {formatINR(b.grossSalary)} • Deductions: {formatINR(b.deductions)} •{' '}
                  Submitted by: {b.preparedBy} ({formatDateIN(b.submittedOn)})
                </p>
                <p className="mt-1 text-sm font-extrabold text-emerald-700">
                  Net Payable: {formatINR(b.netPayable)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    b.status === 'Approved & Paid'
                      ? 'bg-emerald-100 text-emerald-800'
                      : b.status === 'On Hold'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {b.status}
                </span>
                {b.status !== 'Approved & Paid' && (
                  <>
                    <button
                      onClick={() => approvePayrollBatch(b.id, 'Approved & Paid')}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Approve & Disburse
                    </button>
                    <button
                      onClick={() => approvePayrollBatch(b.id, 'On Hold')}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <XCircle className="h-4 w-4" /> Hold
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'expenses' && (
        <div className="space-y-3">
          {(data.expenses || []).map((e) => (
            <div key={e.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold">{e.voucherNo}</span>
                  <span className="rounded bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-800">{e.category}</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-slate-900">{e.description}</p>
                <p className="text-xs text-slate-500">
                  Requested by: {e.requestedBy} • Date: {formatDateIN(e.date)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-extrabold text-slate-900">{formatINR(e.amount)}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    e.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : e.status === 'Rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {e.status}
                </span>
                {e.status === 'Pending Manager Approval' && (
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => approveExpense(e.id, 'Approved')}
                      className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => approveExpense(e.id, 'Rejected')}
                      className="rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'concessions' && (
        <div className="space-y-3">
          {(data.concessionApprovals || []).map((c) => (
            <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {c.studentName} ({c.classSection}) — {c.requestedConcession}
                </p>
                <p className="text-xs text-slate-600">{c.reason}</p>
                <p className="mt-1 text-xs font-bold text-orange-700">
                  Annual Fee Waiver Impact: {formatINR(c.annualImpact)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  {c.status}
                </span>
                {c.status === 'Pending Manager Approval' && (
                  <>
                    <button
                      onClick={() => approveConcession(c.id, 'Approved')}
                      className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => approveConcession(c.id, 'Rejected')}
                      className="rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'leaves' && (
        <div className="space-y-3">
          {data.leaveRequests
            .filter((l) => l.applicantType === 'Staff')
            .map((lv) => (
              <div key={lv.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {lv.applicantName} ({lv.classOrDept})
                  </p>
                  <p className="text-xs text-slate-600">
                    {lv.leaveType} • {formatDateIN(lv.fromDate)} to {formatDateIN(lv.toDate)} — {lv.reason}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      lv.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : lv.status === 'Rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {lv.status}
                  </span>
                  {lv.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => updateLeaveStatus(lv.id, 'Approved', 'Sanctioned by Manager')}
                        className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateLeaveStatus(lv.id, 'Rejected', 'Declined by Manager')}
                        className="rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
