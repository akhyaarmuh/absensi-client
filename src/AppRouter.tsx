import { BrowserRouter, Route, Routes } from 'react-router';
import { LoginPage, RegisterPage } from './pages/users';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/dashboard';
import { StudentList } from './pages/students';
import { ClassroomList } from './pages/classrooms';
import ProfileSettings from './pages/settings/ProfileSettings';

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
          <Route path="classrooms" element={<ClassroomList />} />
          <Route path="students" element={<StudentList />} />
          <Route path="profile/settings" element={<ProfileSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
