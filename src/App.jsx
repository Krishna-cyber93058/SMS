import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import DashboardLayout from './components/layout/DashboardLayout';
import Login from './pages/Login';

// Manager (Top Level)
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ManagerApprovals from './pages/manager/ManagerApprovals';
import BranchManagement from './pages/superadmin/BranchManagement';
import GlobalSettings from './pages/superadmin/GlobalSettings';

// Principal & Shared Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import MasterSetup from './pages/admin/MasterSetup';
import StudentManagement from './pages/admin/StudentManagement';
import AttendanceLeaveRoster from './pages/admin/AttendanceLeaveRoster';
import TimetableMaster from './pages/admin/TimetableMaster';
import FeeManagement from './pages/admin/FeeManagement';
import ExaminationMarks from './pages/admin/ExaminationMarks';
import TransportNotices from './pages/admin/TransportNotices';

// Vice Principal
import VicePrincipalDashboard from './pages/leadership/VicePrincipalDashboard';
import AcademicDisciplineOps from './pages/leadership/AcademicDisciplineOps';

// Class Teacher & Subject Teacher
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import ClassTeacherRoster from './pages/teacher/ClassTeacherRoster';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import TeacherHomework from './pages/teacher/TeacherHomework';
import TeacherMarksEntry from './pages/teacher/TeacherMarksEntry';
import TeacherLeaveTimetable from './pages/teacher/TeacherLeaveTimetable';

// Specialized Department Portals
import OfficeClerkPortal from './pages/departments/OfficeClerkPortal';
import AccountantFinancePortal from './pages/departments/AccountantFinancePortal';
import ExamInchargePortal from './pages/departments/ExamInchargePortal';
import LibrarianPortal from './pages/departments/LibrarianPortal';
import LabAssistantPortal from './pages/departments/LabAssistantPortal';
import TransportInchargePortal from './pages/departments/TransportInchargePortal';
import ReceptionPortal from './pages/departments/ReceptionPortal';
import PeonPortal from './pages/departments/PeonPortal';

// Parent / Student
import ParentDashboard from './pages/parent/ParentDashboard';
import ParentAttendanceLeave from './pages/parent/ParentAttendanceLeave';
import ParentFees from './pages/parent/ParentFees';
import ParentAcademics from './pages/parent/ParentAcademics';
import ParentNoticesTransport from './pages/parent/ParentNoticesTransport';

export const ROLE_HOME = {
  manager: '/manager',
  principal: '/principal',
  vice_principal: '/vice-principal',
  class_teacher: '/class-teacher',
  subject_teacher: '/subject-teacher',
  office_clerk: '/clerk',
  accountant: '/accountant',
  exam_incharge: '/exam-cell',
  librarian: '/library',
  lab_assistant: '/lab',
  transport_incharge: '/transport',
  receptionist: '/reception',
  peon: '/peon',
  parent: '/parent',
};

function ProtectedRoute({ allowedRoles, children }) {
  const { currentUser } = useSchool();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to={ROLE_HOME[currentUser.role] || '/login'} replace />;
  }
  return children;
}

function RootRedirect() {
  const { currentUser } = useSchool();
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_HOME[currentUser.role] || '/login'} replace />;
}

