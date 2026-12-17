import React from 'react';
import { GraduationCap, UserCheck } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export default function ChildSelectorBar() {
  const { data, currentUser, selectedChildId, setSelectedChildId } = useSchool();
  const childIds = currentUser?.studentIds || ['STU-001', 'STU-002'];
  const children = data.students.filter((s) => childIds.includes(s.id));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Select Child Profile ({children.length} Enrolled)
          </p>
          <p className="text-xs text-slate-500">
            Guardian: <strong>{currentUser?.name}</strong> • Mobile: +91{' '}
            {currentUser?.parentPhone || '9415022334'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {children.map((child) => {
            const isSelected = child.id === selectedChildId;
            const clsObj = data.classes.find((c) => c.name === child.className);
            const teacherId = clsObj?.classTeacherMap?.[child.section];
            const classTeacher = data.staff.find((st) => st.id === teacherId);

            return (
              <button
                key={child.id}
                type="button"
                onClick={() => setSelectedChildId(child.id)}
                className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-100'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    isSelected ? 'bg-orange-600 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="text-xs">
                  <p className="font-extrabold text-slate-900">
                    {child.name}{' '}
                    <span className="font-semibold text-orange-700">
                      ({child.className}-{child.section})
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-500">
                    SR: {child.srNo} • PEN: {child.pen}
                  </p>
                  <p className="flex items-center gap-1 text-[10px] text-slate-500">
                    <UserCheck className="h-3 w-3 text-emerald-600" />
                    Class Teacher: {classTeacher?.name || 'Assigned Faculty'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
