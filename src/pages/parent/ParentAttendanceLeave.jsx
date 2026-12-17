import React, { useState } from 'react';
import { Calendar, Send } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';
import ChildSelectorBar from './ChildSelectorBar';

export default function ParentAttendanceLeave() {
  const { data, selectedChildId, submitLeaveRequest } = useSchool();
  const child = data.students.find((s) => s.id === selectedChildId) || data.students[0];

  const [leaveType, setLeaveType] = useState('Medical / Sick Leave');
  const [fromDate, setFromDate] = useState(getTodayISO());
  const [toDate, setToDate] = useState(getTodayISO());
  const [reason, setReason] = useState('');

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthName = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOffset = new Date(year, month, 1).getDay();

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => {
    const d = i + 1;
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const weekday = new Date(year, month, d).getDay();
    const status = data.studentAttendance[iso]?.[child.id] || null;
    return { day: d, iso, weekday, status };
  });

  const childLeaves = data.leaveRequests.filter((l) => l.applicantId === child.id);

  const handleApply = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    submitLeaveRequest({
      applicantType: 'Student',
      applicantId: child.id,
      applicantName: child.name,
      classOrDept: `${child.className}-${child.section}`,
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
          Monthly Attendance & Leave Application
        </h1>
        <p className="text-sm text-slate-500">
          View daily attendance calendar and submit leave applications to the Class Teacher
        </p>
      </div>

      <ChildSelectorBar />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Monthly Attendance Calendar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Calendar className="h-5 w-5 text-orange-600" /> {monthName} — {child.name}
            </h3>
            <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800">Present</span>
              <span className="rounded bg-red-100 px-2 py-0.5 text-red-800">Absent</span>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-800">Late / Half</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-slate-500">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1.5 text-xs">
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {daysArray.map((cell) => {
              let bg = 'border-slate-200 bg-white text-slate-700';
              if (cell.weekday === 0) bg = 'border-slate-100 bg-slate-50 text-slate-400';
              if (cell.status === 'Present') bg = 'border-emerald-300 bg-emerald-100 text-emerald-900 font-bold';
              if (cell.status === 'Absent') bg = 'border-red-300 bg-red-100 text-red-900 font-bold';
              if (cell.status === 'Late' || cell.status === 'Half-Day')
                bg = 'border-amber-300 bg-amber-100 text-amber-900 font-bold';

              return (
                <div
                  key={cell.iso}
                  title={cell.status || (cell.weekday === 0 ? 'Sunday' : 'No record')}
                  className={`flex h-11 flex-col items-center justify-center rounded-xl border ${bg}`}
                >
                  <span>{cell.day}</span>
                  {cell.status && (
                    <span className="text-[9px] uppercase">{cell.status.slice(0, 1)}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Apply Leave Form & History */}
        <div className="space-y-5 lg:col-span-5">
          <form
            onSubmit={handleApply}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-base font-bold text-slate-900">
              Apply Leave for {child.name}
            </h3>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Leave Type</label>
              <select
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                <option value="Medical / Sick Leave">Medical / Sick Leave</option>
                <option value="Family Function">Family Function</option>
                <option value="Urgent Personal Work">Urgent Personal Work</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700">From</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700">To</label>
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
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Write application reason for Class Teacher..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Send className="h-3.5 w-3.5" /> Submit Application
            </button>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900">Submitted Leave Applications</h4>
            <div className="mt-3 space-y-2">
              {childLeaves.length === 0 ? (
                <p className="text-xs text-slate-400">No leave requests for {child.name}.</p>
              ) : (
                childLeaves.map((lv) => (
                  <div
                    key={lv.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{lv.leaveType}</p>
                      <p className="text-slate-500">
                        {formatDateIN(lv.fromDate)} – {formatDateIN(lv.toDate)}
                      </p>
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
        </div>
      </div>
    </div>
  );
}
