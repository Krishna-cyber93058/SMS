import React, { useState } from 'react';
import { CalendarClock, Send } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function TeacherLeaveTimetable() {
  const { data, currentUser, submitLeaveRequest } = useSchool();
  const teacherId = currentUser?.staffId || 'STF-002';
  const teacher = data.staff.find((s) => s.id === teacherId) || data.staff[1];

  const [leaveType, setLeaveType] = useState('CL (Casual Leave)');
  const [fromDate, setFromDate] = useState(getTodayISO());
  const [toDate, setToDate] = useState(getTodayISO());
  const [reason, setReason] = useState('');

  const myLeaves = data.leaveRequests.filter((l) => l.applicantId === teacherId);

  const activeBellKey = data.bellTimings.activeSeason === 'Summer' ? 'summer' : 'winter';
  const bellCfg = data.bellTimings[activeBellKey];
  const allPeriods = [...bellCfg.periods, ...bellCfg.afterLunchPeriods];

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    submitLeaveRequest({
      applicantType: 'Staff',
      applicantId: teacherId,
      applicantName: teacher.name,
      classOrDept: `${teacher.designation}${teacher.assignedClass ? ` (${teacher.assignedClass})` : ''}`,
      leaveType,
      fromDate,
      toDate,
      reason: reason.trim(),
    });
    setReason('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          My Leave Applications & Weekly Timetable
        </h1>
        <p className="text-sm text-slate-500">
          Apply for CL / SL / EL leave and view your assigned weekly periods ({bellCfg.label})
        </p>
      </div>

      {/* Leave Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleApplyLeave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h3 className="text-base font-bold text-slate-900">Apply for Leave</h3>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Leave Category</label>
            <select
              value={leaveType}
              onChange={(e) => setLeaveType(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              <option value="CL (Casual Leave)">CL (Casual Leave)</option>
              <option value="SL (Sick / Medical Leave)">SL (Sick / Medical Leave)</option>
              <option value="EL (Earned / Duty Leave)">EL (Earned / Duty Leave)</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700">From Date</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700">To Date</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Reason *</label>
            <textarea
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Explain reason for leave..."
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
          >
            <Send className="h-3.5 w-3.5" /> Submit Leave Request
          </button>
        </form>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="text-base font-bold text-slate-900">Leave Status History</h3>
          {myLeaves.length === 0 ? (
            <p className="text-xs text-slate-500">No leave requests filed yet.</p>
          ) : (
            myLeaves.map((lv) => (
              <div
                key={lv.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">
                    {lv.leaveType} ({formatDateIN(lv.fromDate)} – {formatDateIN(lv.toDate)})
                  </p>
                  <p className="text-slate-600">{lv.reason}</p>
                  {lv.remark && <p className="mt-0.5 text-[11px] text-slate-500">Remark: {lv.remark}</p>}
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold ${
                    lv.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : lv.status === 'Rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {lv.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Personal Weekly Timetable */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <CalendarClock className="h-5 w-5 text-orange-600" /> My Weekly Teaching Timetable
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="border border-slate-700 px-3 py-2">Day</th>
                {allPeriods.map((p) => (
                  <th key={p.period} className="border border-slate-700 px-2 py-2 text-center">
                    <div>P{p.period}</div>
                    <div className="text-[10px] font-normal text-slate-300">{p.time}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <tr key={day} className="even:bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2.5 font-bold text-slate-900">
                    {day}
                  </td>
                  {allPeriods.map((p) => {
                    let assigned = null;
                    Object.entries(data.timetable).forEach(([clsSec, weekObj]) => {
                      const slot = (weekObj[day] || []).find((s) => s.period === p.period);
                      if (slot && slot.teacherId === teacherId) {
                        assigned = { clsSec, subject: slot.subject };
                      }
                    });
                    return (
                      <td key={p.period} className="border border-slate-200 p-2 text-center">
                        {assigned ? (
                          <div className="rounded-lg bg-emerald-50 p-1.5">
                            <p className="font-bold text-emerald-900">{assigned.clsSec}</p>
                            <p className="text-[10px] text-emerald-700">{assigned.subject}</p>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400">Free</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
