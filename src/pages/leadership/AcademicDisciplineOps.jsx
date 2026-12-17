import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Plus, ShieldAlert } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';

export default function AcademicDisciplineOps() {
  const { data, currentUser, addDisciplineLog, resolveDisciplineLog, updateSyllabusProgress } = useSchool();

  const [studentId, setStudentId] = useState(data.students[0]?.id || '');
  const [type, setType] = useState('Late Arrival');
  const [note, setNote] = useState('');

  const handleAddDiscipline = (e) => {
    e.preventDefault();
    const stu = data.students.find((s) => s.id === studentId);
    if (!stu || !note.trim()) return;
    addDisciplineLog({
      studentId: stu.id,
      studentName: stu.name,
      classSection: `${stu.className}-${stu.section}`,
      type,
      note: note.trim(),
      reportedBy: `${currentUser?.name || 'Vice Principal'} (${currentUser?.label || 'Vice Principal'})`,
    });
    setNote('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Syllabus Monitoring & Student Discipline Register
        </h1>
        <p className="text-sm text-slate-500">
          Track chapter-wise syllabus completion across classes and maintain discipline/late arrival records
        </p>
      </div>

      {/* Discipline Form + Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAddDiscipline}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <ShieldAlert className="h-5 w-5 text-rose-600" /> Record Discipline / Late Remark
          </h3>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Student</label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              {data.students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.className}-{s.section})
                </option>
              ))}
            </select>
          </div>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Incident Category</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              <option value="Late Arrival">Late Arrival</option>
              <option value="Uniform Advisory">Uniform Advisory</option>
              <option value="Classroom Conduct">Classroom Conduct</option>
              <option value="Appreciation / Merit">Appreciation / Merit</option>
            </select>
          </div>
          <div className="text-xs">
            <label className="font-semibold text-slate-700">Observation & Action *</label>
            <textarea
              required
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter details and whether parent was informed..."
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" /> Save Discipline Record
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="text-base font-bold text-slate-900">Campus Discipline Register</h3>
          <div className="mt-3 space-y-2.5">
            {(data.disciplineLogs || []).map((d) => (
              <div key={d.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    {d.studentName} ({d.classSection}) •{' '}
                    <span className="text-orange-700">{d.type}</span>
                  </p>
                  <p className="text-slate-600">{d.note}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    {formatDateIN(d.date)} • Reported by {d.reportedBy}
                  </p>
                </div>
                {d.status === 'Resolved' ? (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                    Resolved
                  </span>
                ) : (
                  <button
                    onClick={() => resolveDisciplineLog(d.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mark Resolved
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Syllabus Progress Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <BookOpen className="h-5 w-5 text-orange-600" /> Subject-Wise Syllabus Completion
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Class & Subject</th>
                <th className="px-4 py-2.5">Teacher</th>
                <th className="px-4 py-2.5">Current Chapter / Topic</th>
                <th className="px-4 py-2.5 text-center">Chapters Done</th>
                <th className="px-4 py-2.5 text-right">Quick Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data.syllabusProgress || []).map((sy) => {
                const t = data.staff.find((s) => s.id === sy.teacherId);
                return (
                  <tr key={sy.id}>
                    <td className="px-4 py-3 font-bold text-slate-900">
                      {sy.className} • {sy.subject}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{t?.name || sy.teacherId}</td>
                    <td className="px-4 py-3 text-slate-700">{sy.currentTopic}</td>
                    <td className="px-4 py-3 text-center font-bold">
                      {sy.completedChapters} / {sy.totalChapters}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() =>
                          updateSyllabusProgress(
                            sy.id,
                            Math.min(sy.totalChapters, sy.completedChapters + 1),
                            sy.currentTopic
                          )
                        }
                        className="rounded-lg border border-slate-200 px-3 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        +1 Chapter Done
                      </button>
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
