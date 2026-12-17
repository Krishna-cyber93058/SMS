import React, { useState } from 'react';
import { AlertTriangle, Clock, Sun, Snowflake, CalendarClock, Save, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function TimetableMaster() {
  const { data, updateBellTimings, updateTimetableSlot } = useSchool();
  const [viewMode, setViewMode] = useState('class'); // 'class' | 'teacher' | 'bells'
  const [selectedClassSec, setSelectedClassSec] = useState('Class 10-A');
  const [selectedTeacherId, setSelectedTeacherId] = useState('STF-002');
  const [editingSlot, setEditingSlot] = useState(null); // { day, period, subject, teacherId }
  const [bellDraft, setBellDraft] = useState(data.bellTimings);

  const classSectionOptions = ['Class 10-A', 'Class 6-B', 'Class 12-A', 'Class 9-A'];
  const activeSeasonKey = bellDraft.activeSeason === 'Summer' ? 'summer' : 'winter';
  const currentBell = bellDraft[activeSeasonKey];

  const allPeriods = [...currentBell.periods, ...currentBell.afterLunchPeriods];

  // Clash check: is teacherId scheduled in any OTHER class on day + period?
  const findClash = (teacherId, day, periodNum, currentClsSec) => {
    if (!teacherId) return null;
    for (const [clsSec, weekObj] of Object.entries(data.timetable)) {
      if (clsSec === currentClsSec) continue;
      const slot = (weekObj[day] || []).find((s) => s.period === periodNum);
      if (slot && slot.teacherId === teacherId) {
        return `${clsSec} (${slot.subject})`;
      }
    }
    return null;
  };

  const clashDetected = editingSlot
    ? findClash(editingSlot.teacherId, editingSlot.day, editingSlot.period, selectedClassSec)
    : null;

  const handleSaveSlot = (e) => {
    e.preventDefault();
    if (clashDetected) return;
    updateTimetableSlot(
      selectedClassSec,
      editingSlot.day,
      editingSlot.period,
      editingSlot.subject,
      editingSlot.teacherId
    );
    setEditingSlot(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Timetable & Bell Timings Master
          </h1>
          <p className="text-sm text-slate-500">
            Summer & Winter bell schedules, Class-wise & Teacher-wise views with live clash detection
          </p>
        </div>

        {/* Season Pill */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
          <button
            onClick={() => {
              const next = { ...bellDraft, activeSeason: 'Summer' };
              setBellDraft(next);
              updateBellTimings(next);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              bellDraft.activeSeason === 'Summer'
                ? 'bg-amber-500 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Sun className="h-3.5 w-3.5" /> Summer
          </button>
          <button
            onClick={() => {
              const next = { ...bellDraft, activeSeason: 'Winter' };
              setBellDraft(next);
              updateBellTimings(next);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              bellDraft.activeSeason === 'Winter'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Snowflake className="h-3.5 w-3.5" /> Winter
          </button>
        </div>
      </div>

      {/* View Mode Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setViewMode('class')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            viewMode === 'class'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <CalendarClock className="h-4 w-4" /> Class-Wise Timetable Builder
        </button>
        <button
          onClick={() => setViewMode('teacher')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            viewMode === 'teacher'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <CalendarClock className="h-4 w-4" /> Teacher-Wise Schedule
        </button>
        <button
          onClick={() => setViewMode('bells')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            viewMode === 'bells'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <Clock className="h-4 w-4" /> Summer & Winter Bell Timings
        </button>
      </div>

      {/* CLASS-WISE TIMETABLE */}
      {viewMode === 'class' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600">Select Class-Section:</span>
              <select
                value={selectedClassSec}
                onChange={(e) => setSelectedClassSec(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900"
              >
                {classSectionOptions.map((cs) => (
                  <option key={cs} value={cs}>
                    {cs}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-slate-500">
              Active Bell: <strong>{currentBell.label}</strong> • Click any period cell to assign
              or check teacher clashes
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[820px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="border border-slate-700 px-3 py-2.5">Day</th>
                  {allPeriods.map((p) => (
                    <th key={p.period} className="border border-slate-700 px-2.5 py-2.5 text-center">
                      <div>Period {p.period}</div>
                      <div className="text-[10px] font-normal text-slate-300">{p.time}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAYS.map((day) => {
                  const slots = data.timetable[selectedClassSec]?.[day] || [];
                  return (
                    <tr key={day} className="even:bg-slate-50">
                      <td className="border border-slate-200 px-3 py-3 font-bold text-slate-900">
                        {day}
                      </td>
                      {allPeriods.map((p) => {
                        const slot = slots.find((s) => s.period === p.period) || {
                          period: p.period,
                          subject: '',
                          teacherId: '',
                        };
                        const teacher = data.staff.find((st) => st.id === slot.teacherId);
                        return (
                          <td
                            key={p.period}
                            onClick={() =>
                              setEditingSlot({
                                day,
                                period: p.period,
                                subject: slot.subject,
                                teacherId: slot.teacherId,
                              })
                            }
                            className="cursor-pointer border border-slate-200 p-2 text-center transition hover:bg-orange-50"
                          >
                            {slot.subject ? (
                              <div>
                                <p className="font-bold text-slate-900">{slot.subject}</p>
                                <p className="mt-0.5 truncate text-[10px] text-slate-500">
                                  {teacher?.name.replace('Shri ', '').replace('Smt. ', '') || '—'}
                                </p>
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-400">+ Assign</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TEACHER-WISE TIMETABLE */}
      {viewMode === 'teacher' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="text-xs font-semibold text-slate-600">Select Faculty:</span>
            <select
              value={selectedTeacherId}
              onChange={(e) => setSelectedTeacherId(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900"
            >
              {data.staff
                .filter((st) => st.designation !== 'Principal')
                .map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} ({st.designation})
                  </option>
                ))}
            </select>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[780px] border-collapse text-left text-xs">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="border border-slate-700 px-3 py-2.5">Day</th>
                  {allPeriods.map((p) => (
                    <th key={p.period} className="border border-slate-700 px-2.5 py-2.5 text-center">
                      Period {p.period}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAYS.map((day) => (
                  <tr key={day} className="even:bg-slate-50">
                    <td className="border border-slate-200 px-3 py-3 font-bold text-slate-900">
                      {day}
                    </td>
                    {allPeriods.map((p) => {
                      let found = null;
                      Object.entries(data.timetable).forEach(([clsSec, weekObj]) => {
                        const slot = (weekObj[day] || []).find((s) => s.period === p.period);
                        if (slot && slot.teacherId === selectedTeacherId) {
                          found = { clsSec, subject: slot.subject };
                        }
                      });
                      return (
                        <td key={p.period} className="border border-slate-200 p-2 text-center">
                          {found ? (
                            <div className="rounded-lg bg-emerald-50 p-1.5">
                              <p className="font-bold text-emerald-900">{found.clsSec}</p>
                              <p className="text-[10px] text-emerald-700">{found.subject}</p>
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
      )}

      {/* BELL TIMINGS */}
      {viewMode === 'bells' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {['summer', 'winter'].map((seasonKey) => {
            const cfg = bellDraft[seasonKey];
            return (
              <div
                key={seasonKey}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                    {seasonKey === 'summer' ? (
                      <Sun className="h-5 w-5 text-amber-500" />
                    ) : (
                      <Snowflake className="h-5 w-5 text-sky-600" />
                    )}
                    {cfg.label}
                  </h3>
                  {bellDraft.activeSeason.toLowerCase() === seasonKey && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      Currently Active
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2">
                    <span className="font-bold text-orange-900">Morning Prayer / Assembly</span>
                    <input
                      value={cfg.assembly}
                      onChange={(e) =>
                        setBellDraft({
                          ...bellDraft,
                          [seasonKey]: { ...cfg, assembly: e.target.value },
                        })
                      }
                      className="rounded border border-orange-200 bg-white px-2 py-1 text-right font-semibold"
                    />
                  </div>
                  {cfg.periods.map((p, idx) => (
                    <div
                      key={p.period}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5"
                    >
                      <span className="font-semibold text-slate-700">Period {p.period}</span>
                      <input
                        value={p.time}
                        onChange={(e) => {
                          const updated = [...cfg.periods];
                          updated[idx] = { ...p, time: e.target.value };
                          setBellDraft({
                            ...bellDraft,
                            [seasonKey]: { ...cfg, periods: updated },
                          });
                        }}
                        className="rounded border border-slate-200 bg-white px-2 py-1 text-right font-medium"
                      />
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2">
                    <span className="font-bold text-emerald-900">Lunch / Recess Break</span>
                    <input
                      value={cfg.lunch}
                      onChange={(e) =>
                        setBellDraft({
                          ...bellDraft,
                          [seasonKey]: { ...cfg, lunch: e.target.value },
                        })
                      }
                      className="rounded border border-emerald-200 bg-white px-2 py-1 text-right font-semibold"
                    />
                  </div>
                  {cfg.afterLunchPeriods.map((p, idx) => (
                    <div
                      key={p.period}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5"
                    >
                      <span className="font-semibold text-slate-700">Period {p.period}</span>
                      <input
                        value={p.time}
                        onChange={(e) => {
                          const updated = [...cfg.afterLunchPeriods];
                          updated[idx] = { ...p, time: e.target.value };
                          setBellDraft({
                            ...bellDraft,
                            [seasonKey]: { ...cfg, afterLunchPeriods: updated },
                          });
                        }}
                        className="rounded border border-slate-200 bg-white px-2 py-1 text-right font-medium"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => updateBellTimings(bellDraft)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Save className="h-4 w-4" /> Save Bell Timings
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Timetable Slot Modal with Clash Detection */}
      {editingSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Assign Period — {selectedClassSec} ({editingSlot.day} • P{editingSlot.period})
              </h3>
              <button onClick={() => setEditingSlot(null)} className="text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlot} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700">Subject</label>
                <select
                  value={editingSlot.subject}
                  onChange={(e) => setEditingSlot({ ...editingSlot, subject: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                >
                  <option value="">-- Free / Activity --</option>
                  {data.subjects.map((sub) => (
                    <option key={sub.id} value={sub.name}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700">Teacher</label>
                <select
                  value={editingSlot.teacherId}
                  onChange={(e) => setEditingSlot({ ...editingSlot, teacherId: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                >
                  <option value="">-- Unassigned --</option>
                  {data.staff
                    .filter((st) => st.designation !== 'Principal')
                    .map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} ({st.subjects.join(', ')})
                      </option>
                    ))}
                </select>
              </div>

              {clashDetected && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p className="font-bold">Timetable Clash Detected!</p>
                    <p>
                      Selected teacher is already assigned to <strong>{clashDetected}</strong> on{' '}
                      {editingSlot.day} Period {editingSlot.period}.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSlot(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(clashDetected)}
                  className="rounded-xl bg-orange-600 px-4 py-2 font-semibold text-white hover:bg-orange-700 disabled:opacity-40"
                >
                  Save Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
