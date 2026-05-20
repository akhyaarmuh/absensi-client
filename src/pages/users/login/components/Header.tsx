import { Link } from 'react-router';

const Header = () => {
  return (
    <>
      <h2 className="text-xl font-semibold text-white mb-1">Selamat Datang Kembali</h2>
      <p className="text-slate-400 text-sm mb-6">
        Belum punya akun?{' '}
        <Link
          to="/register"
          className="text-sky-400 hover:text-sky-300 transition-colors font-medium"
        >
          Daftar di sini
        </Link>
      </p>
    </>
  );
};

export default Header;
