import React, { useState } from 'react';
import { CreditCard, Printer, ShieldCheck, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';
import ChildSelectorBar from './ChildSelectorBar';
import FeeReceiptPrint from '../../components/printable/FeeReceiptPrint';

export default function ParentFees() {
  const { data, selectedChildId, collectFee, getStudentFeeSummary } = useSchool();
  const child = data.students.find((s) => s.id === selectedChildId) || data.students[0];
  const summary = getStudentFeeSummary(child);

  const [showPayModal, setShowPayModal] = useState(false);
  const [payMethod, setPayMethod] = useState('UPI (BHIM / GPay / PhonePe)');
  const [payAmount, setPayAmount] = useState(0);
  const [printingTxn, setPrintingTxn] = useState(null);

  const openPayModal = () => {
    setPayAmount(summary.pendingDues);
    setShowPayModal(true);
  };

  const handleSimulatePay = (e) => {
    e.preventDefault();
    const amt = Number(payAmount);
    if (amt <= 0) return;
    const txn = collectFee({
      studentId: child.id,
      quarterLabel: 'Q3 / Q4 Online Installment',
      items: [{ head: 'Tuition & Transport Balance Payment', amount: amt }],
      grossTotal: amt,
      concessionAmount: 0,
      lateFine: 0,
      netPaid: amt,
      paymentMode: payMethod,
      referenceNo: `ONL-${Date.now().toString().slice(-7)}`,
      collectedBy: 'Parent Portal Online Gateway',
    });
    setShowPayModal(false);
    setPrintingTxn(txn);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Fee Dues & Online Receipts</h1>
        <p className="text-sm text-slate-500">
          Inspect paid vs pending installments, pay online via UPI/Card & print dual-copy receipts
        </p>
      </div>

      <ChildSelectorBar />

      {/* Fee Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Annual Fee (Net)</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {formatINR(summary.netAnnual)}
          </p>
          <p className="mt-1 text-xs text-emerald-700">
            Concession: {formatINR(summary.concessionDiscount)} ({child.concessionType})
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Paid</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">
            {formatINR(summary.totalPaid)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {summary.transactions.length} receipt(s) generated
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Pending Dues</p>
          <p className="mt-2 text-2xl font-extrabold text-rose-700">
            {formatINR(summary.pendingDues)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Session {data.activeSession}</p>
        </div>

        <div className="flex flex-col justify-center rounded-2xl border border-orange-200 bg-orange-50 p-5">
          {summary.pendingDues > 0 ? (
            <button
              onClick={openPayModal}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-700"
            >
              <CreditCard className="h-4 w-4" /> Pay {formatINR(summary.pendingDues)} Online
            </button>
          ) : (
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-emerald-700">
              <ShieldCheck className="h-5 w-5" /> All Session Dues Cleared!
            </div>
          )}
        </div>
      </div>

      {/* Paid Receipts History */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-bold text-slate-900">
            Fee Payment History & Printable Receipts — {child.name}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Receipt No</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Installment / Period</th>
                <th className="px-4 py-3">Payment Mode</th>
                <th className="px-4 py-3 text-right">Amount Paid</th>
                <th className="px-4 py-3 text-right">Download / Print</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-mono text-xs font-bold text-slate-900">
                    {txn.receiptNo}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">{formatDateIN(txn.date)}</td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800">
                    {txn.quarterLabel}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">{txn.paymentMode}</td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700">
                    {formatINR(txn.netPaid)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setPrintingTxn(txn)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <Printer className="h-3.5 w-3.5" /> Print Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simulated Online Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Online School Fee Payment</h3>
              <button onClick={() => setShowPayModal(false)} className="text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSimulatePay} className="mt-4 space-y-4 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-bold text-slate-900">
                  {child.name} ({child.className}-{child.section})
                </p>
                <p className="text-slate-500">SR No: {child.srNo}</p>
              </div>

              <div>
                <label className="font-semibold text-slate-700">Payable Amount (₹)</label>
                <input
                  type="number"
                  min={100}
                  max={summary.pendingDues}
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Payment Gateway Option</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                >
                  <option value="UPI (BHIM / GPay / PhonePe)">UPI (BHIM / GPay / PhonePe)</option>
                  <option value="NetBanking (SBI / HDFC / PNB)">NetBanking (SBI / HDFC / PNB)</option>
                  <option value="RuPay / Visa Debit Card">RuPay / Visa Debit Card</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 font-semibold text-white hover:bg-emerald-700"
                >
                  Confirm & Pay {formatINR(payAmount)}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {printingTxn && (
        <FeeReceiptPrint
          txn={printingTxn}
          student={child}
          onClose={() => setPrintingTxn(null)}
        />
      )}
    </div>
  );
}
