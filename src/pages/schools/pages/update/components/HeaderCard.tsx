import { School } from 'lucide-react';

const HeaderCard = () => {
  return (
    <div
      className="flex items-center gap-3 px-5 md:px-7 py-4 border-b"
      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center"
        style={{ background: 'rgba(56,189,248,0.12)' }}
      >
        <School size={15} color="#38bdf8" />
      </div>
      <div>
        <p className="text-white text-sm font-semibold">Data Sekolah</p>
        <p className="text-slate-500 text-xs">Informasi identitas sekolah</p>
      </div>
    </div>
  );
};

export default HeaderCard;
