import { Landmark, LayoutDashboard, UserCog, Users } from 'lucide-react';
import { useState } from 'react';
import { Outlet } from 'react-router';
import BottomNav from './components/BottomNav';
import MobileBackdrop from './components/MobileBackdrop';
import MobileDrawer from './components/MobileDrawer';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

const navList = [
  {
    id: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    id: '/dashboard/classrooms',
    label: 'Kelas',
    icon: Landmark,
  },
  {
    id: '/dashboard/students',
    label: 'Siswa',
    icon: Users,
  },
  {
    id: '/dashboard/profile/settings',
    label: 'Profil',
    icon: UserCog,
  },
];

export default function AdminDashboard() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-[#0b1120] font-['Georgia'] serif text-slate-200">
      {isDrawerOpen && <MobileBackdrop setDrawerOpen={setDrawerOpen} />}

      <MobileDrawer isDrawerOpen={isDrawerOpen} navList={navList} />

      <Sidebar isSidebarOpen={isSidebarOpen} navList={navList} />

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <Header setDrawerOpen={setDrawerOpen} setSidebarOpen={setSidebarOpen} />

        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 pb-20 lg:pb-6">
          <Outlet />
        </main>
      </div>

      <BottomNav navList={navList} />
    </div>
  );
}
