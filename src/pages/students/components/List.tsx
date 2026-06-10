import { Pencil, Trash2, Users } from 'lucide-react';
import type { SearchItemResponse } from '../../../lib/api/StudentApi';
import type { StudentStatus } from '../../../types/student';
import ListSkeleton from './ListSkeleton';

const genderLabel = (g: 'male' | 'female') => (g === 'male' ? 'Laki-laki' : 'Perempuan');
const statusStyle: Record<StudentStatus, { bg: string; color: string; label: string }> = {
  active: { bg: 'rgba(52,211,153,0.12)', color: '#34d399', label: 'Aktif' },
  inactive: { bg: 'rgba(248,113,113,0.12)', color: '#f87171', label: 'Tidak Aktif' },
  graduated: { bg: 'rgba(56,189,248,0.12)', color: '#38bdf8', label: 'Lulus' },
  transfered: { bg: 'rgba(248,113,113,0.12)', color: '#f87171', label: 'Pindah' },
  dropped_out: { bg: 'rgba(248,113,113,0.12)', color: '#f87171', label: 'Keluar' },
};
function avatarInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}
function avatarGradient(name: string): string {
  const gradients = [
    'linear-gradient(135deg,#38bdf8,#6366f1)',
    'linear-gradient(135deg,#a78bfa,#ec4899)',
    'linear-gradient(135deg,#34d399,#38bdf8)',
    'linear-gradient(135deg,#fbbf24,#f87171)',
    'linear-gradient(135deg,#6366f1,#a78bfa)',
  ];
  const idx = name.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

interface ListProps {
  setSelected: React.Dispatch<React.SetStateAction<SearchItemResponse | null>>;
  data: SearchItemResponse[];
  isLoading: boolean;
}

const List: React.FC<ListProps> = ({ data, isLoading, setSelected }) => {
  return (
    <div
      className="overflow-x-auto overflow-y-hidden rounded-md"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <table className="table">
        {/* head */}
        <thead className="hidden sm:table-header-group">
          <tr>
            <th>
              <label>
                <input type="checkbox" className="checkbox" />
              </label>
            </th>
            <th>Nama</th>
            <th>NIS</th>
            <th>Kelas</th>
            <th>Kelamin</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={7} className="p-0">
                <ListSkeleton />
              </td>
            </tr>
          ) : data.length > 0 ? (
            data.map((d, i) => (
              <tr
                key={d.id}
                className="group"
                style={{
                  animation: `fadeUp 0.3s ease ${i * 0.04}s both`,
                }}
              >
                <th className="hidden sm:table-cell">
                  <label>
                    <input type="checkbox" className="checkbox" />
                  </label>
                </th>
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar image={d.image} name={d.full_name} />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap whitespace-nowrap">
                        <p className="text-white text-sm font-semibold">{d.full_name}</p>
                        <div className="sm:hidden">
                          <Status status={d.status} />
                        </div>
                      </div>

                      <div className="text-sm opacity-50 sm:hidden">
                        {d.nis} · {d.classroom} · {genderLabel(d.gender)}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="hidden sm:table-cell">{d.nis}</td>
                <td className="hidden sm:table-cell whitespace-nowrap">{d.classroom}</td>
                <td className="hidden sm:table-cell">{genderLabel(d.gender)}</td>
                <td className="hidden sm:table-cell">
                  <Status status={d.status} />
                </td>
                <td>
                  <div className="flex justify-end gap-1.5 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => {
                        setSelected(d);
                        const dialog = document.querySelector('#update_modal') as HTMLDialogElement;
                        if (dialog) dialog.show();
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
                      style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => {
                        setSelected(d);
                        const dialog = document.querySelector('#remove_modal') as HTMLDialogElement;
                        if (dialog) dialog.show();
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
                      style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="p-0">
                <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <Users size={24} className="text-slate-600" />
                  </div>
                  <p className="text-slate-400 text-sm font-medium">Siswa tidak ditemukan</p>
                  <p className="text-slate-600 text-xs mt-1">
                    Coba ubah filter atau tambah siswa baru
                  </p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default List;

function Status({ status }: { status: StudentStatus }) {
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-medium w-fit whitespace-nowrap"
      style={{
        background: statusStyle[status].bg,
        color: statusStyle[status].color,
      }}
    >
      {statusStyle[status].label}
    </span>
  );
}

function Avatar({ name, image, size = 40 }: { name: string; image: string | null; size?: number }) {
  return (
    <div
      className="rounded-2xl overflow-hidden flex items-center justify-center shrink-0 text-white font-bold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.32,
        background: image ? 'transparent' : avatarGradient(name),
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      }}
    >
      {image ? (
        <img
          src={`${import.meta.env.VITE_API_URL}/images/${image}`}
          alt={name}
          className="w-full h-full object-cover"
        />
      ) : (
        avatarInitials(name)
      )}
    </div>
  );
}
