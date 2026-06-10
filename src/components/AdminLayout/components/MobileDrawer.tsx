import { GraduationCap, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router';

interface MobileDrawerProps {
  isDrawerOpen: boolean;
  navList: {
    id: string;
    label: string;
    icon: LucideIcon;
  }[];
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({ isDrawerOpen, navList }) => {
  return (
    <div
      className={`z-50 fixed inset-y-0 left-0 w-64 lg:hidden flex flex-col transition-transform duration-300 bg-[rgba(11,17,32,0.98)] backdrop-blur-[20px] border-r border-white/[0.07] ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b shrink-0 h-16 border-white/[0.07]">
        <div className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-[linear-gradient(135deg,#38bdf8,#6366f1)] shadow-[0_4px_15px_rgba(56,189,248,0.3)]">
          <GraduationCap
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="white"
            className="w-5 h-5"
          />
        </div>
        <div>
          <p className="font-bold text-white text-sm">EduManage</p>
          <p className="text-slate-500 text-xs">Admin Panel</p>
        </div>
      </div>
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navList.map((item) => (
          <NavLink
            key={item.id}
            to={item.id}
            end={item.id === '/dashboard' ? true : false}
            className={({
              isActive,
            }) => `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 text-left border-l-2 ${isActive ? 'text-[#38bdf8] border-l-[#38bdf8] bg-[linear-gradient(135deg,rgba(56,189,248,0.15),rgba(99,102,241,0.15))]' : 'text-[#475569] border-l-transparent'}
          `}
          >
            <span className="shrink-0">
              <item.icon
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-5 h-5"
              />
            </span>
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t shrink-0 border-white/[0.07]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 bg-[linear-gradient(135deg,#38bdf8,#6366f1)]">
            A
          </div>
          <div className="overflow-hidden">
            <p className="text-white text-xs font-semibold truncate">Admin Sekolah</p>
            <p className="text-slate-500 text-xs truncate">admin@sekolah.sch.id</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileDrawer;
