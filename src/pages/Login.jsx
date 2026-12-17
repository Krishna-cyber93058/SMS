import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  BookMarked,
  BookOpen,
  Building2,
  Bus,
  CheckCircle2,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  IndianRupee,
  Lock,
  Mail,
  Monitor,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { ROLE_HOME } from '../App';

const ROLE_ICONS = {
  manager: { icon: ShieldCheck, badge: 'bg-purple-100 text-purple-800', btn: 'bg-purple-600 hover:bg-purple-700' },
  principal: { icon: Building2, badge: 'bg-orange-100 text-orange-800', btn: 'bg-orange-600 hover:bg-orange-700' },
  vice_principal: { icon: UserCheck, badge: 'bg-amber-100 text-amber-800', btn: 'bg-amber-600 hover:bg-amber-700' },
  class_teacher: { icon: Users, badge: 'bg-emerald-100 text-emerald-800', btn: 'bg-emerald-600 hover:bg-emerald-700' },
  subject_teacher: { icon: BookOpen, badge: 'bg-teal-100 text-teal-800', btn: 'bg-teal-600 hover:bg-teal-700' },
  office_clerk: { icon: Award, badge: 'bg-sky-100 text-sky-800', btn: 'bg-sky-600 hover:bg-sky-700' },
  accountant: { icon: IndianRupee, badge: 'bg-indigo-100 text-indigo-800', btn: 'bg-indigo-600 hover:bg-indigo-700' },
  exam_incharge: { icon: FileSpreadsheet, badge: 'bg-fuchsia-100 text-fuchsia-800', btn: 'bg-fuchsia-600 hover:bg-fuchsia-700' },
  librarian: { icon: BookMarked, badge: 'bg-cyan-100 text-cyan-800', btn: 'bg-cyan-600 hover:bg-cyan-700' },
  lab_assistant: { icon: FlaskConical, badge: 'bg-lime-100 text-lime-800', btn: 'bg-lime-600 hover:bg-lime-700' },
  transport_incharge: { icon: Bus, badge: 'bg-yellow-100 text-yellow-800', btn: 'bg-yellow-600 hover:bg-yellow-700' },
  receptionist: { icon: UserPlus, badge: 'bg-pink-100 text-pink-800', btn: 'bg-pink-600 hover:bg-pink-700' },
  peon: { icon: Bell, badge: 'bg-stone-100 text-stone-800', btn: 'bg-stone-700 hover:bg-stone-800' },
  parent: { icon: GraduationCap, badge: 'bg-blue-100 text-blue-800', btn: 'bg-blue-600 hover:bg-blue-700' },
};

const CATEGORIES = [
  'All Roles',
  'Leadership & Management',
  'Teaching Faculty',
  'Administration & Finance',
  'Campus & Support Services',
  'Parent & Student',
];

