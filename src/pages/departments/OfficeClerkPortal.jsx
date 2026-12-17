import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  FileText,
  MailCheck,
  Plus,
  Send,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';

export default function OfficeClerkPortal() {
  const {
    data,
    convertEnquiryToStudent,
    saveDakEntry,
    updateScholarshipStatus,
    addPeonTask,
  } = useSchool();

  const [tab, setTab] = useState('admissions');
  const [dakForm, setDakForm] = useState({
    refNo: '',
    type: 'Inward',
    subject: '',
    fromOrTo: '',
    priority: 'Normal',
  });

  const readyLeads = (data.enquiries || []).filter((e) => e.status === 'Ready for Admission');
  const allLeads = data.enquiries || [];

  const handleLogDak = (e) => {
    e.preventDefault();
    if (!dakForm.refNo.trim() || !dakForm.subject.trim()) return;
    saveDakEntry({
      ...dakForm,
      assignedPeonStatus: 'Pending Peon Dispatch',
    });
    addPeonTask({
      title: `Deliver ${dakForm.type} Dak (${dakForm.refNo}): ${dakForm.subject}`,
      assignedBy: 'Office Clerk',
      location: dakForm.fromOrTo || 'Principal / Office',
      dueTime: '02:00 PM',
      priority: dakForm.priority,
    });
    setDakForm({ refNo: '', type: 'Inward', subject: '', fromOrTo: '', priority: 'Normal' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Office Clerk Desk (Babu / Lipik)
          </h1>
          <p className="text-sm text-slate-500">
            Admission Conversion, Scholar Register (SR), UDISE+ PEN/APAAR, UP Scholarships & Official Dak Register
          </p>
        </div>
        <Link
          to="/clerk/students"
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
        >
          <Users className="h-4 w-4" /> Open SR, TC, CC & ID Card Register
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Ready for Admission</p>
          <p className="mt-2 text-2xl font-extrabold text-orange-600">{readyLeads.length}</p>
          <p className="text-xs text-slate-500">Enquiries forwarded by Front Desk</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Active SIS Register</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {data.students.filter((s) => s.status === 'Active').length}
          </p>
          <p className="text-xs text-slate-500">
            TC Issued: {data.students.filter((s) => s.status === 'TC Issued').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">UP Scholarship & RTE</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">
            {(data.scholarshipRecords || []).filter((s) => s.status === 'Verified').length} /{' '}
            {(data.scholarshipRecords || []).length}
          </p>
          <p className="text-xs text-slate-500">NPCI & Aadhaar seeded records</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Dak / Official Letters</p>
          <p className="mt-2 text-2xl font-extrabold text-blue-700">
            {(data.dakRegister || []).length}
          </p>
          <p className="text-xs text-slate-500">DIOS / BSA / Scholarship files</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'admissions', label: `Enquiry → Admission (${readyLeads.length})`, icon: UserCheck },
          { id: 'scholarships', label: `UP Scholarship & RTE (${(data.scholarshipRecords || []).length})`, icon: Award },
          { id: 'dak', label: `Dak & Dispatch Register (${(data.dakRegister || []).length})`, icon: MailCheck },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
                tab === t.id ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'admissions' && (
        <div className="space-y-3">
          {allLeads.map((enq) => (
            <div key={enq.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold">{enq.id}</span>
                  <span className="rounded bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-800">
                    {enq.targetClass} • {enq.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      enq.status === 'Admitted'
                        ? 'bg-emerald-100 text-emerald-800'
                        : enq.status === 'Ready for Admission'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {enq.status}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-slate-900">
                  {enq.studentName} — S/o {enq.fatherName} (+91 {enq.mobile})
                </p>
                <p className="text-xs text-slate-500">
                  Prev. School: {enq.previousSchool} • {enq.remarks}
                </p>
              </div>
              {enq.status !== 'Admitted' ? (
                <button
                  onClick={() => convertEnquiryToStudent(enq.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" /> Convert to Admission & Generate SR
                </button>
              ) : (
                <Link
                  to="/clerk/students"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <FileText className="h-3.5 w-3.5" /> View in SR Register
                </Link>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'scholarships' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Student & SR No</th>
                  <th className="px-4 py-3">Scholarship / RTE Scheme</th>
                  <th className="px-4 py-3">Registration No</th>
                  <th className="px-4 py-3">NPCI / Bank</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(data.scholarshipRecords || []).map((rec) => {
                  const stu = data.students.find((s) => s.id === rec.studentId);
                  return (
                    <tr key={rec.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-bold text-slate-900">{stu?.name || rec.studentId}</p>
                        <p className="text-[11px] text-slate-500">
                          {stu?.className}-{stu?.section} • SR: {stu?.srNo}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800">{rec.scheme}</td>
                      <td className="px-4 py-3 font-mono">{rec.regNo}</td>
                      <td className="px-4 py-3">{rec.bankLinked}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-semibold ${
                            rec.status === 'Verified' || rec.status === 'Forwarded to DIOS'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {rec.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            onClick={() => updateScholarshipStatus(rec.id, 'Verified')}
                            className="rounded-lg bg-slate-900 px-2.5 py-1 font-semibold text-white"
                          >
                            Verify
                          </button>
                          <button
                            onClick={() => updateScholarshipStatus(rec.id, 'Forwarded to DIOS')}
                            className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-slate-700"
                          >
                            Forward
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'dak' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleLogDak} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900">Log Dak & Assign to Peon</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700">Ref / Letter No *</label>
                <input
                  required
                  value={dakForm.refNo}
                  onChange={(e) => setDakForm({ ...dakForm, refNo: e.target.value })}
                  placeholder="DIOS/LKO/2026/..."
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700">Direction</label>
                <select
                  value={dakForm.type}
                  onChange={(e) => setDakForm({ ...dakForm, type: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                >
                  <option value="Inward">Inward (Received)</option>
                  <option value="Outward">Outward (Dispatch)</option>
                </select>
              </div>
            </div>
            <div className="text-xs">
              <label className="font-semibold text-slate-700">Subject *</label>
              <input
                required
                value={dakForm.subject}
                onChange={(e) => setDakForm({ ...dakForm, subject: e.target.value })}
                placeholder="Official letter subject..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700">From / To Office</label>
                <input
                  value={dakForm.fromOrTo}
                  onChange={(e) => setDakForm({ ...dakForm, fromOrTo: e.target.value })}
                  placeholder="BSA / DIOS / Parent"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700">Priority</label>
                <select
                  value={dakForm.priority}
                  onChange={(e) => setDakForm({ ...dakForm, priority: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Send className="h-4 w-4" /> Log Dak & Notify Peon
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">Inward & Outward Dak Register</h3>
            {(data.dakRegister || []).map((d) => (
              <div key={d.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-slate-900">
                    {d.refNo} • <span className="text-orange-700">{d.type}</span>
                  </span>
                  <span className="text-slate-400">{formatDateIN(d.date)}</span>
                </div>
                <p className="mt-1 font-bold text-slate-800">{d.subject}</p>
                <p className="text-slate-500">
                  Party: {d.fromOrTo} • Peon Status: <strong>{d.assignedPeonStatus}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
