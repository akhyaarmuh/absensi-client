import { GraduationCap } from 'lucide-react';
import { Outlet } from 'react-router';

const Layout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[linear-gradient(135deg,#0f172a_0%,#1e3a5f_50%,#0f172a_100%)] font-['Georgia'] serif">
      <div className="fixed top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-150 h-150 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 bg-[linear-gradient(135deg,#38bdf8,#6366f1)] shadow-[0_8px_32px_rgba(56,189,248,0.3)]">
            <GraduationCap
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="white"
              className="w-8 h-8"
            />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-[-0.5px]">EduManage</h1>
          <p className="text-slate-400 mt-1 text-sm">Sistem Manajemen Sekolah</p>
        </div>

        <Outlet />

        <p className="text-center text-slate-600 text-xs mt-6">
          © 2025 EduManage · Sistem Manajemen Sekolah
        </p>
      </div>
    </div>
  );
};

export default Layout;
