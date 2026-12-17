import React from 'react';
import { Printer, X, GraduationCap, ShieldCheck } from 'lucide-react';
import { formatDateIN } from '../../utils/formatters';
import { useSchool } from '../../context/SchoolContext';

export default function AdmitCardPrint({ student, exam, dateSheet, seating, onClose }) {
  const { data } = useSchool();
  const profile = data.schoolProfile;
  if (!student || !exam) return null;

  return (
    <div className="print-modal-wrapper fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      <div className="print-area w-full max-w-3xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="no-print mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Examination Admit Card — {student.name}
            </h3>
            <p className="text-xs text-slate-500">
              {exam.name} • SR No: {student.srNo}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-4 w-4" /> Print Admit Card
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-4 w-4" /> Close
            </button>
          </div>
        </div>

        <div className="rounded-lg border-4 border-double border-slate-800 p-6 text-slate-900">
          <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-slate-800 bg-orange-50 text-orange-700">
              <GraduationCap className="h-8 w-8" />
            </div>
            <div className="text-center">
              <h1 className="text-lg font-extrabold uppercase tracking-wide">{profile.schoolName}</h1>
              <p className="text-xs text-slate-600">{profile.address}</p>
              <p className="mt-1 inline-block rounded bg-slate-900 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                ADMIT CARD — {exam.name} ({data.activeSession})
              </p>
            </div>
            <div className="w-14 text-right text-[10px] font-bold text-emerald-700">
              <ShieldCheck className="ml-auto h-5 w-5" />
              ELIGIBLE
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-slate-300 bg-slate-50 p-3 text-xs sm:grid-cols-3">
            <div>
              <span className="text-slate-500">Candidate Name:</span>{' '}
              <strong className="uppercase">{student.name}</strong>
            </div>
            <div>
              <span className="text-slate-500">Class & Section:</span>{' '}
              <strong>
                {student.className} - {student.section} (Roll {student.rollNo})
              </strong>
            </div>
            <div>
              <span className="text-slate-500">SR No:</span> <strong>{student.srNo}</strong>
            </div>
            <div>
              <span className="text-slate-500">Father&apos;s Name:</span>{' '}
              <strong>{student.fatherName}</strong>
            </div>
            <div>
              <span className="text-slate-500">PEN (UDISE+):</span> <strong>{student.pen}</strong>
            </div>
            <div>
              <span className="text-slate-500">Exam Room:</span>{' '}
              <strong className="text-orange-700">{seating?.roomNo || 'Room 101'}</strong>
            </div>
          </div>

          <table className="mt-4 w-full border-collapse border border-slate-800 text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="border border-slate-700 px-3 py-2 text-left">Exam Date</th>
                <th className="border border-slate-700 px-3 py-2 text-left">Subject</th>
                <th className="border border-slate-700 px-3 py-2 text-left">Reporting & Shift</th>
                <th className="border border-slate-700 px-3 py-2 text-center">Invigilator Sign</th>
              </tr>
            </thead>
            <tbody>
              {(dateSheet || []).length === 0 ? (
                <tr>
                  <td colSpan={4} className="border border-slate-300 px-3 py-3 text-center text-slate-500">
                    Schedule as per notified class timetable.
                  </td>
                </tr>
              ) : (
                dateSheet.map((row) => (
                  <tr key={row.id} className="even:bg-slate-50">
                    <td className="border border-slate-300 px-3 py-1.5 font-semibold">
                      {formatDateIN(row.examDate)}
                    </td>
                    <td className="border border-slate-300 px-3 py-1.5 font-bold">{row.subject}</td>
                    <td className="border border-slate-300 px-3 py-1.5">{row.shift}</td>
                    <td className="border border-slate-300 px-3 py-1.5" />
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="mt-10 grid grid-cols-3 gap-6 text-center text-xs font-semibold">
            <div className="border-t border-slate-600 pt-1.5">Candidate Signature</div>
            <div className="border-t border-slate-600 pt-1.5">Exam Incharge</div>
            <div className="border-t border-slate-600 pt-1.5">Principal Signature & Seal</div>
          </div>
        </div>
      </div>
    </div>
  );
}
