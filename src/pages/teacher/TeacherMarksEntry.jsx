import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { calculateGrade } from '../../utils/formatters';

export default function TeacherMarksEntry() {
  const { data, currentUser, saveExamMarksBatch } = useSchool();
  const teacher = data.staff.find((s) => s.id === (currentUser?.staffId || 'STF-002')) || data.staff[1];

  const [examId, setExamId] = useState('EXM-02');
  const [selectedClass, setSelectedClass] = useState('Class 10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [selectedSubject, setSelectedSubject] = useState(teacher.subjects[0] || 'Science');

  const classSubjects = data.subjects.filter((sub) => sub.classes.includes(selectedClass));
  const subObj = classSubjects.find((s) => s.name === selectedSubject) || classSubjects[0];

  const students = data.students.filter(
    (s) => s.status === 'Active' && s.className === selectedClass && s.section === selectedSection
  );

  const [draft, setDraft] = useState({});
  useEffect(() => {
    const map = {};
    const effectiveSub = subObj?.name || selectedSubject;
    students.forEach((stu) => {
      const key = `${examId}::${stu.id}::${effectiveSub}`;
      map[stu.id] = data.examMarks[key] || { theory: 0, practical: 0 };
    });
    setDraft(map);
  }, [examId, selectedClass, selectedSection, selectedSubject, subObj?.name, data.examMarks]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Exam Marks Entry</h1>
        <p className="text-sm text-slate-500">
          Enter Theory & Practical / Internal assessment marks for your classes
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
        <select
          value={examId}
          onChange={(e) => setExamId(e.target.value)}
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
        <select
          value={subObj?.name || selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
        >
          {classSubjects.map((sub) => (
            <option key={sub.id} value={sub.name}>
              {sub.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {students.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No active students in {selectedClass}-{selectedSection}. Try Class 10-A, Class 6-B, or Class 12-A.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Roll / SR No</th>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3 text-center">Theory (Max {subObj?.theoryMax || 70})</th>
                <th className="px-4 py-3 text-center">Practical (Max {subObj?.practicalMax || 30})</th>
                <th className="px-4 py-3 text-center">Total</th>
                <th className="px-4 py-3 text-center">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((stu) => {
                const m = draft[stu.id] || { theory: 0, practical: 0 };
                const total = Number(m.theory || 0) + Number(m.practical || 0);
                const max = Number(subObj?.theoryMax || 70) + Number(subObj?.practicalMax || 30);
                const { grade } = calculateGrade(max > 0 ? (total / max) * 100 : 0);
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
                        max={subObj?.theoryMax || 70}
                        value={m.theory}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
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
                        max={subObj?.practicalMax || 30}
                        value={m.practical}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            [stu.id]: { ...m, practical: Number(e.target.value) },
                          })
                        }
                        className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-center text-xs font-bold"
                      />
                    </td>
                    <td className="px-4 py-3 text-center font-extrabold">{total}</td>
                    <td className="px-4 py-3 text-center font-bold text-orange-700">{grade}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {students.length > 0 && (
        <div className="flex justify-end">
          <button
            onClick={() => saveExamMarksBatch(examId, subObj?.name || selectedSubject, draft)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
          >
            <Save className="h-4 w-4" /> Save Marks
          </button>
        </div>
      )}
    </div>
  );
}
