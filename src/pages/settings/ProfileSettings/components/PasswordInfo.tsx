import { Info } from 'lucide-react';

const PasswordInfo = () => {
  return (
    <div
      className="flex items-start gap-3 p-4 rounded-2xl"
      style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.15)' }}
    >
      <Info size={18} color="#38bdf8" className="shrink-0 mt-0.5" />
      <div>
        <p className="text-sky-300 text-xs font-semibold mb-1">Tips keamanan password</p>
        <ul className="text-slate-400 text-xs space-y-0.5 list-none">
          <li>· Minimal 8 karakter</li>
          <li>· Kombinasikan huruf besar, angka, dan simbol</li>
          <li>· Jangan gunakan password yang sama di tempat lain</li>
        </ul>
      </div>
    </div>
  );
};

export default PasswordInfo;
