import { Link } from 'react-router';

const Terms = () => {
  return (
    <div className="flex items-start gap-2 pt-1">
      <input
        required
        type="checkbox"
        className="checkbox checkbox-sm mt-0.5"
        style={{ borderColor: 'rgba(255,255,255,0.2)' }}
      />
      <p className="text-slate-400 text-xs leading-relaxed">
        Dengan mendaftar, saya menyetujui{' '}
        <Link to="#" className="text-sky-400 hover:text-sky-300">
          Syarat & Ketentuan
        </Link>{' '}
        dan{' '}
        <Link to="#" className="text-sky-400 hover:text-sky-300">
          Kebijakan Privasi
        </Link>
      </p>
    </div>
  );
};

export default Terms;
