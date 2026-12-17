import React from 'react';
import { Printer, X, GraduationCap, Phone, MapPin } from 'lucide-react';
import { formatDateIN } from '../../utils/formatters';
import { useSchool } from '../../context/SchoolContext';

export default function StudentIdCardPrint({ student, session, onClose }) {
  const { data } = useSchool();
  const profile = data.schoolProfile;
  if (!student) return null;

  return (
    <div className="print-modal-wrapper fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      <div className="print-area w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="no-print mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900">Student Identity Card</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Printer className="h-3.5 w-3.5" /> Print ID Card
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-3.5 w-3.5" /> Close
            </button>
          </div>
        </div>

        {/* ID Card */}
        <div className="mx-auto w-80 overflow-hidden rounded-2xl border-2 border-slate-800 bg-white shadow-lg">
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-700 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                <GraduationCap className="h-5 w-5 text-amber-300" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide">
                  {profile.schoolName}
                </p>
                <p className="text-[10px] text-amber-200">
                  {profile.city}, {profile.state} • Session {session}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-xl border-2 border-orange-500 bg-orange-50 text-2xl font-extrabold text-orange-700">
              {student.name
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <h4 className="mt-2.5 text-base font-extrabold uppercase text-slate-900">
              {student.name}
            </h4>
            <p className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-bold text-orange-800">
              {student.className} - Sec {student.section} • Roll {student.rollNo}
            </p>

            <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">SR No:</span>
                <strong className="text-slate-900">{student.srNo}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">PEN:</span>
                <strong className="text-slate-900">{student.pen}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">DOB / Blood:</span>
                <strong className="text-slate-900">
                  {formatDateIN(student.dob)} • {student.bloodGroup || 'B+'}
                </strong>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Father:</span>
                <strong className="truncate text-slate-900">{student.fatherName}</strong>
              </div>
              <div className="flex items-center gap-1.5 text-slate-700">
                <Phone className="h-3.5 w-3.5 text-orange-600" />
                <strong>+91 {student.fatherMobile}</strong>
              </div>
              <div className="flex items-start gap-1.5 text-[11px] text-slate-600">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                <span>
                  {student.address?.villageMohalla}, {student.address?.tehsil},{' '}
                  {student.address?.district} - {student.address?.pinCode}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[10px] font-semibold text-slate-600">
            <span>UDISE: {profile.udiseCode}</span>
            <span>Principal Sign</span>
          </div>
        </div>
      </div>
    </div>
  );
}
