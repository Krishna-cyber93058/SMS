import React, { useState } from 'react';
import { Building2, History, Save, ShieldCheck, Sliders } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

const PERMISSION_COLS = [
  { key: 'manager', label: 'Manager' },
  { key: 'principal', label: 'Principal' },
  { key: 'vice_principal', label: 'Vice Prin.' },
  { key: 'class_teacher', label: 'Class Tchr' },
  { key: 'subject_teacher', label: 'Subj. Tchr' },
  { key: 'office_clerk', label: 'Clerk' },
  { key: 'accountant', label: 'Accountant' },
  { key: 'exam_incharge', label: 'Exam Cell' },
  { key: 'librarian', label: 'Librarian' },
  { key: 'lab_assistant', label: 'Lab Asst.' },
  { key: 'transport_incharge', label: 'Transport' },
  { key: 'receptionist', label: 'Front Desk' },
  { key: 'peon', label: 'Peon' },
  { key: 'parent', label: 'Parent' },
];

export default function GlobalSettings() {
  const {
    data,
    updateSchoolProfile,
    updateGlobalSettings,
    toggleRolePermission,
  } = useSchool();

  const [profileForm, setProfileForm] = useState(data.schoolProfile);
  const [form, setForm] = useState(data.globalSettings);
  const [logSearch, setLogSearch] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateSchoolProfile(profileForm);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateGlobalSettings({
      ...form,
      lateFeePerDay: Number(form.lateFeePerDay),
      lateFeeGraceDay: Number(form.lateFeeGraceDay),
      minAttendancePercent: Number(form.minAttendancePercent),
    });
  };

  const filteredLogs = (data.auditLogs || []).filter(
    (log) =>
      log.actor.toLowerCase().includes(logSearch.toLowerCase()) ||
      log.module.toLowerCase().includes(logSearch.toLowerCase()) ||
      log.action.toLowerCase().includes(logSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          School Profile, Global Settings, 14-Role Matrix & Audit Logs
        </h1>
        <p className="text-sm text-slate-500">
          Configure this white-label School Management System for any UP Board / CBSE school, control all 14 role permissions & inspect audit logs
        </p>
      </div>

      {/* White-Label School Profile Configuration */}
      <form
        onSubmit={handleSaveProfile}
        className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Building2 className="h-5 w-5 text-orange-600" />
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Active Institution / School Profile (White-Label Config)
            </h2>
            <p className="text-xs text-slate-500">
              Changes here automatically update Login Banner, Sidebar, Fee Receipts, ID Cards, Marksheets & TCs
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-slate-700">School Full Name *</label>
            <input
              required
              value={profileForm.schoolName}
              onChange={(e) => setProfileForm({ ...profileForm, schoolName: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Short Code (SR / TC Prefix)</label>
            <input
              required
              value={profileForm.shortCode}
              onChange={(e) => setProfileForm({ ...profileForm, shortCode: e.target.value.toUpperCase() })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Board / Affiliation</label>
            <input
              value={profileForm.board}
              onChange={(e) => setProfileForm({ ...profileForm, board: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">UDISE+ Code</label>
            <input
              value={profileForm.udiseCode}
              onChange={(e) => setProfileForm({ ...profileForm, udiseCode: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Affiliation Code</label>
            <input
              value={profileForm.affiliationCode}
              onChange={(e) => setProfileForm({ ...profileForm, affiliationCode: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">City / Town</label>
            <input
              value={profileForm.city}
              onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Contact Phone</label>
            <input
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Trust / Management Name</label>
            <input
              value={profileForm.trustName}
              onChange={(e) => setProfileForm({ ...profileForm, trustName: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="text-xs font-semibold text-slate-700">Complete Campus Address</label>
            <input
              value={profileForm.address}
              onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-5 py-2 text-xs font-semibold text-white hover:bg-orange-700"
          >
            <Save className="h-4 w-4" /> Save School Profile
          </button>
        </div>
      </form>

      {/* Global Master Settings */}
      <form
        onSubmit={handleSaveSettings}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Sliders className="h-5 w-5 text-slate-800" />
          <h2 className="text-base font-bold text-slate-900">Global Policies & Gateways</h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="text-xs font-semibold text-slate-700">Min Board Attendance (%)</label>
            <input
              type="number"
              value={form.minAttendancePercent}
              onChange={(e) => setForm({ ...form, minAttendancePercent: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Fee Late Fine (₹/day)</label>
            <input
              type="number"
              value={form.lateFeePerDay}
              onChange={(e) => setForm({ ...form, lateFeePerDay: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">Grace Day of Month</label>
            <input
              type="number"
              value={form.lateFeeGraceDay}
              onChange={(e) => setForm({ ...form, lateFeeGraceDay: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-6">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.udiseAutoSync}
              onChange={(e) => setForm({ ...form, udiseAutoSync: e.target.checked })}
              className="h-4 w-4 rounded accent-orange-600"
            />
            UDISE+ PEN & APAAR Verification Sync
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.smsGatewayEnabled}
              onChange={(e) => setForm({ ...form, smsGatewayEnabled: e.target.checked })}
              className="h-4 w-4 rounded accent-orange-600"
            />
            Absentee Parent SMS Gateway Alerts
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.whatsappAlertsEnabled}
              onChange={(e) => setForm({ ...form, whatsappAlertsEnabled: e.target.checked })}
              className="h-4 w-4 rounded accent-orange-600"
            />
            Fee Receipt WhatsApp Notification
          </label>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Save className="h-4 w-4" /> Save Policies
          </button>
        </div>
      </form>

      {/* 14-Role Permission Matrix */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-200 px-6 py-4">
          <ShieldCheck className="h-5 w-5 text-purple-600" />
          <div>
            <h2 className="text-base font-bold text-slate-900">14-Role Access Control Matrix</h2>
            <p className="text-xs text-slate-500">Toggle module permissions across all UP School roles</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-xs">
            <thead className="bg-slate-50 font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">ERP Module</th>
                {PERMISSION_COLS.map((c) => (
                  <th key={c.key} className="px-2 py-3 text-center">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.rolePermissions.map((row) => (
                <tr key={row.module} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-800">{row.module}</td>
                  {PERMISSION_COLS.map((c) => (
                    <td key={c.key} className="px-2 py-3 text-center">
                      <input
                        type="checkbox"
                        checked={Boolean(row[c.key])}
                        onChange={() => toggleRolePermission(row.module, c.key)}
                        className="h-4 w-4 cursor-pointer rounded accent-orange-600"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Logs */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-slate-700" />
            <h2 className="text-base font-bold text-slate-900">System Audit Logs</h2>
          </div>
          <input
            type="text"
            value={logSearch}
            onChange={(e) => setLogSearch(e.target.value)}
            placeholder="Filter logs by actor, module, or action..."
            className="w-64 rounded-xl border border-slate-200 px-3 py-1.5 text-xs focus:border-orange-500 focus:outline-none"
          />
        </div>
        <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
          {filteredLogs.map((log) => (
            <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 text-xs">
              <div>
                <span className="mr-2 rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                  {log.module}
                </span>
                <span className="font-medium text-slate-900">{log.action}</span>
                <p className="mt-0.5 text-[11px] text-slate-500">By: {log.actor}</p>
              </div>
              <span className="font-mono text-[11px] text-slate-400">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
