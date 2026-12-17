import React, { useState } from 'react';
import { IndianRupee, Printer, Receipt, Save, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';
import FeeReceiptPrint from '../../components/printable/FeeReceiptPrint';

export default function FeeManagement() {
  const { data, saveFeeStructure, collectFee, getStudentFeeSummary } = useSchool();
  const [tab, setTab] = useState('counter');
  const [selectedStudentId, setSelectedStudentId] = useState(data.students[0]?.id || '');
  const [quarterLabel, setQuarterLabel] = useState('Q3 (Oct–Dec)');
  const [monthsCount, setMonthsCount] = useState(3);
  const [includeExamFee, setIncludeExamFee] = useState(false);
  const [lateFine, setLateFine] = useState(0);
  const [paymentMode, setPaymentMode] = useState('UPI (BHIM/GPay)');
  const [referenceNo, setReferenceNo] = useState('');
  const [printingTxn, setPrintingTxn] = useState(null);

  const activeStudents = data.students.filter((s) => s.status === 'Active');
  const selectedStudent = activeStudents.find((s) => s.id === selectedStudentId) || activeStudents[0];
  const summary = getStudentFeeSummary(selectedStudent);

  // Compute fee breakdown for collection
  const tuitionPart = summary.tuitionMonthly * Number(monthsCount);
  const transportPart = summary.transportMonthly * Number(monthsCount);
  const examPart = includeExamFee ? summary.feeStructure?.examFeeAnnual || 0 : 0;
  const grossTotal = tuitionPart + transportPart + examPart;

  let concessionDiscount = 0;
  if (selectedStudent?.rteFlag || selectedStudent?.concessionType === 'RTE 25% Free Seat') {
    concessionDiscount = tuitionPart + examPart;
  } else if (selectedStudent?.concessionType === 'Sibling Discount') {
    concessionDiscount = Math.round(tuitionPart * 0.15);
  } else if (
    selectedStudent?.concessionType === 'Staff Ward' ||
    selectedStudent?.concessionType === 'EWS 50% Concession'
  ) {
    concessionDiscount = Math.round(tuitionPart * 0.5);
  }

  const netPayable = Math.max(0, grossTotal - concessionDiscount + Number(lateFine || 0));

  const handleCollect = (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    const items = [{ head: `Tuition Fee (${monthsCount} Months)`, amount: tuitionPart }];
    if (transportPart > 0) {
      items.push({ head: `Transport Fee (${monthsCount} Months)`, amount: transportPart });
    }
    if (examPart > 0) {
      items.push({ head: 'Examination Fee', amount: examPart });
    }
    const created = collectFee({
      studentId: selectedStudent.id,
      quarterLabel,
      items,
      grossTotal,
      concessionAmount: concessionDiscount,
      lateFine: Number(lateFine || 0),
      netPaid: netPayable,
      paymentMode,
      referenceNo: referenceNo || `${paymentMode.split(' ')[0].toUpperCase()}-${Date.now().toString().slice(-5)}`,
      collectedBy: 'Accountant Office',
    });
    setReferenceNo('');
    setLateFine(0);
    setPrintingTxn(created);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Fee Structure, Concessions & Collection Counter
        </h1>
        <p className="text-sm text-slate-500">
          Manage INR (₹) fee heads, Sibling/RTE/Staff concessions & generate printable dual-copy Indian receipts
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setTab('counter')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'counter'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <IndianRupee className="h-4 w-4" /> Fee Collection Counter
        </button>
        <button
          onClick={() => setTab('structure')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'structure'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" /> Fee Structure & Concessions
        </button>
        <button
          onClick={() => setTab('ledger')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'ledger'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <Receipt className="h-4 w-4" /> Receipts Ledger & Dues ({data.feeTransactions.length})
        </button>
      </div>

      {/* TAB 1: FEE COLLECTION COUNTER */}
      {tab === 'counter' && selectedStudent && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleCollect}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7"
          >
            <h2 className="text-base font-bold text-slate-900">Collect Student Fee</h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700">Select Student *</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold"
                >
                  {activeStudents.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.className}-{s.section} (SR: {s.srNo})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Fee Period / Quarter</label>
                <input
                  value={quarterLabel}
                  onChange={(e) => setQuarterLabel(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Number of Months</label>
                <select
                  value={monthsCount}
                  onChange={(e) => setMonthsCount(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value={1}>1 Month</option>
                  <option value={3}>3 Months (1 Quarter)</option>
                  <option value={6}>6 Months (Half-Year)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Payment Mode</label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="UPI (BHIM/GPay)">UPI (BHIM / GPay / PhonePe)</option>
                  <option value="Cash">Cash at Counter</option>
                  <option value="Cheque">Cheque / DD</option>
                  <option value="Bank Transfer (NEFT)">Bank Transfer (NEFT / IMPS)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Reference / Cheque No.
                </label>
                <input
                  value={referenceNo}
                  onChange={(e) => setReferenceNo(e.target.value)}
                  placeholder="Optional UPI / Cheque Ref"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Late Fine (₹)</label>
                <input
                  type="number"
                  min={0}
                  value={lateFine}
                  onChange={(e) => setLateFine(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={includeExamFee}
                    onChange={(e) => setIncludeExamFee(e.target.checked)}
                    className="h-4 w-4 accent-orange-600"
                  />
                  Include Annual Exam Fee ({formatINR(summary.feeStructure?.examFeeAnnual)})
                </label>
              </div>
            </div>

            {/* Fee Calculation Preview */}
            <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Tuition Fee ({monthsCount} mo):</span>
                <strong>{formatINR(tuitionPart)}</strong>
              </div>
              {transportPart > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    Transport ({selectedStudent.transportStop}):
                  </span>
                  <strong>{formatINR(transportPart)}</strong>
                </div>
              )}
              {examPart > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Examination Fee:</span>
                  <strong>{formatINR(examPart)}</strong>
                </div>
              )}
              {concessionDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Concession ({selectedStudent.concessionType}):</span>
                  <strong>- {formatINR(concessionDiscount)}</strong>
                </div>
              )}
              {Number(lateFine) > 0 && (
                <div className="flex justify-between text-red-600">
                  <span>Late Fine:</span>
                  <strong>+ {formatINR(lateFine)}</strong>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                <span>Net Payable Amount:</span>
                <span className="text-orange-700">{formatINR(netPayable)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-4 w-4" /> Collect Fee & Generate Dual-Copy Receipt
            </button>
          </form>

          {/* Right Student Fee Summary Card */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900">Student Fee Account</h3>
            <div className="rounded-xl bg-slate-900 p-4 text-white">
              <p className="text-sm font-bold">{selectedStudent.name}</p>
              <p className="text-xs text-slate-300">
                {selectedStudent.className}-{selectedStudent.section} • SR: {selectedStudent.srNo}
              </p>
              <p className="mt-1 text-xs text-amber-300">
                Concession: {selectedStudent.concessionType}
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Gross Annual Fee:</span>
                <strong>{formatINR(summary.annualTotal)}</strong>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Annual Concession:</span>
                <strong>- {formatINR(summary.concessionDiscount)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Net Annual Fee:</span>
                <strong>{formatINR(summary.netAnnual)}</strong>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Total Paid ({data.activeSession}):</span>
                <strong>{formatINR(summary.totalPaid)}</strong>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold">
                <span className="text-slate-700">Balance Pending Dues:</span>
                <span className="text-rose-700">{formatINR(summary.pendingDues)}</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-3">
              <p className="mb-2 text-xs font-bold text-slate-700">Past Receipts</p>
              {summary.transactions.length === 0 ? (
                <p className="text-xs text-slate-400">No payments recorded yet for this student.</p>
              ) : (
                <div className="space-y-2">
                  {summary.transactions.map((txn) => (
                    <div
                      key={txn.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5 text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-900">{txn.receiptNo}</p>
                        <p className="text-[11px] text-slate-500">
                          {formatDateIN(txn.date)} • {formatINR(txn.netPaid)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPrintingTxn({ txn, student: selectedStudent })}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Print
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FEE STRUCTURE & CONCESSIONS */}
      {tab === 'structure' && (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Class Wing / Group</th>
                    <th className="px-4 py-3">Admission (₹)</th>
                    <th className="px-4 py-3">Monthly Tuition (₹)</th>
                    <th className="px-4 py-3">Annual Exam (₹)</th>
                    <th className="px-4 py-3">Lab Fee (₹)</th>
                    <th className="px-4 py-3">Annual Charges (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.feeStructures.map((fs) => (
                    <tr key={fs.id}>
                      <td className="px-5 py-3 font-bold text-slate-900">{fs.groupName}</td>
                      {['admissionFee', 'tuitionMonthly', 'examFeeAnnual', 'labFeeAnnual', 'annualCharges'].map(
                        (field) => (
                          <td key={field} className="px-4 py-3">
                            <input
                              type="number"
                              value={fs[field]}
                              onChange={(e) =>
                                saveFeeStructure({ ...fs, [field]: Number(e.target.value) })
                              }
                              className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold"
                            />
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {data.concessions.map((con) => (
              <div key={con.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm font-bold text-slate-900">{con.name}</p>
                <p className="mt-1 text-lg font-extrabold text-emerald-700">{con.value}% Off</p>
                <p className="mt-1 text-[11px] text-slate-500">{con.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LEDGER & DEFAULTERS */}
      {tab === 'ledger' && (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-3.5">
              <h3 className="text-sm font-bold text-slate-900">All Fee Receipts</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Receipt No</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Period</th>
                    <th className="px-4 py-3">Mode</th>
                    <th className="px-4 py-3 text-right">Net Paid</th>
                    <th className="px-4 py-3 text-right">Print</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.feeTransactions.map((txn) => {
                    const stu = data.students.find((s) => s.id === txn.studentId);
                    return (
                      <tr key={txn.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-mono text-xs font-bold text-slate-900">
                          {txn.receiptNo}
                          <p className="font-sans text-[11px] font-normal text-slate-400">
                            {formatDateIN(txn.date)}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <p className="font-bold text-slate-900">{stu?.name}</p>
                          <p className="text-slate-500">
                            {stu?.className}-{stu?.section}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">{txn.quarterLabel}</td>
                        <td className="px-4 py-3 text-xs text-slate-600">{txn.paymentMode}</td>
                        <td className="px-4 py-3 text-right font-bold text-emerald-700">
                          {formatINR(txn.netPaid)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => setPrintingTxn({ txn, student: stu })}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            <Printer className="h-3.5 w-3.5" /> Receipt
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3.5">
              <AlertCircle className="h-4 w-4 text-rose-600" />
              <h3 className="text-sm font-bold text-slate-900">Pending Fee Dues Summary</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-2.5">Student</th>
                    <th className="px-4 py-2.5">Class</th>
                    <th className="px-4 py-2.5 text-right">Net Annual</th>
                    <th className="px-4 py-2.5 text-right">Paid</th>
                    <th className="px-4 py-2.5 text-right">Pending Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeStudents.map((stu) => {
                    const sum = getStudentFeeSummary(stu);
                    if (sum.pendingDues <= 0) return null;
                    return (
                      <tr key={stu.id}>
                        <td className="px-5 py-2.5 font-bold text-slate-900">{stu.name}</td>
                        <td className="px-4 py-2.5">
                          {stu.className}-{stu.section}
                        </td>
                        <td className="px-4 py-2.5 text-right">{formatINR(sum.netAnnual)}</td>
                        <td className="px-4 py-2.5 text-right text-emerald-700">
                          {formatINR(sum.totalPaid)}
                        </td>
                        <td className="px-4 py-2.5 text-right font-bold text-rose-700">
                          {formatINR(sum.pendingDues)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Printable Fee Receipt Modal */}
      {printingTxn && (
        <FeeReceiptPrint
          txn={printingTxn.txn || printingTxn}
          student={printingTxn.student || selectedStudent}
          onClose={() => setPrintingTxn(null)}
        />
      )}
    </div>
  );
}