export default function Login() {
  const { data, loginWithCredentials, loginAsRole } = useSchool();
  const navigate = useNavigate();
  const profile = data.schoolProfile;

  const [username, setUsername] = useState('manager@schoolerp.edu.in');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Roles');
  const [showMatrixModal, setShowMatrixModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginWithCredentials(username, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(ROLE_HOME[res.user.role] || '/principal');
  };

  const handleQuickLogin = (role) => {
    const user = loginAsRole(role);
    if (user) {
      navigate(ROLE_HOME[user.role] || '/principal');
    }
  };

  const visibleAccounts = data.demoAccounts.filter(
    (acc) => categoryFilter === 'All Roles' || acc.category === categoryFilter
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Banner */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                {profile.systemName}
              </h1>
              <p className="text-xs text-slate-500">
                Active School: <strong className="text-slate-700">{profile.schoolName}</strong> •{' '}
                {profile.board} • UDISE: {profile.udiseCode}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setShowMatrixModal(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Smartphone className="h-3.5 w-3.5" /> Web vs Mobile App Role Guide
            </button>
            <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 font-semibold text-orange-700">
              Session: {data.activeSession}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: System Overview + Credentials Login */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/20 px-3 py-1 text-xs font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                White-Label UP & Indian School ERP
              </div>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight">
                {profile.systemName}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Complete end-to-end static demo covering all 14 UP school roles: Manager, Principal,
                Vice Principal, Class & Subject Teachers, Office Clerk, Accountant, Exam Incharge,
                Librarian, Lab Assistant, Transport Incharge, Receptionist, Peon & Parent.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-lg font-extrabold text-amber-300">14 Roles</p>
                  <p className="text-[11px] text-slate-300">Full Web Portals</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-lg font-extrabold text-emerald-300">8 Roles</p>
                  <p className="text-[11px] text-slate-300">Android Mobile App</p>
                </div>
              </div>
            </div>

            {/* Credentials Login Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900">Portal Sign In</h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter credentials or use any One-Click Role Card on the right.
              </p>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    User ID / School Email
                  </label>
                  <div className="mt-1 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-orange-500 focus-within:bg-white">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="ml-2.5 w-full bg-transparent text-sm text-slate-900 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Password</label>
                  <div className="mt-1 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-orange-500 focus-within:bg-white">
                    <Lock className="h-4 w-4 text-slate-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="ml-2.5 w-full bg-transparent text-sm text-slate-900 focus:outline-none"
                      required
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Demo password for all 14 accounts: <code className="font-semibold">password123</code>
                  </p>
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Sign In to Portal <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Right: 14 One-Click Role Demo Cards */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
                  All 14 UP School Role Logins (One-Click Demo)
                </h3>
                <p className="text-xs text-slate-500">
                  Includes platform tag showing Web-Primary vs Web + Android App availability
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" /> End-to-End Linked Data
              </span>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    categoryFilter === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {visibleAccounts.map((acc) => {
                const style = ROLE_ICONS[acc.role] || ROLE_ICONS.principal;
                const Icon = style.icon;
                const hasApp = acc.platforms?.includes('App');
                return (
                  <div
                    key={acc.role}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 transition hover:border-orange-300 hover:bg-slate-50"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.badge}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-xs font-extrabold text-slate-900">{acc.label}</p>
                        </div>
                        <p className="truncate text-[11px] text-slate-500">{acc.subtitle}</p>
                        <div className="mt-1 flex items-center gap-1">
                          <span className="inline-flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-700">
                            <Monitor className="h-2.5 w-2.5" /> Web
                          </span>
                          {hasApp && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800">
                              <Smartphone className="h-2.5 w-2.5" /> Android App
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickLogin(acc.role)}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-white transition ${style.btn}`}
                    >
                      Enter
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Platform Role Guide Modal */}
      {showMatrixModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Web Portal vs Android Mobile App — Role Allocation
                </h3>
                <p className="text-xs text-slate-500">
                  Designed for real Uttar Pradesh school operations (documented in docs/ROLE_PLATFORM_MATRIX.md)
                </p>
              </div>
              <button onClick={() => setShowMatrixModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <h4 className="font-extrabold text-emerald-900">
                  Android Mobile App + Web Portal (8 Mobile-Enabled Roles)
                </h4>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-emerald-800">
                  <li><strong>1. Parent:</strong> Primary App (Attendance, UPI Fees, Homework, Marksheet, Live Bus)</li>
                  <li><strong>2. Manager:</strong> Executive KPIs, Payroll/Expense/Concession Approvals on the go</li>
                  <li><strong>3. Principal:</strong> Attendance %, Leave Approvals, Exam Publish & Circulars</li>
                  <li><strong>4. Vice Principal:</strong> Absent Teacher Proxy Assignment & Discipline Log</li>
                  <li><strong>5. Class Teacher:</strong> Daily Class Attendance + SMS, Leave Approvals, Homework</li>
                  <li><strong>6. Subject Teacher:</strong> Period Timetable, Proxy Alerts, Marks & Syllabus</li>
                  <li><strong>7. Transport Incharge:</strong> Live Bus Trip Status, Delay Alerts & Driver Call</li>
                  <li><strong>8. Peon:</strong> Primary App for Bell Schedule, Circular/Dak Delivery & Gate Checks</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="font-extrabold text-slate-900">
                  Web Portal Primary / Desk Roles (6 Desktop Office Roles)
                </h4>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-slate-700">
                  <li><strong>9. Office Clerk:</strong> SR Register, UDISE+ PEN/APAAR, TC/CC/ID Printing, Dak</li>
                  <li><strong>10. Accountant:</strong> Fee Counter, Dual-Copy Receipts, Cashbook & Payroll Prep</li>
                  <li><strong>11. Examination Incharge:</strong> Date Sheets, Seating Plan, Admit Cards, Tabulation</li>
                  <li><strong>12. Librarian:</strong> ISBN Book Catalog, Issue/Return Counter & Fines</li>
                  <li><strong>13. Lab Assistant:</strong> Physics/Chem/Bio/CS Stock & Practical Apparatus Issue</li>
                  <li><strong>14. Front Desk / Receptionist:</strong> Admission Enquiries, Visitor & Pickup Gate Passes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
