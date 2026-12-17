import React, { useEffect, useState } from 'react';
import { CheckCheck, MessageSquare, Send } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { getTodayISO } from '../../utils/formatters';

export default function TeacherAttendance() {
  const { data, saveStudentAttendance } = useSchool();
  const [date, setDate] = useState(getTodayISO());
  const [selectedClass, setSelectedClass] = useState('Class 10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [sendSmsAlert, setSendSmsAlert] = useState(true);

  const students = data.students.filter(
    (s) => s.status === 'Active' && s.className === selectedClass && s.section === selectedSection
  );

  const [draft, setDraft] = useState({});
  useEffect(() => {
    const existing = data.studentAttendance[date] || {};
    const map = {};
    students.forEach((s) => {
      map[s.id] = existing[s.id] || 'Present';
    });
    setDraft(map);
  }, [date, selectedClass, selectedSection, data.studentAttendance]);

  const markAllPresent = () => {
    const map = {};
    students.forEach((s) => {
      map[s.id] = 'Present';
    });
    setDraft(map);
  };

  const absentCount = Object.values(draft).filter((v) => v === 'Absent').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Daily Student Attendance</h1>
          <p className="text-sm text-slate-500">
            Mark Present, Absent, Late or Half-Day with bulk actions & automated parent SMS alerts
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold"
          />
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
          >
            {data.classes.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={markAllPresent}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            <CheckCheck className="h-4 w-4" /> Mark All Present
          </button>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={sendSmsAlert}
              onChange={(e) => setSendSmsAlert(e.target.checked)}
              className="h-4 w-4 accent-orange-600"
            />
            Send Simulated Parent SMS for {absentCount} Absent Student(s)
          </label>
        </div>

        <button
          type="button"
          onClick={() => saveStudentAttendance(date, draft, sendSmsAlert)}
          disabled={students.length === 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-5 py-2 text-xs font-semibold text-white hover:bg-orange-700 disabled:opacity-40"
        >
          <Send className="h-3.5 w-3.5" /> Submit Attendance
        </button>
      </div>

      {/* Student Roll List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {students.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No students found in {selectedClass}-{selectedSection}. Try Class 10-A, Class 6-B, or Class 12-A.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Roll & SR No</th>
                <th className="px-4 py-3">Student Name & Father Mobile</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 text-xs">
                    <strong>Roll {stu.rollNo}</strong>
                    <p className="text-slate-400">{stu.srNo}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900">{stu.name}</p>
                    <p className="text-[11px] text-slate-500">Parent: +91 {stu.fatherMobile}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {['Present', 'Absent', 'Late', 'Half-Day'].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setDraft({ ...draft, [stu.id]: st })}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                            draft[stu.id] === st
                              ? st === 'Present'
                                ? 'bg-emerald-600 text-white'
                                : st === 'Absent'
                                ? 'bg-red-600 text-white'
                                : 'bg-amber-500 text-white'
                              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Simulated SMS Log */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <MessageSquare className="h-4 w-4 text-blue-600" /> Recent Absentee Parent SMS Dispatch Log
        </h3>
        <div className="mt-3 space-y-2">
          {(data.smsLogs || []).slice(0, 4).map((sms) => (
            <div key={sms.id} className="rounded-xl bg-slate-50 p-3 text-xs">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>To: {sms.recipient}</span>
                <span className="text-slate-400">{sms.date}</span>
              </div>
              <p className="mt-1 text-slate-600">{sms.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
