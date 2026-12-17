import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Calendar,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  Smartphone,
  UserCheck,
  X,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

const ROLE_BADGE_MAP = {
  manager: { label: 'Manager • Top Level', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  principal: { label: 'Principal • Campus Head', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  vice_principal: { label: 'Vice Principal', color: 'bg-amber-100 text-amber-800 border-amber-200' },
  class_teacher: { label: 'Class Teacher', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  subject_teacher: { label: 'Subject Teacher', color: 'bg-teal-100 text-teal-800 border-teal-200' },
  office_clerk: { label: 'Office Clerk', color: 'bg-sky-100 text-sky-800 border-sky-200' },
  accountant: { label: 'Accountant', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  exam_incharge: { label: 'Exam Incharge', color: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200' },
  librarian: { label: 'Librarian', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
  lab_assistant: { label: 'Lab Assistant', color: 'bg-lime-100 text-lime-800 border-lime-200' },
  transport_incharge: { label: 'Transport Incharge', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  receptionist: { label: 'Front Desk / Reception', color: 'bg-pink-100 text-pink-800 border-pink-200' },
  peon: { label: 'Peon / Support Staff', color: 'bg-stone-100 text-stone-800 border-stone-300' },
  parent: { label: 'Parent / Guardian', color: 'bg-blue-100 text-blue-800 border-blue-200' },
};

export default function Navbar({ onOpenMobileMenu }) {
  const { data, currentUser, setActiveSession, resetDemoData, logout } = useSchool();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const badge = ROLE_BADGE_MAP[currentUser?.role] || ROLE_BADGE_MAP.principal;
  const platforms = currentUser?.platforms || ['Web'];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const stuMatches = data.students
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.srNo.toLowerCase().includes(q) ||
          s.pen.toLowerCase().includes(q) ||
          `${s.className} ${s.section}`.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((s) => ({
        id: s.id,
        type: 'Student',
        title: s.name,
        subtitle: `SR: ${s.srNo} • ${s.className}-${s.section}`,
        route:
          currentUser?.role === 'principal'
            ? '/principal/students'
            : currentUser?.role === 'office_clerk'
            ? '/clerk/students'
            : null,
      }));

    const staffMatches = data.staff
      .filter(
        (st) =>
          st.name.toLowerCase().includes(q) ||
          st.designation.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((st) => ({
        id: st.id,
        type: 'Staff',
        title: st.name,
        subtitle: `${st.designation} • ${st.assignedClass || st.department}`,
        route: currentUser?.role === 'principal' ? '/principal/attendance' : null,
      }));

    const noticeMatches = data.notices
      .filter((n) => n.title.toLowerCase().includes(q))
      .slice(0, 2)
      .map((n) => ({
        id: n.id,
        type: 'Notice',
        title: n.title,
        subtitle: `${n.category} • ${n.date}`,
        route:
          currentUser?.role === 'principal'
            ? '/principal/transport-notices'
            : currentUser?.role === 'parent'
            ? '/parent/notices-transport'
            : null,
      }));

    return [...stuMatches, ...staffMatches, ...noticeMatches];
  }, [searchQuery, data.students, data.staff, data.notices, currentUser?.role]);

  const handleResetDemo = () => {
    if (window.confirm('Restore all demo data across all 14 roles to initial UP School seed state?')) {
      resetDemoData();
    }
  };

  return (
    <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      {/* Left: Hamburger + Role Badge + Session Switcher */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <span
          className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold sm:inline-flex ${badge.color}`}
        >
          <UserCheck className="h-3.5 w-3.5" />
          {badge.label}
        </span>

        <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 xl:inline-flex">
          <Smartphone className="h-3 w-3 text-slate-500" />
          {platforms.includes('App') ? 'Web + Android App' : 'Web Portal Primary'}
        </span>

        {/* Academic Session Switcher */}
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
          <Calendar className="h-3.5 w-3.5 text-orange-600" />
          <span className="hidden text-xs font-medium text-slate-500 md:inline">Session:</span>
          <select
            value={data.activeSession}
            onChange={(e) => setActiveSession(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none"
            aria-label="Academic Session"
          >
            {data.sessions.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center/Right: Quick Search + Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative hidden md:block">
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-orange-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-100">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSearchDropdown(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              placeholder="Search SR No, PEN, Student, Staff..."
              className="ml-2 w-48 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none lg:w-60"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchDropdown(false);
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {showSearchDropdown && searchQuery.trim() !== '' && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Quick Search Results
              </p>
              {searchResults.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-slate-500">
                  No records matching &quot;{searchQuery}&quot;
                </p>
              ) : (
                <div className="mt-1 space-y-1">
                  {searchResults.map((res) => (
                    <button
                      key={`${res.type}-${res.id}`}
                      onClick={() => {
                        setShowSearchDropdown(false);
                        setSearchQuery('');
                        if (res.route) navigate(res.route);
                      }}
                      className="flex w-full items-start justify-between rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-800">{res.title}</p>
                        <p className="truncate text-[11px] text-slate-500">{res.subtitle}</p>
                      </div>
                      <span className="ml-2 shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        {res.type}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
            title="Notifications & Circulars"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <p className="text-xs font-bold text-slate-800">Recent Circulars & Alerts</p>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                {data.notices.slice(0, 4).map((n) => (
                  <div key={n.id} className="rounded-lg bg-slate-50 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase text-orange-600">
                        {n.category}
                      </span>
                      <span className="text-[10px] text-slate-400">{n.date}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-slate-800">{n.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reset Demo Data */}
        <button
          onClick={handleResetDemo}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
          title="Restore initial UP School demo seed data"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset Demo</span>
        </button>

        {/* User Profile & Logout */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-2 sm:pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
            {currentUser?.avatarInitials || 'U'}
          </div>
          <div className="hidden text-left xl:block">
            <p className="max-w-[140px] truncate text-xs font-semibold text-slate-800">
              {currentUser?.name}
            </p>
            <p className="max-w-[140px] truncate text-[10px] text-slate-500">
              {currentUser?.designation}
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
