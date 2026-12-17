import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Award,
  Bell,
  BookMarked,
  BookOpen,
  Building2,
  Bus,
  CalendarCheck,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  Home,
  IndianRupee,
  LayoutDashboard,
  Megaphone,
  Repeat,
  Settings,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

const ROLE_MENUS = {
  manager: [
    { to: '/manager', label: 'Manager Dashboard', icon: LayoutDashboard, end: true },
    { to: '/manager/approvals', label: 'Sanctions & Approvals', icon: ClipboardCheck },
    { to: '/manager/branches', label: 'Branch Management', icon: Building2 },
    { to: '/manager/settings', label: 'School Profile & Access', icon: ShieldCheck },
  ],
  principal: [
    { to: '/principal', label: 'Principal Dashboard', icon: LayoutDashboard, end: true },
    { to: '/principal/master-setup', label: 'Master Data Setup', icon: SlidersHorizontal },
    { to: '/principal/students', label: 'Student Admission & SIS', icon: Users },
    { to: '/principal/attendance', label: 'Attendance & Proxy Roster', icon: CalendarCheck },
    { to: '/principal/timetable', label: 'Timetable & Bell Master', icon: CalendarClock },
    { to: '/principal/fees', label: 'Fee Overview & Counter', icon: IndianRupee },
    { to: '/principal/exams', label: 'Exams & Marksheets', icon: FileSpreadsheet },
    { to: '/principal/transport-notices', label: 'Transport & Notices', icon: Bus },
  ],
  vice_principal: [
    { to: '/vice-principal', label: 'VP Academic Dashboard', icon: LayoutDashboard, end: true },
    { to: '/vice-principal/attendance', label: 'Proxy & Leave Roster', icon: Repeat },
    { to: '/vice-principal/timetable', label: 'Timetable & Bell Schedule', icon: CalendarClock },
    { to: '/vice-principal/academics', label: 'Syllabus & Discipline', icon: ShieldAlert },
    { to: '/vice-principal/notices', label: 'Circulars & PTM', icon: Megaphone },
  ],
  class_teacher: [
    { to: '/class-teacher', label: 'Class Teacher Home', icon: LayoutDashboard, end: true },
    { to: '/class-teacher/roster', label: 'My Class & Leaves', icon: Users },
    { to: '/class-teacher/attendance', label: 'Daily Attendance', icon: UserCheck },
    { to: '/class-teacher/homework', label: 'Homework & Diary', icon: BookOpen },
    { to: '/class-teacher/marks', label: 'Exam Marks Entry', icon: ClipboardList },
    { to: '/class-teacher/leave-timetable', label: 'My Leave & Timetable', icon: CalendarClock },
  ],
  subject_teacher: [
    { to: '/subject-teacher', label: 'Subject Teacher Home', icon: LayoutDashboard, end: true },
    { to: '/subject-teacher/homework', label: 'Homework & Syllabus', icon: BookOpen },
    { to: '/subject-teacher/marks', label: 'Subject Marks Entry', icon: ClipboardList },
    { to: '/subject-teacher/leave-timetable', label: 'My Schedule & Leave', icon: CalendarClock },
  ],
  office_clerk: [
    { to: '/clerk', label: 'Clerk Office Desk', icon: LayoutDashboard, end: true },
    { to: '/clerk/students', label: 'SR, Admissions, TC & ID', icon: Users },
    { to: '/clerk/notices', label: 'School Notices', icon: Megaphone },
  ],
  accountant: [
    { to: '/accountant', label: 'Accounts & Payroll', icon: LayoutDashboard, end: true },
    { to: '/accountant/fees', label: 'Fee Counter & Receipts', icon: IndianRupee },
  ],
  exam_incharge: [
    { to: '/exam-cell', label: 'Exam Cell Control', icon: LayoutDashboard, end: true },
    { to: '/exam-cell/marks', label: 'Tabulation & Marksheets', icon: Award },
  ],
  librarian: [
    { to: '/library', label: 'Library Issue & Catalog', icon: BookMarked, end: true },
  ],
  lab_assistant: [
    { to: '/lab', label: 'Lab Stock & Practicals', icon: FlaskConical, end: true },
  ],
  transport_incharge: [
    { to: '/transport', label: 'Live Fleet & Compliance', icon: LayoutDashboard, end: true },
    { to: '/transport/routes', label: 'Route & Fee Master', icon: Bus },
  ],
  receptionist: [
    { to: '/reception', label: 'Front Desk & Gate Pass', icon: UserPlus, end: true },
  ],
  peon: [
    { to: '/peon', label: 'Duty & Bell Schedule', icon: Bell, end: true },
  ],
  parent: [
    { to: '/parent', label: 'Parent Overview', icon: Home, end: true },
    { to: '/parent/attendance', label: 'Attendance & Leave', icon: CalendarCheck },
    { to: '/parent/fees', label: 'Fee Dues & Receipts', icon: IndianRupee },
    { to: '/parent/academics', label: 'Report Card & Homework', icon: GraduationCap },
    { to: '/parent/notices-transport', label: 'Notices & Bus Route', icon: Megaphone },
  ],
};

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { data, currentUser } = useSchool();
  const menuItems = ROLE_MENUS[currentUser?.role] || [];
  const profile = data.schoolProfile;

  const navContent = (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 font-bold text-white shadow-md">
            <GraduationCap className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold tracking-tight text-white">
                {profile.systemName}
              </p>
              <p className="truncate text-[11px] text-amber-400">{profile.board}</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* School Info Pill */}
      {!collapsed && (
        <div className="mx-3 mt-3 rounded-xl border border-slate-800 bg-slate-800/60 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Active Institution
          </p>
          <p className="mt-0.5 truncate text-xs font-semibold text-white">
            {profile.schoolName}
          </p>
          <p className="truncate text-[11px] text-slate-400">
            {profile.city} • UDISE: {profile.udiseCode}
          </p>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-2.5 pb-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                } ${collapsed ? 'justify-center px-2' : ''}`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse Toggle (Desktop) */}
      <div className="hidden border-t border-slate-800 p-3 lg:flex lg:items-center lg:justify-between">
        {!collapsed && (
          <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Settings className="h-3.5 w-3.5" /> LocalStorage Demo
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`no-print hidden shrink-0 transition-all duration-200 lg:block ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[85vw]">{navContent}</div>
        </div>
      )}
    </>
  );
}
