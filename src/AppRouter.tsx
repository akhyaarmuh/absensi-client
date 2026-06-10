import { BrowserRouter, Route, Routes } from 'react-router';

import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';

import { LoginPage, RegisterPage } from './pages/users';

import Dashboard from './pages/dashboard';
import { GradeList } from './pages/grades';
import { ClassroomList, ClassroomPage } from './pages/classrooms';
import ProfileSettings from './pages/settings/ProfileSettings';
import SchoolSettings from './pages/settings/SchoolSettings';
import Dummy from './pages/students/Dummy';
import { StudentList } from './pages/students';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="register" element={<RegisterPage />} />
          <Route path="login" element={<LoginPage />} />
        </Route>
        <Route path="dashboard" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="grades" element={<GradeList />} />
          <Route path="classrooms" element={<Dummy />} />
          <Route path="students" element={<StudentList />} />
          <Route path="students" element={<Dummy />} />
          <Route path="profile/settings" element={<ProfileSettings />} />
          <Route path="school/settings" element={<SchoolSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
