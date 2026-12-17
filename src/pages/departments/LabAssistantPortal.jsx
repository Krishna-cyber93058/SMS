import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, FlaskConical, Plus } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, getTodayISO } from '../../utils/formatters';

export default function LabAssistantPortal() {
  const { data, saveLabItem, saveLabPractical } = useSchool();
  const [labFilter, setLabFilter] = useState('ALL');

  const [itemForm, setItemForm] = useState({
    labName: 'Chemistry Lab',
    itemName: '',
    code: '',
    quantity: 10,
    minThreshold: 5,
    unit: 'Units',
    condition: 'Good',
  });

  const [pracForm, setPracForm] = useState({
    labName: 'Physics Lab',
    classSection: 'Class 12-A',
    subject: 'Physics',
    experimentTitle: '',
    teacherId: 'STF-002',
    date: getTodayISO(),
    timeSlot: '11:55 AM – 01:15 PM',
    status: 'Scheduled',
  });

  const items = (data.labItems || []).filter(
    (i) => labFilter === 'ALL' || i.labName === labFilter
  );

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!itemForm.itemName.trim()) return;
    saveLabItem(itemForm);
    setItemForm({ ...itemForm, itemName: '', code: '' });
  };

  const handleAddPrac = (e) => {
    e.preventDefault();
    if (!pracForm.experimentTitle.trim()) return;
    saveLabPractical(pracForm);
    setPracForm({ ...pracForm, experimentTitle: '' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Lab Assistant Portal (Prayogshala Sahayak)
        </h1>
        <p className="text-sm text-slate-500">
          Physics, Chemistry, Biology & Computer Lab Inventory, Practical Batch Schedule & Apparatus Issue
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Lab Equipment / Stock</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{(data.labItems || []).length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Low Stock / Maintenance</p>
          <p className="mt-2 text-2xl font-extrabold text-amber-700">
            {(data.labItems || []).filter((i) => i.quantity <= i.minThreshold || i.condition !== 'Good').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Scheduled Practicals</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">
            {(data.labPracticals || []).length}
          </p>
        </div>
      </div>

      {/* Practicals Schedule */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleAddPrac} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <FlaskConical className="h-5 w-5 text-orange-600" /> Schedule Practical Batch
          </h3>
          <select
            value={pracForm.labName}
            onChange={(e) => setPracForm({ ...pracForm, labName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          >
            <option>Physics Lab</option>
            <option>Chemistry Lab</option>
            <option>Biology Lab</option>
            <option>Computer Lab</option>
          </select>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input
              value={pracForm.classSection}
              onChange={(e) => setPracForm({ ...pracForm, classSection: e.target.value })}
              placeholder="Class 12-A"
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
            <input
              type="date"
              value={pracForm.date}
              onChange={(e) => setPracForm({ ...pracForm, date: e.target.value })}
              className="rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <input
            required
            placeholder="Experiment / Practical Title *"
            value={pracForm.experimentTitle}
            onChange={(e) => setPracForm({ ...pracForm, experimentTitle: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Save Practical Slot
          </button>
        </form>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
          <h3 className="text-base font-bold text-slate-900">Practical Batch & Apparatus Issue</h3>
          {(data.labPracticals || []).map((pr) => {
            const teacher = data.staff.find((s) => s.id === pr.teacherId);
            return (
              <div key={pr.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                <div>
                  <span className="rounded bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                    {pr.labName}
                  </span>
                  <p className="mt-1 font-bold text-slate-900">
                    {pr.classSection} — {pr.experimentTitle}
                  </p>
                  <p className="text-slate-500">
                    {formatDateIN(pr.date)} • {pr.timeSlot} • Faculty: {teacher?.name || pr.teacherId}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                    {pr.status}
                  </span>
                  {pr.status === 'Scheduled' && (
                    <button
                      onClick={() => saveLabPractical({ ...pr, status: 'Apparatus Issued' })}
                      className="rounded-lg bg-slate-900 px-2.5 py-1 font-semibold text-white"
                    >
                      Issue Apparatus
                    </button>
                  )}
                  {pr.status === 'Apparatus Issued' && (
                    <button
                      onClick={() => saveLabPractical({ ...pr, status: 'Completed' })}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 font-semibold text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Return & Complete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lab Stock Inventory */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-slate-900">Lab Equipment & Chemical Stock Register</h3>
          <select
            value={labFilter}
            onChange={(e) => setLabFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold"
          >
            <option value="ALL">All Labs</option>
            <option>Physics Lab</option>
            <option>Chemistry Lab</option>
            <option>Biology Lab</option>
            <option>Computer Lab</option>
          </select>
        </div>

        <form onSubmit={handleAddItem} className="grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3 text-xs sm:grid-cols-6">
          <select
            value={itemForm.labName}
            onChange={(e) => setItemForm({ ...itemForm, labName: e.target.value })}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2"
          >
            <option>Physics Lab</option>
            <option>Chemistry Lab</option>
            <option>Biology Lab</option>
            <option>Computer Lab</option>
          </select>
          <input
            required
            placeholder="Item / Chemical Name *"
            value={itemForm.itemName}
            onChange={(e) => setItemForm({ ...itemForm, itemName: e.target.value })}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 sm:col-span-2"
          />
          <input
            placeholder="Code"
            value={itemForm.code}
            onChange={(e) => setItemForm({ ...itemForm, code: e.target.value })}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2"
          />
          <input
            type="number"
            value={itemForm.quantity}
            onChange={(e) => setItemForm({ ...itemForm, quantity: e.target.value })}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2"
          />
          <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-900 px-3 py-2 font-semibold text-white">
            <Plus className="h-3.5 w-3.5" /> Add Stock
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Lab</th>
                <th className="px-4 py-2.5">Item / Apparatus</th>
                <th className="px-4 py-2.5">Code</th>
                <th className="px-4 py-2.5 text-center">Qty</th>
                <th className="px-4 py-2.5">Condition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((it) => {
                const isLow = it.quantity <= it.minThreshold;
                return (
                  <tr key={it.id}>
                    <td className="px-4 py-2.5 font-semibold">{it.labName}</td>
                    <td className="px-4 py-2.5 font-bold text-slate-900">{it.itemName}</td>
                    <td className="px-4 py-2.5 font-mono">{it.code}</td>
                    <td className="px-4 py-2.5 text-center font-bold">
                      {it.quantity} {it.unit}
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                          isLow || it.condition !== 'Good'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {(isLow || it.condition !== 'Good') && <AlertTriangle className="h-3 w-3" />}
                        {it.condition}
                      </span>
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