export default function App() {
  return (
    <SchoolProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<RootRedirect />} />

          {/* 1. Manager (Top Level) Portal */}
          <Route
            path="/manager"
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ManagerDashboard />} />
            <Route path="approvals" element={<ManagerApprovals />} />
            <Route path="branches" element={<BranchManagement />} />
            <Route path="settings" element={<GlobalSettings />} />
          </Route>

          {/* 2. Principal Portal */}
          <Route
            path="/principal"
            element={
              <ProtectedRoute allowedRoles={['principal']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="master-setup" element={<MasterSetup />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="attendance" element={<AttendanceLeaveRoster />} />
            <Route path="timetable" element={<TimetableMaster />} />
            <Route path="fees" element={<FeeManagement />} />
            <Route path="exams" element={<ExaminationMarks />} />
            <Route path="transport-notices" element={<TransportNotices />} />
          </Route>

          {/* 3. Vice Principal Portal */}
          <Route
            path="/vice-principal"
            element={
              <ProtectedRoute allowedRoles={['vice_principal']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<VicePrincipalDashboard />} />
            <Route path="attendance" element={<AttendanceLeaveRoster />} />
            <Route path="timetable" element={<TimetableMaster />} />
            <Route path="academics" element={<AcademicDisciplineOps />} />
            <Route path="notices" element={<TransportNotices />} />
          </Route>

          {/* 4. Class Teacher Portal */}
          <Route
            path="/class-teacher"
            element={
              <ProtectedRoute allowedRoles={['class_teacher']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<TeacherDashboard />} />
            <Route path="roster" element={<ClassTeacherRoster />} />
            <Route path="attendance" element={<TeacherAttendance />} />
            <Route path="homework" element={<TeacherHomework />} />
            <Route path="marks" element={<TeacherMarksEntry />} />
            <Route path="leave-timetable" element={<TeacherLeaveTimetable />} />
          </Route>

          {/* 5. Subject Teacher Portal */}
          <Route
            path="/subject-teacher"
            element={
              <ProtectedRoute allowedRoles={['subject_teacher']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<TeacherDashboard />} />
            <Route path="homework" element={<TeacherHomework />} />
            <Route path="marks" element={<TeacherMarksEntry />} />
            <Route path="leave-timetable" element={<TeacherLeaveTimetable />} />
          </Route>

          {/* 6. Office Clerk Portal */}
          <Route
            path="/clerk"
            element={
              <ProtectedRoute allowedRoles={['office_clerk']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<OfficeClerkPortal />} />
            <Route path="students" element={<StudentManagement />} />
            <Route path="notices" element={<TransportNotices />} />
          </Route>

          {/* 7. Accountant Portal */}
          <Route
            path="/accountant"
            element={
              <ProtectedRoute allowedRoles={['accountant']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AccountantFinancePortal />} />
            <Route path="fees" element={<FeeManagement />} />
          </Route>

          {/* 8. Examination Incharge Portal */}
          <Route
            path="/exam-cell"
            element={
              <ProtectedRoute allowedRoles={['exam_incharge']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ExamInchargePortal />} />
            <Route path="marks" element={<ExaminationMarks />} />
          </Route>

          {/* 9. Librarian Portal */}
          <Route
            path="/library"
            element={
              <ProtectedRoute allowedRoles={['librarian']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<LibrarianPortal />} />
          </Route>

          {/* 10. Lab Assistant Portal */}
          <Route
            path="/lab"
            element={
              <ProtectedRoute allowedRoles={['lab_assistant']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<LabAssistantPortal />} />
          </Route>

          {/* 11. Transport Incharge Portal */}
          <Route
            path="/transport"
            element={
              <ProtectedRoute allowedRoles={['transport_incharge']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<TransportInchargePortal />} />
            <Route path="routes" element={<TransportNotices />} />
          </Route>

          {/* 12. Front Desk / Receptionist Portal */}
          <Route
            path="/reception"
            element={
              <ProtectedRoute allowedRoles={['receptionist']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ReceptionPortal />} />
          </Route>

          {/* 13. Peon Portal */}
          <Route
            path="/peon"
            element={
              <ProtectedRoute allowedRoles={['peon']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PeonPortal />} />
          </Route>

          {/* 14. Parent Portal */}
          <Route
            path="/parent"
            element={
              <ProtectedRoute allowedRoles={['parent']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<ParentDashboard />} />
            <Route path="attendance" element={<ParentAttendanceLeave />} />
            <Route path="fees" element={<ParentFees />} />
            <Route path="academics" element={<ParentAcademics />} />
            <Route path="notices-transport" element={<ParentNoticesTransport />} />
          </Route>

          <Route path="*" element={<RootRedirect />} />
        </Routes>
      </BrowserRouter>
    </SchoolProvider>
  );
}
