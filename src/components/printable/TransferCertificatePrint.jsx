import React from 'react';
import { Printer, X, GraduationCap } from 'lucide-react';
import { formatDateIN } from '../../utils/formatters';
import { useSchool } from '../../context/SchoolContext';

export default function TransferCertificatePrint({ student, onClose }) {
  const { data } = useSchool();
  const profile = data.schoolProfile;
  if (!student) return null;

  const tc = student.tcDetails || {
    tcNo: `TC/${profile.shortCode}/${new Date().getFullYear()}/${student.srNo.split('/').pop()}`,
    bookNo: 'BK-04',
    issueDate: new Date().toISOString().slice(0, 10),
    reason: 'Parent Transfer / Higher Studies',
    conduct: 'Good & Satisfactory',
    duesCleared: 'Yes, All Dues Cleared',
    lastExamResult: 'Passed & Promoted',
  };

  const fullAddress = student.address
    ? `${student.address.villageMohalla}, Post ${student.address.post}, Tehsil ${student.address.tehsil}, Dist. ${student.address.district} - ${student.address.pinCode}`
    : 'Lucknow, Uttar Pradesh';

  const rows = [
    ['1. Name of Pupil (in Block Letters)', student.name.toUpperCase()],
    ["2. Father's / Guardian's Name", student.fatherName],
    ["3. Mother's Name", student.motherName],
    ['4. Nationality & Religion', 'Indian'],
    ['5. Category (Gen / OBC / SC / ST / EWS)', `${student.category}${student.rteFlag ? ' (RTE 25% Quota)' : ''}`],
    ['6. Date of Birth (as per Scholar Register)', formatDateIN(student.dob)],
    ['7. Permanent Education Number (PEN - UDISE+)', student.pen],
    ['8. APAAR / ABC ID', student.apaarId || 'Registered'],
    ['9. Date of First Admission in School', formatDateIN(student.admissionDate)],
    ['10. Class in which Pupil Last Studied', `${student.className} (Section ${student.section})`],
    ['11. School / Board Annual Examination Result', tc.lastExamResult],
    ['12. Whether all School Dues have been Paid', tc.duesCleared],
    ['13. General Conduct & Character', tc.conduct],
    ['14. Reason for Leaving the School', tc.reason],
    ['15. Residential Address', fullAddress],
    ['16. Date of Issue of Transfer Certificate', formatDateIN(tc.issueDate)],
  ];

  return (
    <div className="print-modal-wrapper fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      <div className="print-area w-full max-w-4xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="no-print mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Transfer Certificate (TC) — {student.name}
            </h3>
            <p className="text-xs text-slate-500">SR No: {student.srNo} • PEN: {student.pen}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-4 w-4" /> Print TC
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-4 w-4" /> Close
            </button>
          </div>
        </div>

        <div className="rounded-lg border-4 border-double border-slate-800 p-7 text-slate-900">
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-slate-800 bg-orange-50 text-orange-700">
              <GraduationCap className="h-10 w-10" />
            </div>
            <div className="text-center">
              <h1 className="text-xl font-extrabold uppercase tracking-wide">
                {profile.schoolName}
              </h1>
              <p className="text-xs text-slate-600">
                {profile.address}
              </p>
              <p className="text-[11px] font-semibold text-slate-600">
                Affiliated to {profile.board} • UDISE Code: {profile.udiseCode} • Affiliation No: {profile.affiliationCode}
              </p>
              <h2 className="mt-2 inline-block border-b-2 border-slate-900 text-base font-extrabold uppercase tracking-widest">
                Transfer Certificate (T.C.)
              </h2>
            </div>
            <div className="w-16" />
          </div>

          <div className="mt-3 flex flex-wrap justify-between text-xs font-bold">
            <span>Book No: {tc.bookNo}</span>
            <span>TC No: {tc.tcNo}</span>
            <span>Scholar Register (SR) No: {student.srNo}</span>
          </div>

          <table className="mt-4 w-full border-collapse border border-slate-400 text-xs">
            <tbody>
              {rows.map(([label, val], idx) => (
                <tr key={idx} className="even:bg-slate-50">
                  <td className="w-1/2 border border-slate-400 px-3 py-1.5 font-medium text-slate-700">
                    {label}
                  </td>
                  <td className="w-1/2 border border-slate-400 px-3 py-1.5 font-bold text-slate-900">
                    {val}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-4 text-[11px] italic text-slate-600">
            Certified that the above information is in accordance with the Scholar Register of the
            school and UDISE+ Student Portal records.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 text-center text-xs font-semibold">
            <div className="border-t border-slate-700 pt-1.5">Prepared By (Clerk)</div>
            <div className="border-t border-slate-700 pt-1.5">Checked By (Office Supdt.)</div>
            <div className="border-t border-slate-700 pt-1.5">Principal Signature & School Seal</div>
          </div>
        </div>
      </div>
    </div>
  );
}
