import React, { useMemo, useState } from 'react';
import {
  Edit3,
  FileCheck2,
  IdCard,
  Plus,
  ScrollText,
  Search,
  UserPlus,
  X,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { maskAadhaar } from '../../utils/formatters';
import TransferCertificatePrint from '../../components/printable/TransferCertificatePrint';
import CharacterCertificatePrint from '../../components/printable/CharacterCertificatePrint';
import StudentIdCardPrint from '../../components/printable/StudentIdCardPrint';

const EMPTY_STUDENT = {
  id: '',
  srNo: '',
  pen: '',
  apaarId: '',
  aadhaarMasked: '',
  name: '',
  gender: 'Male',
  dob: '2012-05-10',
  bloodGroup: 'O+',
  className: 'Class 6',
  section: 'A',
  rollNo: 1,
  stream: 'General (Up to Class 10)',
  category: 'General',
  rteFlag: false,
  concessionType: 'None',
  fatherName: '',
  fatherOccupation: '',
  fatherMobile: '',
  motherName: '',
  motherOccupation: '',
  address: {
    villageMohalla: '',
    post: '',
    tehsil: 'Lucknow Sadar',
    district: 'Lucknow',
    pinCode: '226024',
  },
  admissionDate: new Date().toISOString().slice(0, 10),
  transportRouteId: '',
  transportStop: '',
  status: 'Active',
};

export default function StudentManagement() {
  const { data, saveStudent, issueStudentTC } = useSchool();

  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [rteOnly, setRteOnly] = useState(false);

  const [editing, setEditing] = useState(null);
  const [tcStudent, setTcStudent] = useState(null);
  const [tcForm, setTcForm] = useState({
    tcNo: '',
    bookNo: 'BK-04',
    issueDate: new Date().toISOString().slice(0, 10),
    reason: 'Parent Transfer / Higher Studies',
    conduct: 'Good & Satisfactory',
    duesCleared: 'Yes, All Dues Cleared',
    lastExamResult: 'Passed & Promoted',
  });
  const [printTC, setPrintTC] = useState(null);
  const [printCC, setPrintCC] = useState(null);
  const [printID, setPrintID] = useState(null);

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.students.filter((s) => {
      if (classFilter !== 'ALL' && s.className !== classFilter) return false;
      if (categoryFilter !== 'ALL' && s.category !== categoryFilter) return false;
      if (rteOnly && !s.rteFlag) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.srNo.toLowerCase().includes(q) ||
        s.pen.toLowerCase().includes(q) ||
        s.fatherName.toLowerCase().includes(q)
      );
    });
  }, [data.students, search, classFilter, categoryFilter, rteOnly]);

  const openNewAdmission = () => {
    const nextNum = 2020 + data.students.length;
    setEditing({
      ...EMPTY_STUDENT,
      address: { ...EMPTY_STUDENT.address },
      srNo: `${data.schoolProfile?.shortCode || 'SCH'}/${data.activeSession.slice(0, 4)}/${nextNum}`,
      pen: `2214098${Math.floor(1000 + Math.random() * 9000)}`,
      apaarId: `APAAR-9081-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}`,
    });
  };

  const handleSaveStudent = (e) => {
    e.preventDefault();
    saveStudent({
      ...editing,
      rollNo: Number(editing.rollNo),
      aadhaarMasked: maskAadhaar(editing.aadhaarMasked),
      concessionType: editing.rteFlag ? 'RTE 25% Free Seat' : editing.concessionType,
    });
    setEditing(null);
  };

  const openIssueTC = (stu) => {
    if (stu.status === 'TC Issued') {
      setPrintTC(stu);
      return;
    }
    setTcStudent(stu);
    setTcForm({
      tcNo: `TC/${data.schoolProfile?.shortCode || 'SCH'}/${new Date().getFullYear()}/${stu.srNo.split('/').pop()}`,
      bookNo: 'BK-04',
      issueDate: new Date().toISOString().slice(0, 10),
      reason: 'Parent Transfer / Higher Studies',
      conduct: 'Good & Satisfactory',
      duesCleared: 'Yes, All Dues Cleared',
      lastExamResult: 'Passed & Promoted',
    });
  };

  const handleConfirmTC = (e) => {
    e.preventDefault();
    issueStudentTC(tcStudent.id, tcForm);
    const updated = { ...tcStudent, status: 'TC Issued', tcDetails: tcForm };
    setTcStudent(null);
    setPrintTC(updated);
  };

  const selectedRoute = data.transportRoutes.find((r) => r.id === editing?.transportRouteId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Student Admission & Scholar Register (SIS)
          </h1>
          <p className="text-sm text-slate-500">
            SR Number, UDISE+ PEN, APAAR ID, RTE 25% Quota, Printable TC, Character Certificate & ID Cards
          </p>
        </div>
        <button
          onClick={openNewAdmission}
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
        >
          <UserPlus className="h-4 w-4" /> New Student Admission
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
        <div className="flex items-center rounded-xl border border-slate-200 px-3 py-2 lg:col-span-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Name, SR No, PEN, Father Name..."
            className="ml-2 w-full text-xs text-slate-800 focus:outline-none"
          />
        </div>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-700"
        >
          <option value="ALL">All Classes (Nursery–12)</option>
          {data.classes.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-700"
        >
          <option value="ALL">All Categories</option>
          {data.categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={rteOnly}
            onChange={(e) => setRteOnly(e.target.checked)}
            className="h-4 w-4 accent-orange-600"
          />
          RTE 25% Quota Only
        </label>
      </div>

      {/* Student Directory Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">SR No & PEN</th>
                <th className="px-4 py-3">Student & Parents</th>
                <th className="px-4 py-3">Class / Stream</th>
                <th className="px-4 py-3">Category / RTE</th>
                <th className="px-4 py-3">UP Address</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-right">Certificates & Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-mono text-xs font-bold text-slate-900">{stu.srNo}</p>
                    <p className="text-[11px] text-slate-500">PEN: {stu.pen}</p>
                    <p className="text-[10px] text-slate-400">{stu.aadhaarMasked}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900">{stu.name}</p>
                    <p className="text-xs text-slate-600">S/D/o {stu.fatherName}</p>
                    <p className="text-[11px] text-slate-500">Mob: {stu.fatherMobile}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-bold text-slate-800">
                      {stu.className} - {stu.section}
                    </span>
                    <p className="mt-1 text-[11px] text-slate-500">Roll: {stu.rollNo}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <span className="font-semibold text-slate-800">{stu.category}</span>
                    {stu.rteFlag && (
                      <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        RTE 25%
                      </span>
                    )}
                    <p className="mt-0.5 text-[11px] text-slate-500">{stu.concessionType}</p>
                  </td>
                  <td className="max-w-[200px] px-4 py-3 text-[11px] text-slate-600">
                    {stu.address?.villageMohalla}, Tehsil {stu.address?.tehsil},{' '}
                    {stu.address?.district} - {stu.address?.pinCode}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        stu.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {stu.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <button
                        onClick={() => setEditing({ ...stu, address: { ...stu.address } })}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                        title="Edit Student"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setPrintID(stu)}
                        className="rounded-lg border border-blue-200 bg-blue-50 p-1.5 text-blue-700 hover:bg-blue-100"
                        title="Print Student ID Card"
                      >
                        <IdCard className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setPrintCC(stu)}
                        className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100"
                        title="Print Character Certificate"
                      >
                        <ScrollText className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => openIssueTC(stu)}
                        className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2 py-1 text-[11px] font-semibold text-orange-800 hover:bg-orange-100"
                        title="Issue / Print Transfer Certificate"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" />
                        {stu.status === 'TC Issued' ? 'Print TC' : 'Issue TC'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admission / Edit Student Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {editing.id ? `Edit Student — ${editing.name}` : 'Indian School Admission Form'}
              </h3>
              <button
                onClick={() => setEditing(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-slate-700">Scholar Register (SR No) *</label>
                  <input
                    required
                    value={editing.srNo}
                    onChange={(e) => setEditing({ ...editing, srNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">PEN (UDISE+ 11 Digit) *</label>
                  <input
                    required
                    value={editing.pen}
                    onChange={(e) => setEditing({ ...editing, pen: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">APAAR ID</label>
                  <input
                    value={editing.apaarId}
                    onChange={(e) => setEditing({ ...editing, apaarId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-slate-700">Student Full Name *</label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Aadhaar (Last 4 / Full)</label>
                  <input
                    value={editing.aadhaarMasked}
                    onChange={(e) => setEditing({ ...editing, aadhaarMasked: e.target.value })}
                    placeholder="e.g. 4821"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Gender</label>
                  <select
                    value={editing.gender}
                    onChange={(e) => setEditing({ ...editing, gender: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Date of Birth *</label>
                  <input
                    type="date"
                    required
                    value={editing.dob}
                    onChange={(e) => setEditing({ ...editing, dob: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Category / Quota</label>
                  <select
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    {data.categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Class *</label>
                  <select
                    value={editing.className}
                    onChange={(e) => setEditing({ ...editing, className: e.target.value })}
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
                    value={editing.section}
                    onChange={(e) => setEditing({ ...editing, section: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="A">Section A</option>
                    <option value="B">Section B</option>
                    <option value="C">Section C</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Roll No</label>
                  <input
                    type="number"
                    value={editing.rollNo}
                    onChange={(e) => setEditing({ ...editing, rollNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              {/* RTE & Concession */}
              <div className="flex flex-wrap items-center gap-4 rounded-xl bg-slate-50 p-3">
                <label className="inline-flex items-center gap-2 font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={editing.rteFlag}
                    onChange={(e) => setEditing({ ...editing, rteFlag: e.target.checked })}
                    className="h-4 w-4 accent-orange-600"
                  />
                  Admitted under RTE Act 25% Free Seat
                </label>
                {!editing.rteFlag && (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-600">Concession:</span>
                    <select
                      value={editing.concessionType}
                      onChange={(e) => setEditing({ ...editing, concessionType: e.target.value })}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5"
                    >
                      {data.concessions.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Parents */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="font-semibold text-slate-700">Father&apos;s Name *</label>
                  <input
                    required
                    value={editing.fatherName}
                    onChange={(e) => setEditing({ ...editing, fatherName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Father&apos;s Mobile *</label>
                  <input
                    required
                    value={editing.fatherMobile}
                    onChange={(e) => setEditing({ ...editing, fatherMobile: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Mother&apos;s Name *</label>
                  <input
                    required
                    value={editing.motherName}
                    onChange={(e) => setEditing({ ...editing, motherName: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              {/* Full UP Address */}
              <div className="rounded-xl border border-slate-200 p-3">
                <p className="mb-2 font-bold text-slate-800">
                  Uttar Pradesh Residential Address
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
                  <div className="sm:col-span-2">
                    <label className="text-slate-600">Village / Mohalla *</label>
                    <input
                      required
                      value={editing.address?.villageMohalla || ''}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          address: { ...editing.address, villageMohalla: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600">Post *</label>
                    <input
                      required
                      value={editing.address?.post || ''}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          address: { ...editing.address, post: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600">Tehsil *</label>
                    <input
                      required
                      value={editing.address?.tehsil || ''}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          address: { ...editing.address, tehsil: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600">District & Pin *</label>
                    <div className="mt-1 flex gap-1">
                      <input
                        required
                        value={editing.address?.district || ''}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            address: { ...editing.address, district: e.target.value },
                          })
                        }
                        placeholder="District"
                        className="w-1/2 rounded-lg border border-slate-200 px-2 py-1.5"
                      />
                      <input
                        required
                        value={editing.address?.pinCode || ''}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            address: { ...editing.address, pinCode: e.target.value },
                          })
                        }
                        placeholder="Pin"
                        className="w-1/2 rounded-lg border border-slate-200 px-2 py-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Transport */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-slate-700">Bus / Van Route (Optional)</label>
                  <select
                    value={editing.transportRouteId || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, transportRouteId: e.target.value, transportStop: '' })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  >
                    <option value="">Self / No School Transport</option>
                    {data.transportRoutes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.routeNo} — {r.routeName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Pickup Stop</label>
                  <select
                    disabled={!selectedRoute}
                    value={editing.transportStop || ''}
                    onChange={(e) => setEditing({ ...editing, transportStop: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 disabled:bg-slate-50"
                  >
                    <option value="">Select Stop</option>
                    {(selectedRoute?.stops || []).map((st) => (
                      <option key={st.stopName} value={st.stopName}>
                        {st.stopName} (₹{st.monthlyFee}/mo)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-xl bg-orange-600 px-5 py-2 font-semibold text-white hover:bg-orange-700"
                >
                  <Plus className="h-4 w-4" /> Save Student Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Issue TC Modal */}
      {tcStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">
              Issue Transfer Certificate — {tcStudent.name}
            </h3>
            <p className="text-xs text-slate-500">
              SR No: {tcStudent.srNo} • PEN: {tcStudent.pen}
            </p>

            <form onSubmit={handleConfirmTC} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700">TC Number</label>
                  <input
                    required
                    value={tcForm.tcNo}
                    onChange={(e) => setTcForm({ ...tcForm, tcNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Book No</label>
                  <input
                    required
                    value={tcForm.bookNo}
                    onChange={(e) => setTcForm({ ...tcForm, bookNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700">Reason for Leaving</label>
                <input
                  required
                  value={tcForm.reason}
                  onChange={(e) => setTcForm({ ...tcForm, reason: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700">Dues Status</label>
                  <input
                    value={tcForm.duesCleared}
                    onChange={(e) => setTcForm({ ...tcForm, duesCleared: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Conduct</label>
                  <input
                    value={tcForm.conduct}
                    onChange={(e) => setTcForm({ ...tcForm, conduct: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setTcStudent(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-4 py-2 font-semibold text-white hover:bg-orange-700"
                >
                  Confirm & Print TC
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Modals */}
      {printTC && <TransferCertificatePrint student={printTC} onClose={() => setPrintTC(null)} />}
      {printCC && <CharacterCertificatePrint student={printCC} onClose={() => setPrintCC(null)} />}
      {printID && (
        <StudentIdCardPrint
          student={printID}
          session={data.activeSession}
          onClose={() => setPrintID(null)}
        />
      )}
    </div>
  );
}
