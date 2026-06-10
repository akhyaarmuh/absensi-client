import { LayersPlus, Plus } from 'lucide-react';
import Head from '../../../components/Header';
import Button from '../../../components/Button';

const openAdd = () => {
  const dialog = document.querySelector('#create_modal') as HTMLDialogElement;
  if (dialog) dialog.show();
};

const Header = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <Head icon={LayersPlus} label="Data Tingkatan" title="Kelola data tingkatan" />

      <Button
        onClick={openAdd}
        className="px-4 text-sm font-semibold transition-opacity hover:opacity-90"
        style={{
          background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
          boxShadow: '0 4px 16px rgba(56,189,248,0.25)',
        }}
      >
        <Plus size={16} />
        Tambah Tingkatan
      </Button>
    </div>
  );
};

export default Header;
