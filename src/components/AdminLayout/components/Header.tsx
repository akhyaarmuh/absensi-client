import { Bell, Menu, Search } from 'lucide-react';

interface HeaderProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ setDrawerOpen, setSidebarOpen }) => {
  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 shrink-0 h-16 border-b border-white/[0.07] bg-white/2 sticky top-0 w-full z-40">
      {/* bg-white/10 backdrop-blur-xl */}
      <div className="flex items-center gap-3">
        <button
          className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          onClick={() => {
            if (window.innerWidth < 1024) setDrawerOpen(true);
            else setSidebarOpen((v) => !v);
          }}
        >
          <Menu
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          />
        </button>
        <div>
          <h1 className="text-white font-semibold text-base md:text-lg leading-tight">
            Dashboard Admin
          </h1>
          <p className="text-slate-500 text-xs hidden sm:block">T.A 2024/2025 · Semester Genap</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {/* Search hidden on xs */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/9 w-50">
          <Search
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 text-slate-500 shrink-0"
          />
          <input
            type="text"
            placeholder="Cari siswa, guru..."
            className="bg-transparent outline-none text-sm text-white placeholder:text-slate-600 w-full"
          />
        </div>
        <button className="relative p-2 rounded-xl text-slate-400 hover:text-white transition-colors bg-white/5 border border-white/9 cursor-pointer">
          <Bell
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-400" />
        </button>
      </div>
    </header>
  );
};

export default Header;
