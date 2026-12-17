import React from 'react';
import { CheckCircle2, Phone, Users, XCircle } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';

export default function ClassTeacherRoster() {
  const { data, currentUser, updateLeaveStatus, getStudentFeeSummary } = useSchool();
  const [clsName, secName] = (currentUser?.assignedClass || 'Class 10-A').split('-');

  const classStudents = data.students.filter(
    (s) => s.status === 'Active' && s.className === clsName && s.section === secName
  );

  const classLeaves = data.leaveRequests.filter(
    (lv) => lv.applicantType === 'Student' && lv.classOrDept === `${clsName}-${secName}`
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          My Class Roster & Student Leaves ({clsName}-{secName})
        </h1>
        <p className="text-sm text-slate-500">
          Manage your assigned section student directory, guardian contacts & parent leave requests
        </p>
      </div>

      {/* Student Leave Approvals */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-base font-bold text-slate-900">
          Parent Leave Applications — {clsName}-{secName}
        </h3>
        <div className="space-y-2.5">
          {classLeaves.length === 0 ? (
            <p className="text-xs text-slate-500">No student leave requests for this class.</p>
          ) : (
            classLeaves.map((lv) => (
              <div key={lv.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    {lv.applicantName} • {lv.leaveType}
                  </p>
                  <p className="text-slate-600">
                    {formatDateIN(lv.fromDate)} to {formatDateIN(lv.toDate)} — {lv.reason}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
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
                        onClick={() => updateLeaveStatus(lv.id, 'Approved', 'Approved by Class Teacher')}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                      </button>
                      <button
                        onClick={() => updateLeaveStatus(lv.id, 'Rejected', 'Declined by Class Teacher')}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 font-semibold text-red-700"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Student Roster */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <Users className="h-5 w-5 text-orange-600" /> Section Student Directory ({classStudents.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Roll</th>
                <th className="px-4 py-2.5">Student & SR No</th>
                <th className="px-4 py-2.5">PEN / Category</th>
                <th className="px-4 py-2.5">Father & Mobile</th>
                <th className="px-4 py-2.5 text-right">Fee Dues</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents.map((stu) => {
                const fee = getStudentFeeSummary(stu);
                return (
                  <tr key={stu.id}>
                    <td className="px-4 py-2.5 font-bold">{stu.rollNo}</td>
                    <td className="px-4 py-2.5">
                      <p className="font-bold text-slate-900">{stu.name}</p>
                      <p className="font-mono text-[10px] text-slate-500">{stu.srNo}</p>
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="font-mono text-[11px]">{stu.pen}</p>
                      <p className="text-slate-500">
                        {stu.category} {stu.rteFlag ? '• RTE 25%' : ''}
                      </p>
                    </td>
                    <td className="px-4 py-2.5">
                      <p className="font-medium text-slate-800">{stu.fatherName}</p>
                      <p className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <Phone className="h-3 w-3" /> +91 {stu.fatherMobile}
                      </p>
                    </td>
                    <td className="px-4 py-2.5 text-right font-bold text-rose-700">
                      ₹{fee.pendingDues.toLocaleString('en-IN')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
