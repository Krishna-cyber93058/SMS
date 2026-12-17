import React, { useState } from 'react';
import { Bell, CheckCircle2, ClipboardCheck, Clock, Send } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';

export default function PeonPortal() {
  const {
    data,
    currentUser,
    updatePeonTaskStatus,
    togglePeonChecklist,
    submitLeaveRequest,
  } = useSchool();

  const [leaveReason, setLeaveReason] = useState('');
  const [leaveDate, setLeaveDate] = useState(getTodayISO());

  const activeKey = data.bellTimings.activeSeason === 'Summer' ? 'summer' : 'winter';
  const bellCfg = data.bellTimings[activeKey];
  const staffId = currentUser?.staffId || 'STF-017';
  const myLeaves = data.leaveRequests.filter((l) => l.applicantId === staffId);

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!leaveReason.trim()) return;
    submitLeaveRequest({
      applicantType: 'Staff',
      applicantId: staffId,
      applicantName: currentUser?.name || 'Shri Ramu Prasad',
      classOrDept: 'Support Staff (Peon)',
      leaveType: 'CL (Casual Leave)',
      fromDate: leaveDate,
      toDate: leaveDate,
      reason: leaveReason.trim(),
    });
    setLeaveReason('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Peon & Support Staff Duty Board (Chaprasi)
        </h1>
        <p className="text-sm text-slate-500">
          Bell Ringing Schedule ({bellCfg.label}), Assigned Circular/Dak Delivery Tasks & Campus Readiness Checklist
        </p>
      </div>

      {/* Tasks & Checklist */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <ClipboardCheck className="h-5 w-5 text-orange-600" /> Assigned Circular & Dak Tasks
          </h3>
          {(data.peonTasks || []).map((t) => (
            <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                      t.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {t.priority}
                  </span>
                  <span className="font-semibold text-slate-500">Due: {t.dueTime}</span>
                </div>
                <p className="mt-1 font-bold text-slate-900">{t.title}</p>
                <p className="text-slate-500">
                  From: {t.assignedBy} • Location: {t.location}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {t.status !== 'In Progress' && t.status !== 'Completed' && (
                  <button
                    onClick={() => updatePeonTaskStatus(t.id, 'In Progress')}
                    className="rounded-lg bg-amber-600 px-3 py-1.5 font-semibold text-white"
                  >
                    Start
                  </button>
                )}
                {t.status !== 'Completed' ? (
                  <button
                    onClick={() => updatePeonTaskStatus(t.id, 'Completed')}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mark Delivered
                  </button>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                    Completed
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-5">
          {/* Campus Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
              <Bell className="h-5 w-5 text-blue-600" /> Daily Campus Readiness Checklist
            </h3>
            <div className="space-y-2">
              {(data.peonChecklist || []).map((chk) => (
                <label
                  key={chk.id}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={chk.done}
                    onChange={() => togglePeonChecklist(chk.id)}
                    className="h-4 w-4 rounded accent-emerald-600"
                  />
                  <span className={chk.done ? 'line-through text-slate-400' : 'font-semibold text-slate-800'}>
                    {chk.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Quick Leave */}
          <form onSubmit={handleApplyLeave} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">Apply for Leave ({myLeaves.length} filed)</h3>
            <input
              type="date"
              value={leaveDate}
              onChange={(e) => setLeaveDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Reason for leave..."
              value={leaveReason}
              onChange={(e) => setLeaveReason(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
              <Send className="h-3.5 w-3.5" /> Submit Leave Request
            </button>
          </form>
        </div>
      </div>

      {/* Bell Ringing Schedule */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <Clock className="h-5 w-5 text-orange-600" /> School Bell Ringing Schedule — {bellCfg.label}
        </h3>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 text-xs">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
            <p className="font-bold text-amber-900">Morning Assembly</p>
            <p className="mt-0.5 text-amber-700">{bellCfg.assembly}</p>
          </div>
          {bellCfg.periods.map((p) => (
            <div key={p.period} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Period {p.period}</p>
              <p className="mt-0.5 text-slate-600">{p.time}</p>
            </div>
          ))}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
            <p className="font-bold text-emerald-900">Lunch Break</p>
            <p className="mt-0.5 text-emerald-700">{bellCfg.lunch}</p>
          </div>
          {bellCfg.afterLunchPeriods.map((p) => (
            <div key={p.period} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="font-bold text-slate-900">Period {p.period}</p>
              <p className="mt-0.5 text-slate-600">{p.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
