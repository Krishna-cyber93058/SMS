import React, { useEffect, useState } from 'react';
import { Award, ClipboardList, FileSpreadsheet, Plus, Printer, Save } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { calculateDivision, calculateGrade, formatDateIN } from '../../utils/formatters';
import ReportCardPrint from '../../components/printable/ReportCardPrint';

export default function ExaminationMarks() {
  const { data, saveExam, saveExamMarksBatch } = useSchool();

  const [tab, setTab] = useState('marks');
  const [selectedExamId, setSelectedExamId] = useState('EXM-02');
  const [selectedClass, setSelectedClass] = useState('Class 10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [selectedSubject, setSelectedSubject] = useState('Science');
  const [printStudent, setPrintStudent] = useState(null);

  // New exam form
  const [newExamName, setNewExamName] = useState('');
  const [newExamDate, setNewExamDate] = useState('2026-02-10');

  const classSubjects = data.subjects.filter((sub) => sub.classes.includes(selectedClass));
  const currentSubObj = classSubjects.find((s) => s.name === selectedSubject) || classSubjects[0];

  const classStudents = data.students.filter(
    (s) => s.status === 'Active' && s.className === selectedClass && s.section === selectedSection
  );

  const [marksDraft, setMarksDraft] = useState({});
  useEffect(() => {
    const map = {};
    const effectiveSub = currentSubObj?.name || selectedSubject;
    classStudents.forEach((stu) => {
      const key = `${selectedExamId}::${stu.id}::${effectiveSub}`;
      map[stu.id] = data.examMarks[key] || { theory: 0, practical: 0 };
    });
    setMarksDraft(map);
  }, [selectedExamId, selectedClass, selectedSection, selectedSubject, currentSubObj?.name, data.examMarks]);

  const selectedExam = data.exams.find((e) => e.id === selectedExamId) || data.exams[0];

  const handleCreateExam = (e) => {
    e.preventDefault();
    if (!newExamName.trim()) return;
    saveExam({
      name: newExamName.trim(),
      session: data.activeSession,
      startDate: newExamDate,
      endDate: newExamDate,
      weightagePercent: 20,
      status: 'Scheduled',
    });
    setNewExamName('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Examinations, Marks Entry & Printable Report Cards
        </h1>
        <p className="text-sm text-slate-500">
          UT-1, Half-Yearly (Ardhvaarshik), Pre-Board & Annual exams with UP Board / CBSE Division & Grade calculation
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setTab('marks')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'marks'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <ClipboardList className="h-4 w-4" /> Marks Entry Grid
        </button>
        <button
          onClick={() => setTab('results')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'results'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <Award className="h-4 w-4" /> Result Sheet & Marksheets
        </button>
        <button
          onClick={() => setTab('setup')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'setup'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <FileSpreadsheet className="h-4 w-4" /> Exam Setup
        </button>
      </div>

      {/* Shared Exam/Class Selector */}
      {tab !== 'setup' && (
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
          <select
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
          >
            {data.exams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name}
              </option>
            ))}
          </select>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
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
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
          >
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
          {tab === 'marks' && (
            <select
              value={currentSubObj?.name || selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
            >
              {classSubjects.map((sub) => (
                <option key={sub.id} value={sub.name}>
                  {sub.name} (Th:{sub.theoryMax} + Pr:{sub.practicalMax})
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* TAB 1: MARKS ENTRY GRID */}
      {tab === 'marks' && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {classStudents.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">
                No active students in {selectedClass}-{selectedSection}. Try Class 10-A, Class 6-B, or Class 12-A.
              </p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Roll / SR No</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3 text-center">
                      Theory (Max {currentSubObj?.theoryMax || 70})
                    </th>
                    <th className="px-4 py-3 text-center">
                      Practical (Max {currentSubObj?.practicalMax || 30})
                    </th>
                    <th className="px-4 py-3 text-center">Total (100)</th>
                    <th className="px-4 py-3 text-center">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {classStudents.map((stu) => {
                    const m = marksDraft[stu.id] || { theory: 0, practical: 0 };
                    const total = Number(m.theory || 0) + Number(m.practical || 0);
                    const max =
                      Number(currentSubObj?.theoryMax || 70) +
                      Number(currentSubObj?.practicalMax || 30);
                    const pct = max > 0 ? (total / max) * 100 : 0;
                    const { grade } = calculateGrade(pct);
                    return (
                      <tr key={stu.id}>
                        <td className="px-5 py-3 text-xs">
                          <strong>Roll {stu.rollNo}</strong>
                          <p className="text-slate-400">{stu.srNo}</p>
                        </td>
                        <td className="px-4 py-3 font-semibold text-slate-900">{stu.name}</td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            min={0}
                            max={currentSubObj?.theoryMax || 70}
                            value={m.theory}
                            onChange={(e) =>
                              setMarksDraft({
                                ...marksDraft,
                                [stu.id]: { ...m, theory: Number(e.target.value) },
                              })
                            }
                            className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-center text-xs font-bold"
                          />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            min={0}
                            max={currentSubObj?.practicalMax || 30}
                            value={m.practical}
                            onChange={(e) =>
                              setMarksDraft({
                                ...marksDraft,
                                [stu.id]: { ...m, practical: Number(e.target.value) },
                              })
                            }
                            className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-center text-xs font-bold"
                          />
                        </td>
                        <td className="px-4 py-3 text-center font-extrabold text-slate-900">
                          {total}
                        </td>
                        <td className="px-4 py-3 text-center font-bold text-orange-700">{grade}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          {classStudents.length > 0 && (
            <div className="flex justify-end">
              <button
                onClick={() =>
                  saveExamMarksBatch(
                    selectedExamId,
                    currentSubObj?.name || selectedSubject,
                    marksDraft
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
              >
                <Save className="h-4 w-4" /> Save {currentSubObj?.name} Marks
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: RESULT SHEET & REPORT CARDS */}
      {tab === 'results' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {classStudents.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">
              No active students in {selectedClass}-{selectedSection}.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Roll & Student</th>
                  <th className="px-4 py-3 text-center">Subjects Evaluated</th>
                  <th className="px-4 py-3 text-center">Marks Obtained</th>
                  <th className="px-4 py-3 text-center">Percentage</th>
                  <th className="px-4 py-3">Division</th>
                  <th className="px-4 py-3 text-right">Report Card</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {classStudents.map((stu) => {
                  const relevantSubs = classSubjects.slice(0, 6);
                  let maxSum = 0;
                  let obtSum = 0;
                  relevantSubs.forEach((sub) => {
                    const entry = data.examMarks[`${selectedExamId}::${stu.id}::${sub.name}`];
                    maxSum += Number(sub.theoryMax) + Number(sub.practicalMax);
                    if (entry) {
                      obtSum += Number(entry.theory || 0) + Number(entry.practical || 0);
                    }
                  });
                  const pct = maxSum > 0 ? (obtSum / maxSum) * 100 : 0;
                  return (
                    <tr key={stu.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3">
                        <p className="font-bold text-slate-900">
                          {stu.rollNo}. {stu.name}
                        </p>
                        <p className="text-xs text-slate-500">SR: {stu.srNo}</p>
                      </td>
                      <td className="px-4 py-3 text-center text-xs">{relevantSubs.length}</td>
                      <td className="px-4 py-3 text-center font-bold">
                        {obtSum} / {maxSum}
                      </td>
                      <td className="px-4 py-3 text-center font-extrabold text-orange-700">
                        {pct.toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        {calculateDivision(pct)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setPrintStudent(stu)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          <Printer className="h-3.5 w-3.5" /> Report Card
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* TAB 3: EXAM SETUP */}
      {tab === 'setup' && (
        <div className="space-y-5">
          <form
            onSubmit={handleCreateExam}
            className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-600">Exam Title *</label>
              <input
                required
                value={newExamName}
                onChange={(e) => setNewExamName(e.target.value)}
                placeholder="e.g. Unit Test - 2 (UT-2)"
                className="mt-1 w-64 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">Start Date</label>
              <input
                type="date"
                value={newExamDate}
                onChange={(e) => setNewExamDate(e.target.value)}
                className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Plus className="h-4 w-4" /> Add Exam
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.exams.map((ex) => (
              <div key={ex.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">{ex.name}</h3>
                  <select
                    value={ex.status}
                    onChange={(e) => saveExam({ ...ex, status: e.target.value })}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {formatDateIN(ex.startDate)} – {formatDateIN(ex.endDate)} • Weightage:{' '}
                  {ex.weightagePercent}%
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Printable Report Card */}
      {printStudent && (
        <ReportCardPrint
          student={printStudent}
          exam={selectedExam}
          subjects={classSubjects.slice(0, 6)}
          examMarks={data.examMarks}
          session={data.activeSession}
          onClose={() => setPrintStudent(null)}
        />
      )}
    </div>
  );
}
