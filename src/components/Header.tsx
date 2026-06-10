import type { LucideIcon } from 'lucide-react';

interface HeaderProps {
  icon: LucideIcon;
  label: string;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ icon: Icon, label, title }) => {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
          boxShadow: '0 4px 16px rgba(56,189,248,0.25)',
        }}
      >
        <Icon size={20} color="white" />
      </div>
      <div>
        <h1 className="text-white font-bold text-lg md:text-xl leading-tight">{label}</h1>
        <p className="text-slate-500 text-xs mt-0.5">{title}</p>
      </div>
    </div>
  );
};

export default Header;
