import { GraduationCap, ShieldCheck, UserRound } from 'lucide-react';

const loginOption = [
  {
    label: 'Admin',
    icon: ShieldCheck,
  },
  {
    label: 'Guru',
    icon: GraduationCap,
  },
  {
    label: 'Siswa',
    icon: UserRound,
  },
];

const LoginOptionButton = () => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {loginOption.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          className="btn btn-sm flex flex-col items-center gap-1 h-auto py-2 border text-slate-300 hover:text-white transition-all"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderColor: 'rgba(255,255,255,0.1)',
            borderRadius: '10px',
            fontSize: '11px',
          }}
        >
          <Icon
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4"
          />
          {label}
        </button>
      ))}
    </div>
  );
};

export default LoginOptionButton;
