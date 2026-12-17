import React, { useState } from 'react';
import { Award, BookOpen, CheckCircle2, Printer } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { calculateDivision, formatDateIN } from '../../utils/formatters';
import ChildSelectorBar from './ChildSelectorBar';
import ReportCardPrint from '../../components/printable/ReportCardPrint';

export default function ParentAcademics() {
  const { data, selectedChildId, toggleHomeworkDone } = useSchool();
  const child = data.students.find((s) => s.id === selectedChildId) || data.students[0];
  const [printExam, setPrintExam] = useState(null);

  const childSubjects = data.subjects
    .filter((sub) => sub.classes.includes(child.className))
    .slice(0, 6);

  const childHomework = data.homework.filter(
    (h) => h.className === child.className && h.section === child.section
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Report Cards & Daily Homework</h1>
        <p className="text-sm text-slate-500">
          View/print official UP Board / CBSE marksheets and track subject-wise assignments
        </p>
      </div>

      <ChildSelectorBar />

      {/* Exam Report Cards */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Award className="h-5 w-5 text-orange-600" /> Examination Results — {child.name}
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.exams
            .filter((ex) => ex.status === 'Published')
            .map((ex) => {
              let maxSum = 0;
              let obtSum = 0;
              childSubjects.forEach((sub) => {
                const entry = data.examMarks[`${ex.id}::${child.id}::${sub.name}`];
                maxSum += Number(sub.theoryMax) + Number(sub.practicalMax);
                if (entry) {
                  obtSum += Number(entry.theory || 0) + Number(entry.practical || 0);
                }
              });
              const pct = maxSum > 0 ? (obtSum / maxSum) * 100 : 0;

              return (
                <div
                  key={ex.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{ex.name}</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Score: <strong>{obtSum}/{maxSum}</strong> ({pct.toFixed(1)}%)
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-700">
                      {obtSum > 0 ? calculateDivision(pct) : 'Marks awaited'}
                    </p>
                  </div>
                  <button
                    onClick={() => setPrintExam(ex)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Printer className="h-3.5 w-3.5" /> View / Print
                  </button>
                </div>
              );
            })}
        </div>
      </div>

      {/* Subject-wise Homework */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <BookOpen className="h-5 w-5 text-blue-600" /> Subject-Wise Homework (
          {child.className}-{child.section})
        </h3>
        <div className="mt-4 space-y-3">
          {childHomework.length === 0 ? (
            <p className="text-xs text-slate-500">No homework assigned for this class yet.</p>
          ) : (
            childHomework.map((hw) => {
              const isDone = (hw.completedByStudentIds || []).includes(child.id);
              return (
                <div
                  key={hw.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded bg-orange-100 px-2 py-0.5 font-bold text-orange-800">
                        {hw.subject}
                      </span>
                      <span className="text-slate-500">Due: {formatDateIN(hw.dueDate)}</span>
                      <span className="text-slate-400">• {hw.teacherName}</span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-slate-900">{hw.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{hw.description}</p>
                  </div>

                  <button
                    onClick={() => toggleHomeworkDone(hw.id, child.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isDone ? 'Completed' : 'Mark Done'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Library Books Issued */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          Library Books Issued — {child.name}
        </h3>
        <div className="mt-3 space-y-2">
          {(data.libraryIssues || []).filter((i) => i.borrowerId === child.id && i.status !== 'Returned').length === 0 ? (
            <p className="text-xs text-slate-500">No library books currently issued to {child.name}.</p>
          ) : (
            (data.libraryIssues || [])
              .filter((i) => i.borrowerId === child.id && i.status !== 'Returned')
              .map((iss) => {
                const book = (data.libraryBooks || []).find((b) => b.id === iss.bookId);
                return (
                  <div key={iss.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{book?.title || iss.bookId}</p>
                      <p className="text-slate-500">
                        Issued: {formatDateIN(iss.issueDate)} • Due: {formatDateIN(iss.dueDate)}
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                      {iss.status}
                    </span>
                  </div>
                );
              })
          )}
        </div>
      </div>

      {printExam && (
        <ReportCardPrint
          student={child}
          exam={printExam}
          subjects={childSubjects}
          examMarks={data.examMarks}
          session={data.activeSession}
          onClose={() => setPrintExam(null)}
        />
      )}
    </div>
  );
}
