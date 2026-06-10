import { GraduationCap, Pencil, Trash2 } from 'lucide-react';
import ListSkeleton from './ListSkeleton';
import type { SearchItemResponse } from '../../../lib/api/GradeApi';

interface ListProps {
  setSelected: React.Dispatch<React.SetStateAction<SearchItemResponse>>;
  isLoading: boolean;
  data: SearchItemResponse[];
}

const List: React.FC<ListProps> = ({ setSelected, isLoading, data }) => {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
      }}
    >
      <div className="p-4">
        {isLoading ? (
          <ListSkeleton />
        ) : data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <GraduationCap size={24} className="text-slate-600" />
            </div>
            <p className="text-slate-400 text-sm font-medium">
              {/* {queries.name ? 'Tingkatan tidak ditemukan' : 'Belum ada tingkatan'} */}
              Belum ada tingkatan
            </p>
            <p className="text-slate-600 text-xs mt-1">
              {/* {queries.name ? 'Coba kata kunci lain' : 'Klik "Tambah Tingkatan" untuk mulai'} */}
              Klik "Tambah Tingkatan" untuk mulai
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {data.map((g, i) => (
              <Data id={g.id} row={i} name={g.name} key={g.id} setSelected={() => setSelected(g)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default List;

function Data(data: { id: string; row: number; name: string; setSelected: () => void }) {
  return (
    <div
      className="group flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-colors hover:bg-white/2"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        animation: `fadeUp 0.3s ease ${data.row * 0.05}s both`,
      }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
        style={{
          background: 'linear-gradient(135deg,rgba(56,189,248,0.15),rgba(99,102,241,0.15))',
          color: '#38bdf8',
          border: '1px solid rgba(56,189,248,0.2)',
        }}
      >
        {data.row + 1}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-semibold">{data.name}</p>
      </div>

      <div className="flex gap-1.5 shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => {
            data.setSelected();
            const dialog = document.querySelector('#update_modal') as HTMLDialogElement;
            if (dialog) dialog.show();
          }}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
          style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}
          title="Edit"
        >
          <Pencil size={13} />
        </button>
        <button
          onClick={() => {
            data.setSelected();
            const dialog = document.querySelector('#remove_modal') as HTMLDialogElement;
            if (dialog) dialog.show();
          }}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
          style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}
          title="Hapus"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
