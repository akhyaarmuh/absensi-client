import { Link } from 'react-router';

const Header = () => {
  return (
    <>
      <h2 className="text-xl font-semibold text-white mb-1">Buat Akun Baru</h2>
      <p className="text-slate-400 text-sm mb-6">
        Sudah punya akun?{' '}
        <Link to="/login" className="text-sky-400 hover:text-sky-300 transition-colors font-medium">
          Masuk di sini
        </Link>
      </p>
    </>
  );
};

export default Header;
