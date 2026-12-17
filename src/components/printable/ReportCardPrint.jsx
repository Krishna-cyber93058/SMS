import React from 'react';
import { Printer, X, GraduationCap } from 'lucide-react';
import { calculateDivision, calculateGrade, formatDateIN } from '../../utils/formatters';
import { useSchool } from '../../context/SchoolContext';

export default function ReportCardPrint({ student, exam, subjects, examMarks, session, onClose }) {
  const { data } = useSchool();
  const profile = data.schoolProfile;
  if (!student || !exam) return null;

  const rows = subjects.map((sub) => {
    const key = `${exam.id}::${student.id}::${sub.name}`;
    const entry = examMarks[key] || { theory: 0, practical: 0 };
    const maxTotal = Number(sub.theoryMax) + Number(sub.practicalMax);
    const obtained = Number(entry.theory || 0) + Number(entry.practical || 0);
    const pct = maxTotal > 0 ? (obtained / maxTotal) * 100 : 0;
    const { grade, remark } = calculateGrade(pct);
    return {
      ...sub,
      theoryObt: Number(entry.theory || 0),
      practicalObt: Number(entry.practical || 0),
      obtained,
      maxTotal,
      pct,
      grade,
      remark,
    };
  });

  const grandMax = rows.reduce((s, r) => s + r.maxTotal, 0);
  const grandObt = rows.reduce((s, r) => s + r.obtained, 0);
  const overallPct = grandMax > 0 ? (grandObt / grandMax) * 100 : 0;
  const division = calculateDivision(overallPct);
  const overallGrade = calculateGrade(overallPct);
  const resultStatus = overallPct >= 33 ? 'PASSED / PROMOTED' : 'NEEDS IMPROVEMENT';

  return (
    <div className="print-modal-wrapper fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      <div className="print-area w-full max-w-4xl rounded-2xl bg-white p-6 shadow-2xl">
        {/* Toolbar */}
        <div className="no-print mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Progress Report Card — {student.name}
            </h3>
            <p className="text-xs text-slate-500">
              {exam.name} • Session {session}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-4 w-4" /> Print Marksheet
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-4 w-4" /> Close
            </button>
          </div>
        </div>

        {/* Printable Marksheet Border */}
        <div className="rounded-lg border-4 border-double border-slate-800 p-6 text-slate-900">
          {/* School Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-slate-800 bg-orange-50 text-orange-700">
              <GraduationCap className="h-10 w-10" />
            </div>
            <div className="text-center">
              <p className="text-[11px] font-bold uppercase tracking-widest text-orange-700">
                {profile.trustName}
              </p>
              <h1 className="text-xl font-extrabold uppercase tracking-wide text-slate-900">
                {profile.schoolName}
              </h1>
              <p className="text-xs text-slate-600">
                {profile.address} • Affiliated to {profile.board}
              </p>
              <p className="mt-1 inline-block rounded bg-slate-900 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                Progress Report Card — {exam.name} ({session})
              </p>
            </div>
            <div className="w-16 text-right text-[10px] font-semibold text-slate-600">
              <p>UDISE:</p>
              <p>{profile.udiseCode}</p>
            </div>
          </div>

          {/* Student Particulars */}
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 rounded-lg border border-slate-300 bg-slate-50 p-3 text-xs sm:grid-cols-3">
            <div>
              <span className="text-slate-500">Student Name:</span>{' '}
              <strong className="uppercase">{student.name}</strong>
            </div>
            <div>
              <span className="text-slate-500">Scholar Reg. (SR No):</span>{' '}
              <strong>{student.srNo}</strong>
            </div>
            <div>
              <span className="text-slate-500">PEN (UDISE+):</span>{' '}
              <strong>{student.pen}</strong>
            </div>
            <div>
              <span className="text-slate-500">Class & Section:</span>{' '}
              <strong>
                {student.className} - {student.section} (Roll {student.rollNo})
              </strong>
            </div>
            <div>
              <span className="text-slate-500">Father&apos;s Name:</span>{' '}
              <strong>{student.fatherName}</strong>
            </div>
            <div>
              <span className="text-slate-500">Mother&apos;s Name:</span>{' '}
              <strong>{student.motherName}</strong>
            </div>
            <div>
              <span className="text-slate-500">Date of Birth:</span>{' '}
              <strong>{formatDateIN(student.dob)}</strong>
            </div>
            <div>
              <span className="text-slate-500">Apaar ID:</span>{' '}
              <strong>{student.apaarId}</strong>
            </div>
            <div>
              <span className="text-slate-500">Category:</span>{' '}
              <strong>{student.category}</strong>
            </div>
          </div>

          {/* Scholastic Marks Table */}
          <table className="mt-4 w-full border-collapse border border-slate-800 text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="border border-slate-700 px-3 py-2 text-left">Subject Code & Name</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Theory Max</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Theory Obt.</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Prac / Int Max</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Prac / Int Obt.</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Total (Max)</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Total Obt.</th>
                <th className="border border-slate-700 px-2 py-2 text-center">Grade</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="even:bg-slate-50">
                  <td className="border border-slate-400 px-3 py-1.5 font-semibold">
                    {r.name} <span className="text-[10px] text-slate-500">({r.code})</span>
                  </td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center">{r.theoryMax}</td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center font-medium">
                    {r.theoryObt}
                  </td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center">
                    {r.practicalMax}
                  </td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center font-medium">
                    {r.practicalObt}
                  </td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center">{r.maxTotal}</td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center font-bold">
                    {r.obtained}
                  </td>
                  <td className="border border-slate-400 px-2 py-1.5 text-center font-bold text-orange-700">
                    {r.grade}
                  </td>
                </tr>
              ))}
              <tr className="bg-orange-50 font-bold">
                <td colSpan={5} className="border border-slate-800 px-3 py-2 text-right">
                  GRAND TOTAL
                </td>
                <td className="border border-slate-800 px-2 py-2 text-center">{grandMax}</td>
                <td className="border border-slate-800 px-2 py-2 text-center text-sm">
                  {grandObt}
                </td>
                <td className="border border-slate-800 px-2 py-2 text-center">
                  {overallGrade.grade}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Summary Strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-slate-400 bg-slate-50 p-3 text-xs sm:grid-cols-4">
            <div>
              <p className="text-slate-500">Overall Percentage</p>
              <p className="text-base font-extrabold text-slate-900">{overallPct.toFixed(2)}%</p>
            </div>
            <div>
              <p className="text-slate-500">Division</p>
              <p className="font-bold text-slate-900">{division}</p>
            </div>
            <div>
              <p className="text-slate-500">Result</p>
              <p
                className={`font-extrabold ${
                  overallPct >= 33 ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                {resultStatus}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Conduct & Remarks</p>
              <p className="font-bold text-slate-900">{overallGrade.remark}</p>
            </div>
          </div>

          {/* Signatures */}
          <div className="mt-10 grid grid-cols-3 gap-6 text-center text-xs font-semibold">
            <div className="border-t border-slate-600 pt-1.5">Class Teacher Signature</div>
            <div className="border-t border-slate-600 pt-1.5">Examination In-Charge</div>
            <div className="border-t border-slate-600 pt-1.5">Principal Signature & Seal</div>
          </div>
        </div>
      </div>
    </div>
  );
}
