import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SearchRequest } from '../../../lib/api/StudentApi';

interface PaginationProps {
  paging: {
    page: number;
    total_page: number;
    total_item: number;
  };
  changeQueries: (queries: SearchRequest) => void;
}

const Pagination: React.FC<PaginationProps> = ({ paging, changeQueries }) => {
  if (!paging.total_page) return null;

  return (
    <div className="flex items-center justify-between px-1">
      <p className="text-xs text-slate-600">
        {paging.total_item} siswa · halaman {paging.page} dari {paging.total_page}
      </p>
      <div className="flex gap-2">
        <button
          disabled={paging.page === 1}
          onClick={() => changeQueries({ page: paging.page - 1 })}
          className="cursor-pointer w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-30 transition-opacity"
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: '#94a3b8',
            border: '1px solid rgba(255,255,255,0.09)',
          }}
        >
          <ChevronLeft size={15} />
        </button>

        <button
          className="rounded-xl text-xs font-medium transition-all px-5"
          style={{
            background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
            color: 'white',
          }}
        >
          Halaman {paging.page}
        </button>

        <button
          disabled={paging.page === paging.total_page}
          onClick={() => changeQueries({ page: paging.page + 1 })}
          className="cursor-pointer w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-30 transition-opacity"
          style={{
            background: 'rgba(255,255,255,0.06)',
            color: '#94a3b8',
            border: '1px solid rgba(255,255,255,0.09)',
          }}
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
