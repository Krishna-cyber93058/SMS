import React, { useState } from 'react';
import { Building2, Edit3, Plus, Search, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatINR } from '../../utils/formatters';

const EMPTY_BRANCH = {
  id: '',
  name: '',
  shortName: '',
  city: '',
  district: '',
  state: 'Uttar Pradesh',
  address: '',
  udiseCode: '',
  affiliationCode: '',
  board: 'UP Board',
  principal: '',
  phone: '',
  email: '',
  establishedYear: 2024,
  capacity: 1000,
  enrolledStudents: 0,
  totalStaff: 25,
  monthlyFeeCollected: 0,
  pendingDues: 0,
  status: 'Active',
};

export default function BranchManagement() {
  const { data, saveBranch } = useSchool();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  const filtered = data.branches.filter(
    (b) =>
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.udiseCode.includes(search) ||
      b.district.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (e) => {
    e.preventDefault();
    saveBranch({
      ...editing,
      shortName: editing.shortName || `${editing.name.slice(0, 18)}, ${editing.city}`,
      establishedYear: Number(editing.establishedYear),
      capacity: Number(editing.capacity),
      enrolledStudents: Number(editing.enrolledStudents),
      totalStaff: Number(editing.totalStaff),
      monthlyFeeCollected: Number(editing.monthlyFeeCollected),
      pendingDues: Number(editing.pendingDues),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Branch & School Management</h1>
          <p className="text-sm text-slate-500">
            Configure UDISE+ codes, Board affiliation (UP Board / CBSE), and campus heads
          </p>
        </div>
        <button
          onClick={() => setEditing({ ...EMPTY_BRANCH })}
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
        >
          <Plus className="h-4 w-4" /> Add New Branch
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <Search className="h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search branch by name, district, or UDISE code..."
          className="w-full text-sm text-slate-800 focus:outline-none"
        />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((branch) => (
          <div
            key={branch.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{branch.name}</h3>
                    <p className="text-xs text-slate-500">
                      {branch.city}, Dist. {branch.district} (Est. {branch.establishedYear})
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    branch.status === 'Active'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {branch.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                <div>
                  <span className="text-slate-500">UDISE Code:</span>{' '}
                  <strong className="font-mono text-slate-800">{branch.udiseCode}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Board:</span>{' '}
                  <strong className="text-orange-700">{branch.board}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Affiliation:</span>{' '}
                  <strong>{branch.affiliationCode}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Principal:</span>{' '}
                  <strong>{branch.principal}</strong>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-500">Address:</span>{' '}
                  <span className="text-slate-700">{branch.address}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <div className="flex gap-4">
                <span>
                  Students: <strong>{branch.enrolledStudents}</strong>
                </span>
                <span>
                  Staff: <strong>{branch.totalStaff}</strong>
                </span>
                <span>
                  Fee/Mo: <strong className="text-emerald-700">{formatINR(branch.monthlyFeeCollected)}</strong>
                </span>
              </div>
              <button
                onClick={() => setEditing({ ...branch })}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {editing.id ? 'Edit School Branch' : 'Add New School Branch'}
              </h3>
              <button
                onClick={() => setEditing(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700">School / Branch Full Name *</label>
                <input
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">UDISE Code (11 Digits) *</label>
                <input
                  required
                  value={editing.udiseCode}
                  onChange={(e) => setEditing({ ...editing, udiseCode: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Board Type *</label>
                <select
                  value={editing.board}
                  onChange={(e) => setEditing({ ...editing, board: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                >
                  <option value="UP Board">UP Board (UPMSP)</option>
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE / ISC</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Affiliation Code</label>
                <input
                  value={editing.affiliationCode}
                  onChange={(e) => setEditing({ ...editing, affiliationCode: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Principal Name *</label>
                <input
                  required
                  value={editing.principal}
                  onChange={(e) => setEditing({ ...editing, principal: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">City *</label>
                <input
                  required
                  value={editing.city}
                  onChange={(e) => setEditing({ ...editing, city: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">District (UP) *</label>
                <input
                  required
                  value={editing.district}
                  onChange={(e) => setEditing({ ...editing, district: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700">Complete Address</label>
                <input
                  value={editing.address}
                  onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Student Capacity</label>
                <input
                  type="number"
                  value={editing.capacity}
                  onChange={(e) => setEditing({ ...editing, capacity: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700">Status</label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-5 py-2 text-xs font-semibold text-white hover:bg-orange-700"
                >
                  Save Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
