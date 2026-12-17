import React, { useState } from 'react';
import { BookOpen, Plus, Trash2, Calendar } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getDaysAgoISO } from '../../utils/formatters';

export default function TeacherHomework() {
  const { data, currentUser, saveHomework, deleteHomework } = useSchool();
  const teacherName = currentUser?.name || 'Shri Rajesh Kumar Sharma';
  const teacherId = currentUser?.staffId || 'STF-002';

  const [className, setClassName] = useState('Class 10');
  const [section, setSection] = useState('A');
  const [subject, setSubject] = useState('Science');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(getDaysAgoISO(-2));
  const [attachmentLabel, setAttachmentLabel] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    saveHomework({
      className,
      section,
      subject,
      teacherId,
      teacherName,
      title: title.trim(),
      description: description.trim(),
      dueDate,
      attachmentLabel: attachmentLabel.trim(),
    });
    setTitle('');
    setDescription('');
    setAttachmentLabel('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Homework & Assignments</h1>
        <p className="text-sm text-slate-500">
          Assign class-wise homework & practice worksheets visible immediately in Parent Portal
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Create Homework Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BookOpen className="h-4 w-4 text-orange-600" /> Assign New Homework
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700">Class</label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                {data.classes.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700">Section</label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              >
                {data.subjects.map((sub) => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="font-semibold text-slate-700">Assignment Title *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chapter 5 Periodic Classification Notes"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>

          <div className="text-xs">
            <label className="font-semibold text-slate-700">Instructions / Questions *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write instructions for students..."
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>

          <div className="text-xs">
            <label className="font-semibold text-slate-700">Attachment File Label (Optional)</label>
            <input
              value={attachmentLabel}
              onChange={(e) => setAttachmentLabel(e.target.value)}
              placeholder="e.g. Worksheet_Ch5.pdf"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
          >
            <Plus className="h-4 w-4" /> Publish Homework
          </button>
        </form>

        {/* Homework List */}
        <div className="space-y-3 lg:col-span-7">
          {data.homework.map((hw) => (
            <div key={hw.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-slate-900 px-2 py-0.5 font-bold text-white">
                      {hw.className}-{hw.section}
                    </span>
                    <span className="rounded bg-orange-100 px-2 py-0.5 font-bold text-orange-800">
                      {hw.subject}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" /> Due: {formatDateIN(hw.dueDate)}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-slate-900">{hw.title}</h4>
                </div>
                <button
                  onClick={() => deleteHomework(hw.id)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-600">{hw.description}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                <span>Assigned by {hw.teacherName}</span>
                <span>Completed by {hw.completedByStudentIds?.length || 0} student(s)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
