import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Lock,
  Plus,
  Printer,
  Unlock,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';
import AdmitCardPrint from '../../components/printable/AdmitCardPrint';

export default function ExamInchargePortal() {
  const {
    data,
    toggleExamLock,
    updateExamStatus,
    saveDateSheet,
    saveSeatingPlan,
  } = useSchool();

  const [tab, setTab] = useState('control');
  const [selectedExamId, setSelectedExamId] = useState('EXM-03');
  const [admitStudent, setAdmitStudent] = useState(null);

  const [dsForm, setDsForm] = useState({
    className: 'Class 10',
    subject: 'Social Science',
    examDate: '2026-01-23',
    shift: 'Morning (09:00 AM – 12:15 PM)',
    maxMarks: 100,
  });

  const [seatForm, setSeatForm] = useState({
    roomNo: '',
    classSection: 'Class 10-A',
    rollRange: 'Roll 1 – 20',
    capacity: 24,
    invigilatorId: 'STF-003',
  });

  const selectedExam = data.exams.find((e) => e.id === selectedExamId) || data.exams[0];
  const examDateSheet = (data.examDateSheets || []).filter((d) => d.examId === selectedExamId);
  const examSeating = (data.seatingPlans || []).filter((s) => s.examId === selectedExamId);

  const handleAddDateSheet = (e) => {
    e.preventDefault();
    saveDateSheet({ ...dsForm, examId: selectedExamId, maxMarks: Number(dsForm.maxMarks) });
  };

  const handleAddSeating = (e) => {
    e.preventDefault();
    if (!seatForm.roomNo.trim()) return;
    saveSeatingPlan({ ...seatForm, examId: selectedExamId, capacity: Number(seatForm.capacity) });
    setSeatForm({ ...seatForm, roomNo: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Examination Cell (Pariksha Prabhari)
          </h1>
          <p className="text-sm text-slate-500">
            Date Sheet Builder, Room Seating & Invigilation Duty, Admit Cards, Marks Lock & Result Publishing
          </p>
        </div>
        <Link
          to="/exam-cell/marks"
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
        >
          <Award className="h-4 w-4" /> Open Marks Tabulation & Marksheets
        </Link>
      </div>

      {/* Exam Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-600">Active Examination Cycle:</span>
          <select
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-900"
          >
            {data.exams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name} ({ex.status})
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => toggleExamLock(selectedExamId)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
              selectedExam.marksLocked
                ? 'bg-red-100 text-red-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {selectedExam.marksLocked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
            {selectedExam.marksLocked ? 'Marks Locked (Click to Unlock)' : 'Marks Unlocked (Click to Lock)'}
          </button>
          <button
            onClick={() =>
              updateExamStatus(
                selectedExamId,
                selectedExam.status === 'Published' ? 'Ongoing' : 'Published'
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {selectedExam.status === 'Published' ? 'Unpublish Result' : 'Publish Result to Parents'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'control', label: `Date Sheet (${examDateSheet.length})`, icon: Calendar },
          { id: 'seating', label: `Seating & Invigilation (${examSeating.length})`, icon: ClipboardList },
          { id: 'admit', label: 'Admit Cards Generator', icon: Printer },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
                tab === t.id ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'control' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleAddDateSheet} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
            <h3 className="text-base font-bold text-slate-900">Add Date Sheet Slot</h3>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Class</label>
              <select
                value={dsForm.className}
                onChange={(e) => setDsForm({ ...dsForm, className: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                {data.classes.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Subject</label>
              <select
                value={dsForm.subject}
                onChange={(e) => setDsForm({ ...dsForm, subject: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                {data.subjects.map((s) => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Exam Date</label>
              <input
                type="date"
                value={dsForm.examDate}
                onChange={(e) => setDsForm({ ...dsForm, examDate: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Shift Timing</label>
              <input
                value={dsForm.shift}
                onChange={(e) => setDsForm({ ...dsForm, shift: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> Add to Date Sheet
            </button>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
            <h3 className="mb-3 text-base font-bold text-slate-900">
              Examination Date Sheet — {selectedExam.name}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">Date</th>
                    <th className="px-4 py-2.5">Class</th>
                    <th className="px-4 py-2.5">Subject</th>
                    <th className="px-4 py-2.5">Shift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {examDateSheet.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-2.5 font-semibold">{formatDateIN(row.examDate)}</td>
                      <td className="px-4 py-2.5 font-bold">{row.className}</td>
                      <td className="px-4 py-2.5 text-orange-700 font-semibold">{row.subject}</td>
                      <td className="px-4 py-2.5 text-slate-600">{row.shift}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'seating' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleAddSeating} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
            <h3 className="text-base font-bold text-slate-900">Allot Room & Invigilator</h3>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Room / Hall *</label>
              <input
                required
                value={seatForm.roomNo}
                onChange={(e) => setSeatForm({ ...seatForm, roomNo: e.target.value })}
                placeholder="Room 105 / Hall B"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Class & Section</label>
              <input
                value={seatForm.classSection}
                onChange={(e) => setSeatForm({ ...seatForm, classSection: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Roll Number Range</label>
              <input
                value={seatForm.rollRange}
                onChange={(e) => setSeatForm({ ...seatForm, rollRange: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Invigilator Teacher</label>
              <select
                value={seatForm.invigilatorId}
                onChange={(e) => setSeatForm({ ...seatForm, invigilatorId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                {data.staff
                  .filter((st) => st.roleCategory === 'Teaching')
                  .map((st) => (
                    <option key={st.id} value={st.id}>{st.name}</option>
                  ))}
              </select>
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> Save Room Allotment
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
            <h3 className="text-base font-bold text-slate-900">Room Seating & Invigilation Duty</h3>
            {examSeating.map((sp) => {
              const inv = data.staff.find((s) => s.id === sp.invigilatorId);
              return (
                <div key={sp.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">
                      {sp.roomNo} — {sp.classSection} ({sp.rollRange})
                    </p>
                    <p className="text-slate-500">
                      Invigilator: <strong>{inv?.name || sp.invigilatorId}</strong> • Seats: {sp.capacity}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                    Allotted
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'admit' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">SR No / PEN</th>
                  <th className="px-4 py-3">Class & Roll</th>
                  <th className="px-4 py-3 text-right">Admit Card</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.students
                  .filter((s) => s.status === 'Active')
                  .map((stu) => (
                    <tr key={stu.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-bold text-slate-900">{stu.name}</td>
                      <td className="px-4 py-3 font-mono">{stu.srNo} • {stu.pen}</td>
                      <td className="px-4 py-3">{stu.className}-{stu.section} (Roll {stu.rollNo})</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setAdmitStudent(stu)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
                        >
                          <Printer className="h-3.5 w-3.5" /> Print Admit Card
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {admitStudent && (
        <AdmitCardPrint
          student={admitStudent}
          exam={selectedExam}
          dateSheet={(data.examDateSheets || []).filter(
            (d) => d.examId === selectedExamId && d.className === admitStudent.className
          )}
          seating={(data.seatingPlans || []).find(
            (sp) => sp.examId === selectedExamId && sp.classSection.includes(admitStudent.className)
          )}
          onClose={() => setAdmitStudent(null)}
        />
      )}
    </div>
  );
}
