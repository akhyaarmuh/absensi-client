import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router';

interface BottomNavProps {
  navList: {
    id: string;
    label: string;
    icon: LucideIcon;
  }[];
}

const BottomNav: React.FC<BottomNavProps> = ({ navList }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 flex lg:hidden bg-[rgba(11,17,32,0.97)] backdrop-blur-[20px] border-t border-white/8">
      {navList.slice(0, 5).map((item) => (
        <NavLink
          key={item.id}
          to={item.id}
          end={item.id === '/dashboard' ? true : false}
          className={({
            isActive,
          }) => `flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors ${isActive ? 'text-[#38bdf8]' : 'text-[#475569]'}
          `}
        >
          <item.icon
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          />
          <span className="text-[10px] font-medium leading-tight">{item.label.split(' ')[0]}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
