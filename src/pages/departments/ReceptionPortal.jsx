import React, { useState } from 'react';
import { CheckCircle2, ClipboardList, LogOut, Plus, ShieldCheck, UserPlus } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';

export default function ReceptionPortal() {
  const { data, saveEnquiry, saveVisitor, checkoutVisitor, addEarlyPickup } = useSchool();
  const [tab, setTab] = useState('enquiries');

  const [enqForm, setEnqForm] = useState({
    studentName: '',
    fatherName: '',
    mobile: '',
    targetClass: 'Class 6',
    previousSchool: '',
    category: 'General',
    source: 'Walk-in Reception',
    remarks: '',
  });

  const [visForm, setVisForm] = useState({
    visitorName: '',
    purpose: '',
    personToMeet: 'Principal Office',
    mobile: '',
  });

  const [pkpForm, setPkpForm] = useState({
    studentId: data.students[0]?.id || '',
    pickedBy: '',
    relation: 'Father',
    reason: '',
  });

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!enqForm.studentName.trim()) return;
    saveEnquiry({ ...enqForm, status: 'Follow-up' });
    setEnqForm({
      studentName: '',
      fatherName: '',
      mobile: '',
      targetClass: 'Class 6',
      previousSchool: '',
      category: 'General',
      source: 'Walk-in Reception',
      remarks: '',
    });
  };

  const handleVisitorSubmit = (e) => {
    e.preventDefault();
    if (!visForm.visitorName.trim()) return;
    saveVisitor(visForm);
    setVisForm({ visitorName: '', purpose: '', personToMeet: 'Principal Office', mobile: '' });
  };

  const handlePickupSubmit = (e) => {
    e.preventDefault();
    const stu = data.students.find((s) => s.id === pkpForm.studentId);
    if (!stu || !pkpForm.pickedBy.trim()) return;
    addEarlyPickup({
      studentId: stu.id,
      studentName: stu.name,
      classSection: `${stu.className}-${stu.section}`,
      pickedBy: pkpForm.pickedBy,
      relation: pkpForm.relation,
      reason: pkpForm.reason,
      approvedBy: 'Front Desk / Vice Principal',
    });
    setPkpForm({ ...pkpForm, pickedBy: '', reason: '' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Front Desk & Reception Portal (Swagat Kaksh)
        </h1>
        <p className="text-sm text-slate-500">
          Walk-in Admission Enquiries (forwarded to Office Clerk), Visitor Gate Passes & Student Early Pickup Log
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Admission Enquiries</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{(data.enquiries || []).length}</p>
          <p className="text-xs text-emerald-700">
            Ready for Admission: {(data.enquiries || []).filter((e) => e.status === 'Ready for Admission').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Visitors Inside Campus</p>
          <p className="mt-2 text-2xl font-extrabold text-orange-600">
            {(data.visitors || []).filter((v) => v.status === 'Inside Campus').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Early Pickups Today</p>
          <p className="mt-2 text-2xl font-extrabold text-blue-700">{(data.earlyPickups || []).length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'enquiries', label: 'Admission Enquiries', icon: UserPlus },
          { id: 'visitors', label: 'Visitor Gate Pass Register', icon: ShieldCheck },
          { id: 'pickups', label: 'Student Early Pickup Pass', icon: ClipboardList },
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

      {tab === 'enquiries' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleEnquirySubmit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900">Log Walk-in Admission Enquiry</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                required
                placeholder="Child Full Name *"
                value={enqForm.studentName}
                onChange={(e) => setEnqForm({ ...enqForm, studentName: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
              <input
                required
                placeholder="Father Name *"
                value={enqForm.fatherName}
                onChange={(e) => setEnqForm({ ...enqForm, fatherName: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                required
                placeholder="Mobile No *"
                value={enqForm.mobile}
                onChange={(e) => setEnqForm({ ...enqForm, mobile: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
              <select
                value={enqForm.targetClass}
                onChange={(e) => setEnqForm({ ...enqForm, targetClass: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              >
                {data.classes.map((c) => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                placeholder="Previous School"
                value={enqForm.previousSchool}
                onChange={(e) => setEnqForm({ ...enqForm, previousSchool: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              />
              <select
                value={enqForm.category}
                onChange={(e) => setEnqForm({ ...enqForm, category: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2"
              >
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="EWS">EWS</option>
                <option value="RTE 25%">RTE 25%</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Remarks / Follow-up notes..."
              value={enqForm.remarks}
              onChange={(e) => setEnqForm({ ...enqForm, remarks: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="w-full rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white">
              Save Admission Enquiry
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">Enquiry Pipeline</h3>
            {(data.enquiries || []).map((enq) => (
              <div key={enq.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    {enq.studentName} ({enq.targetClass} • {enq.category})
                  </p>
                  <p className="text-slate-600">
                    Parent: {enq.fatherName} (+91 {enq.mobile}) • {enq.remarks}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                    {enq.status}
                  </span>
                  {enq.status === 'Follow-up' && (
                    <button
                      onClick={() => saveEnquiry({ ...enq, status: 'Ready for Admission' })}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 font-semibold text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Forward to Clerk
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'visitors' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleVisitorSubmit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
            <h3 className="text-base font-bold text-slate-900">Issue Visitor Gate Pass</h3>
            <input
              required
              placeholder="Visitor Full Name *"
              value={visForm.visitorName}
              onChange={(e) => setVisForm({ ...visForm, visitorName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Purpose of Visit *"
              value={visForm.purpose}
              onChange={(e) => setVisForm({ ...visForm, purpose: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              placeholder="Whom to Meet"
              value={visForm.personToMeet}
              onChange={(e) => setVisForm({ ...visForm, personToMeet: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              placeholder="Mobile Number"
              value={visForm.mobile}
              onChange={(e) => setVisForm({ ...visForm, mobile: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
              <Plus className="h-4 w-4" /> Generate Gate Pass
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
            <h3 className="text-base font-bold text-slate-900">Visitor Entry / Exit Register</h3>
            {(data.visitors || []).map((v) => (
              <div key={v.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    {v.passNo} — {v.visitorName}
                  </p>
                  <p className="text-slate-600">
                    {v.purpose} • Meet: {v.personToMeet} • In: {v.inTime} {v.outTime ? `• Out: ${v.outTime}` : ''}
                  </p>
                </div>
                {v.status === 'Inside Campus' ? (
                  <button
                    onClick={() => checkoutVisitor(v.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-orange-600 px-3 py-1.5 font-semibold text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Check Out
                  </button>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                    Checked Out
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'pickups' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handlePickupSubmit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <h3 className="text-base font-bold text-slate-900">Issue Student Early Pickup Pass</h3>
            <select
              value={pkpForm.studentId}
              onChange={(e) => setPkpForm({ ...pkpForm, studentId: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              {data.students.filter((s) => s.status === 'Active').map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.className}-{s.section})
                </option>
              ))}
            </select>
            <input
              required
              placeholder="Picked Up By (Guardian Name) *"
              value={pkpForm.pickedBy}
              onChange={(e) => setPkpForm({ ...pkpForm, pickedBy: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Reason (Medical / Family Emergency) *"
              value={pkpForm.reason}
              onChange={(e) => setPkpForm({ ...pkpForm, reason: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="w-full rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
              Issue Early Pickup Pass
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">Recent Early Pickups</h3>
            {(data.earlyPickups || []).map((pk) => (
              <div key={pk.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                <p className="font-bold text-slate-900">
                  {pk.studentName} ({pk.classSection}) • Time: {pk.pickupTime}
                </p>
                <p className="text-slate-600">
                  Guardian: {pk.pickedBy} • Reason: {pk.reason}
                </p>
                <p className="text-[10px] text-slate-400">{formatDateIN(pk.date)} • Verified by {pk.approvedBy}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
