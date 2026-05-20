import { Settings } from 'lucide-react';

const Header = () => {
  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-600 mb-4">
        <span>Dashboard</span>
        <span>/</span>
        <span>Pengaturan</span>
        <span>/</span>
        <span style={{ color: '#38bdf8' }}>Profil</span>
      </div>

      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
            boxShadow: '0 4px 16px rgba(56,189,248,0.25)',
          }}
        >
          <Settings size={20} color="white" />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg md:text-xl leading-tight">
            Pengaturan Profil
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">Kelola informasi akun dan keamanan Anda</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
