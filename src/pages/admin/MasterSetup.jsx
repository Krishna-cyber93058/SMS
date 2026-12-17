import React, { useState } from 'react';
import { Calendar, BookOpen, Layers, Award, Plus, CheckCircle2 } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export default function MasterSetup() {
  const { data, setActiveSession, addSession, saveClass, saveSubject, saveCategory } = useSchool();
  const [tab, setTab] = useState('classes');

  // New Session form
  const [newSessionName, setNewSessionName] = useState('');
  const [newSessionStart, setNewSessionStart] = useState('2027-04-01');
  const [newSessionEnd, setNewSessionEnd] = useState('2028-03-31');

  // New Subject form
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subTheory, setSubTheory] = useState(70);
  const [subPractical, setSubPractical] = useState(30);

  const handleAddSession = (e) => {
    e.preventDefault();
    if (!newSessionName.trim()) return;
    addSession({
      id: newSessionName.trim(),
      name: newSessionName.trim(),
      startDate: newSessionStart,
      endDate: newSessionEnd,
      isCurrent: false,
      status: 'Upcoming',
    });
    setNewSessionName('');
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!subName.trim() || !subCode.trim()) return;
    saveSubject({
      name: subName.trim(),
      code: subCode.trim().toUpperCase(),
      theoryMax: Number(subTheory),
      practicalMax: Number(subPractical),
      classes: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'],
    });
    setSubName('');
    setSubCode('');
  };

  const tabs = [
    { id: 'classes', label: 'Classes, Sections & Streams', icon: Layers },
    { id: 'subjects', label: 'Subjects Mapping', icon: BookOpen },
    { id: 'categories', label: 'Category & RTE 25% Quota', icon: Award },
    { id: 'sessions', label: 'Academic Sessions', icon: Calendar },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Master Data Setup</h1>
        <p className="text-sm text-slate-500">
          Configure UP Board / CBSE academic sessions, Nursery–Class 12 structure, Streams, Subjects & RTE Quotas
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Classes, Sections & Streams */}
      {tab === 'classes' && (
        <div className="space-y-6">
          {/* Streams Banner for Class 11-12 */}
          <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4">
            <h3 className="text-sm font-bold text-orange-900">
              Senior Secondary Streams (Class 11 & Class 12)
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {data.streams
                .filter((st) => st.id !== 'STR-NONE')
                .map((st) => (
                  <div key={st.id} className="rounded-xl border border-orange-200 bg-white p-3 text-xs">
                    <p className="font-bold text-slate-900">{st.name}</p>
                    <p className="text-[11px] text-slate-500">Code: {st.code}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Class</th>
                    <th className="px-4 py-3">Wing</th>
                    <th className="px-4 py-3">Sections</th>
                    <th className="px-4 py-3">Class Teacher (Section A)</th>
                    <th className="px-4 py-3 text-center">Toggle Section C</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.classes.map((cls) => {
                    const hasSecC = cls.sections.includes('C');
                    return (
                      <tr key={cls.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-bold text-slate-900">
                          {cls.name}
                          {cls.hasStreams && (
                            <span className="ml-2 rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700">
                              Streams
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">{cls.wing}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            {cls.sections.map((sec) => (
                              <span
                                key={sec}
                                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700"
                              >
                                {sec}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={cls.classTeacherMap?.A || ''}
                            onChange={(e) =>
                              saveClass({
                                ...cls,
                                classTeacherMap: { ...cls.classTeacherMap, A: e.target.value },
                              })
                            }
                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-700 focus:border-orange-500 focus:outline-none"
                          >
                            <option value="">-- Unassigned --</option>
                            {data.staff.map((st) => (
                              <option key={st.id} value={st.id}>
                                {st.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() =>
                              saveClass({
                                ...cls,
                                sections: hasSecC ? ['A', 'B'] : ['A', 'B', 'C'],
                              })
                            }
                            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              hasSecC
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {hasSecC ? 'Sec C Active' : '+ Add Sec C'}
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
      )}

      {/* TAB 2: Subjects Mapping */}
      {tab === 'subjects' && (
        <div className="space-y-5">
          <form
            onSubmit={handleAddSubject}
            className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-5"
          >
            <input
              required
              value={subName}
              onChange={(e) => setSubName(e.target.value)}
              placeholder="Subject Name (e.g. Geography)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs sm:col-span-2 focus:border-orange-500 focus:outline-none"
            />
            <input
              required
              value={subCode}
              onChange={(e) => setSubCode(e.target.value)}
              placeholder="Code (e.g. GEO-18)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-orange-500 focus:outline-none"
            />
            <div className="flex gap-2">
              <input
                type="number"
                value={subTheory}
                onChange={(e) => setSubTheory(e.target.value)}
                title="Theory Max Marks"
                className="w-1/2 rounded-xl border border-slate-200 px-2 py-2 text-xs"
              />
              <input
                type="number"
                value={subPractical}
                onChange={(e) => setSubPractical(e.target.value)}
                title="Practical Max Marks"
                className="w-1/2 rounded-xl border border-slate-200 px-2 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Plus className="h-4 w-4" /> Add Subject
            </button>
          </form>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3 text-center">Theory Max</th>
                  <th className="px-4 py-3 text-center">Practical / Int</th>
                  <th className="px-4 py-3">Applicable Classes / Stream</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.subjects.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-bold text-slate-900">{sub.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{sub.code}</td>
                    <td className="px-4 py-3 text-center font-semibold">{sub.theoryMax}</td>
                    <td className="px-4 py-3 text-center font-semibold">{sub.practicalMax}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {sub.stream ? `${sub.stream} (Class 11–12)` : `${sub.classes[0]} – ${sub.classes[sub.classes.length - 1]}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Category & Quota */}
      {tab === 'categories' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.categories.map((cat) => (
            <div key={cat.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">{cat.name}</h3>
                <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-800">
                  {cat.code}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{cat.description}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                <div>
                  <span className="text-slate-500">Seat Quota:</span>{' '}
                  <strong>{cat.quotaPercent}%</strong>
                </div>
                <div>
                  <span className="text-slate-500">Tuition Waiver:</span>{' '}
                  <strong className="text-emerald-700">{cat.tuitionWaiverPercent}%</strong>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <label className="text-slate-500">Waiver %:</label>
                <input
                  type="number"
                  value={cat.tuitionWaiverPercent}
                  onChange={(e) =>
                    saveCategory({ ...cat, tuitionWaiverPercent: Number(e.target.value) })
                  }
                  className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Academic Sessions */}
      {tab === 'sessions' && (
        <div className="space-y-5">
          <form
            onSubmit={handleAddSession}
            className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-600">New Session Name</label>
              <input
                required
                value={newSessionName}
                onChange={(e) => setNewSessionName(e.target.value)}
                placeholder="e.g. 2027-28"
                className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-orange-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">Start Date</label>
              <input
                type="date"
                value={newSessionStart}
                onChange={(e) => setNewSessionStart(e.target.value)}
                className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">End Date</label>
              <input
                type="date"
                value={newSessionEnd}
                onChange={(e) => setNewSessionEnd(e.target.value)}
                className="mt-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Plus className="h-4 w-4" /> Add Session
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.sessions.map((s) => {
              const isActive = data.activeSession === s.name;
              return (
                <div
                  key={s.id}
                  className={`rounded-2xl border p-5 shadow-sm ${
                    isActive ? 'border-orange-400 bg-orange-50/50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-slate-900">Session {s.name}</h3>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Active
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {s.startDate} to {s.endDate}
                  </p>
                  {!isActive && (
                    <button
                      onClick={() => setActiveSession(s.name)}
                      className="mt-4 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Switch to {s.name}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
