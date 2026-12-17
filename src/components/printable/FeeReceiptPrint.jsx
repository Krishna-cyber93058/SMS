import React from 'react';
import { Printer, X, GraduationCap } from 'lucide-react';
import { formatDateIN, formatINR, numberToIndianWords } from '../../utils/formatters';
import { useSchool } from '../../context/SchoolContext';

function ReceiptCopy({ copyTitle, txn, student, profile }) {
  return (
    <div className="rounded-lg border-2 border-slate-800 bg-white p-4 text-slate-900">
      {/* Header */}
      <div className="flex items-start justify-between border-b-2 border-slate-800 pb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-orange-50 text-orange-700">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
              {profile.schoolName}
            </h2>
            <p className="text-[11px] text-slate-600">
              {profile.address} • {profile.board}
            </p>
            <p className="text-[10px] font-semibold text-slate-500">
              UDISE Code: {profile.udiseCode} • Ph: {profile.phone}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="inline-block rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {copyTitle}
          </span>
          <p className="mt-1 text-xs font-bold text-slate-900">FEE RECEIPT</p>
        </div>
      </div>

      {/* Meta Grid */}
      <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-4">
        <div>
          <span className="text-slate-500">Receipt No:</span>{' '}
          <strong className="font-bold">{txn.receiptNo}</strong>
        </div>
        <div>
          <span className="text-slate-500">Date:</span>{' '}
          <strong>{formatDateIN(txn.date)}</strong>
        </div>
        <div>
          <span className="text-slate-500">Session:</span>{' '}
          <strong>{txn.session}</strong>
        </div>
        <div>
          <span className="text-slate-500">SR No:</span>{' '}
          <strong>{student?.srNo || '—'}</strong>
        </div>
        <div className="col-span-2">
          <span className="text-slate-500">Student Name:</span>{' '}
          <strong className="uppercase">{student?.name || '—'}</strong>
        </div>
        <div>
          <span className="text-slate-500">Class:</span>{' '}
          <strong>
            {student?.className} - {student?.section}
          </strong>
        </div>
        <div>
          <span className="text-slate-500">PEN:</span>{' '}
          <strong>{student?.pen || '—'}</strong>
        </div>
        <div className="col-span-2">
          <span className="text-slate-500">Father&apos;s Name:</span>{' '}
          <strong>{student?.fatherName || '—'}</strong>
        </div>
        <div className="col-span-2">
          <span className="text-slate-500">Fee Period:</span>{' '}
          <strong>{txn.quarterLabel}</strong>
        </div>
      </div>

      {/* Itemized Table */}
      <table className="mt-3 w-full border-collapse border border-slate-400 text-xs">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-400 px-2.5 py-1.5 text-left font-bold">S.No</th>
            <th className="border border-slate-400 px-2.5 py-1.5 text-left font-bold">
              Fee Head / Particulars
            </th>
            <th className="border border-slate-400 px-2.5 py-1.5 text-right font-bold">
              Amount (₹)
            </th>
          </tr>
        </thead>
        <tbody>
          {(txn.items || []).map((item, idx) => (
            <tr key={idx}>
              <td className="border border-slate-400 px-2.5 py-1">{idx + 1}</td>
              <td className="border border-slate-400 px-2.5 py-1">{item.head}</td>
              <td className="border border-slate-400 px-2.5 py-1 text-right font-medium">
                {formatINR(item.amount)}
              </td>
            </tr>
          ))}
          {Number(txn.concessionAmount) > 0 && (
            <tr className="text-emerald-700">
              <td className="border border-slate-400 px-2.5 py-1">—</td>
              <td className="border border-slate-400 px-2.5 py-1 font-medium">
                Less: Concession ({student?.concessionType || 'Approved'})
              </td>
              <td className="border border-slate-400 px-2.5 py-1 text-right font-semibold">
                - {formatINR(txn.concessionAmount)}
              </td>
            </tr>
          )}
          {Number(txn.lateFine) > 0 && (
            <tr className="text-red-700">
              <td className="border border-slate-400 px-2.5 py-1">—</td>
              <td className="border border-slate-400 px-2.5 py-1 font-medium">Add: Late Fine</td>
              <td className="border border-slate-400 px-2.5 py-1 text-right font-semibold">
                + {formatINR(txn.lateFine)}
              </td>
            </tr>
          )}
          <tr className="bg-slate-100 font-bold">
            <td colSpan={2} className="border border-slate-400 px-2.5 py-1.5 text-right">
              NET AMOUNT PAID
            </td>
            <td className="border border-slate-400 px-2.5 py-1.5 text-right text-sm">
              {formatINR(txn.netPaid)}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Footer */}
      <div className="mt-2.5 flex flex-wrap items-end justify-between gap-2 text-[11px]">
        <div className="space-y-0.5">
          <p>
            <span className="text-slate-500">In Words:</span>{' '}
            <strong className="italic">{numberToIndianWords(txn.netPaid)}</strong>
          </p>
          <p>
            <span className="text-slate-500">Payment Mode:</span>{' '}
            <strong>{txn.paymentMode}</strong>{' '}
            {txn.referenceNo && (
              <span className="text-slate-500">(Ref: {txn.referenceNo})</span>
            )}
          </p>
        </div>
        <div className="pt-4 text-right">
          <div className="inline-block border-t border-slate-700 px-4 pt-1 font-semibold">
            Authorized Cashier / Accountant
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeeReceiptPrint({ txn, student, onClose }) {
  const { data } = useSchool();
  const profile = data.schoolProfile;
  if (!txn) return null;

  return (
    <div className="print-modal-wrapper fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      <div className="print-area w-full max-w-4xl rounded-2xl bg-white p-6 shadow-2xl">
        {/* Action Bar */}
        <div className="no-print mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Dual-Copy Fee Receipt Preview ({txn.receiptNo})
            </h3>
            <p className="text-xs text-slate-500">
              Ready for A4 printing (Office Copy + Student Copy)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-4 w-4" /> Print Receipt
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-4 w-4" /> Close
            </button>
          </div>
        </div>

        {/* Dual Copy Content */}
        <div className="space-y-4">
          <ReceiptCopy copyTitle="Student Copy" txn={txn} student={student} profile={profile} />
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            <div className="h-px flex-1 border-t border-dashed border-slate-400" />
            <span>Cut Along Dotted Line</span>
            <div className="h-px flex-1 border-t border-dashed border-slate-400" />
          </div>
          <ReceiptCopy copyTitle="Office Copy" txn={txn} student={student} profile={profile} />
        </div>
      </div>
    </div>
  );
}
