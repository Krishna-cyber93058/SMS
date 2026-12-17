import React from 'react';
import { Printer, X, GraduationCap } from 'lucide-react';
import { formatDateIN } from '../../utils/formatters';
import { useSchool } from '../../context/SchoolContext';

export default function CharacterCertificatePrint({ student, onClose }) {
  const { data } = useSchool();
  const profile = data.schoolProfile;
  if (!student) return null;

  return (
    <div className="print-modal-wrapper fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      <div className="print-area w-full max-w-3xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="no-print mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Character Certificate — {student.name}
            </h3>
            <p className="text-xs text-slate-500">SR No: {student.srNo}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-4 w-4" /> Print Certificate
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-4 w-4" /> Close
            </button>
          </div>
        </div>

        <div className="rounded-lg border-4 border-double border-slate-800 p-8 text-slate-900">
          <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-slate-800 bg-orange-50 text-orange-700">
              <GraduationCap className="h-8 w-8" />
            </div>
            <div className="text-center">
              <h1 className="text-xl font-extrabold uppercase">
                {profile.schoolName}
              </h1>
              <p className="text-xs text-slate-600">
                {profile.address} • UDISE: {profile.udiseCode}
              </p>
            </div>
            <div className="w-14" />
          </div>

          <div className="my-6 text-center">
            <h2 className="inline-block border-b-2 border-slate-900 pb-1 text-lg font-extrabold uppercase tracking-widest">
              Character Certificate
            </h2>
          </div>

          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Ref No: CC/{profile.shortCode}/{student.srNo.split('/').pop()}</span>
            <span>Date: {formatDateIN(new Date().toISOString().slice(0, 10))}</span>
          </div>

          <p className="mt-6 text-sm leading-7 text-slate-800">
            This is to certify that <strong>{student.name}</strong>, Son/Daughter of{' '}
            <strong>{student.fatherName}</strong> and <strong>{student.motherName}</strong>, resident
            of{' '}
            <strong>
              {student.address?.villageMohalla}, Post {student.address?.post}, Tehsil{' '}
              {student.address?.tehsil}, Dist. {student.address?.district} ({student.address?.pinCode})
            </strong>
            , has been a bonafide student of this institution bearing Scholar Register (SR) No.{' '}
            <strong>{student.srNo}</strong> and PEN <strong>{student.pen}</strong> in{' '}
            <strong>
              {student.className} (Section {student.section})
            </strong>
            .
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-800">
            His / Her date of birth as recorded in the school register is{' '}
            <strong>{formatDateIN(student.dob)}</strong>. To the best of my knowledge, he/she bears a{' '}
            <strong>Good Moral Character</strong> and did not take part in any activity subversive
            to school discipline.
          </p>

          <p className="mt-4 text-sm text-slate-800">I wish him/her every success in life.</p>

          <div className="mt-16 flex items-end justify-between text-xs font-semibold">
            <div>School Seal</div>
            <div className="border-t border-slate-700 px-6 pt-1.5 text-center">
              Principal Signature
              <br />
              {profile.schoolName}, {profile.city}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
