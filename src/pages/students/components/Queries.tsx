import { Filter, Search, X } from 'lucide-react';
import type { StudentStatus } from '../../../types/student';
import { useRef } from 'react';
import type { SearchRequest } from '../../../lib/api/StudentApi';

const STUDENT_STATUS_OPTIONS: {
  value: StudentStatus | undefined;
  label: string;
}[] = [
  { value: 'active', label: 'Aktif' },
  { value: 'graduated', label: 'Lulus' },
  { value: 'transfered', label: 'Pindah' },
  { value: 'dropped_out', label: 'Keluar' },
  { value: 'inactive', label: 'Tidak Aktif' },
] as const;

interface QueriesProps {
  queries: SearchRequest;
  changeQueries: (search: SearchRequest) => void;
  grades: { value: string | undefined; label: string }[];
  isShowFilter: boolean;
  setIsShowFilter: React.Dispatch<React.SetStateAction<boolean>>;
}

const Queries: React.FC<QueriesProps> = ({
  queries,
  changeQueries,
  grades,
  isShowFilter,
  setIsShowFilter,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <InputQuery
          placeHolder="Cari NIS..."
          value={queries.nis || ''}
          changeQueries={(value) => changeQueries({ nis: value, page: 1 })}
        />
        <InputQuery
          placeHolder="Cari nama..."
          value={queries.full_name || ''}
          changeQueries={(value) => changeQueries({ full_name: value, page: 1 })}
        />

        <button
          onClick={() => setIsShowFilter((prev) => !prev)}
          className="px-3 py-2.5 rounded-xl text-slate-400 hover:text-white transition-colors"
          style={{
            background: isShowFilter ? 'rgba(56,189,248,0.1)' : 'rgba(255,255,255,0.05)',
            border: isShowFilter
              ? '1px solid rgba(56,189,248,0.3)'
              : '1px solid rgba(255,255,255,0.09)',
            color: isShowFilter ? '#38bdf8' : undefined,
          }}
        >
          <Filter size={16} />
        </button>
      </div>

      {isShowFilter && (
        <div
          className="flex flex-wrap gap-2 p-3 rounded-xl"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <OptionQuery<string | undefined>
            label="Tingkatan"
            options={grades}
            value={queries.grade_id}
            changeQueries={(value) => changeQueries({ grade_id: value, page: 1 })}
          />
          <OptionQuery<StudentStatus | undefined>
            label="Status"
            options={STUDENT_STATUS_OPTIONS}
            value={queries.status}
            changeQueries={(value) => changeQueries({ status: value, page: 1 })}
          />
        </div>
      )}
    </div>
  );
};

export default Queries;

function InputQuery({
  value,
  placeHolder,
  changeQueries,
}: {
  value: string;
  placeHolder: string;
  changeQueries: (value: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className="flex items-center gap-2 flex-1 px-3 py-2.5 rounded-xl"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.09)',
      }}
    >
      <Search size={14} className="text-slate-500 shrink-0" />
      <input
        ref={inputRef}
        type="text"
        placeholder={placeHolder}
        defaultValue={value}
        onKeyUp={(e) => {
          const key = e.key;
          const currentValue = e.currentTarget.value;

          if (key === 'Enter' && currentValue) changeQueries(e.currentTarget.value);
          if (key === 'Backspace' && !currentValue && value) changeQueries('');
        }}
        className="bg-transparent outline-none text-sm text-white placeholder:text-slate-600 w-full"
      />
      {value && (
        <button
          onClick={() => {
            if (inputRef.current) inputRef.current.value = '';
            changeQueries('');
          }}
          className="text-slate-500 hover:text-slate-300"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}

function OptionQuery<T>({
  label,
  options,
  changeQueries,
  value,
}: {
  label: string;
  options: { value: T; label: string }[];
  changeQueries: (value: T) => void;
  value: string | undefined;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap w-full">
      <span className="text-xs text-slate-500 font-medium w-full sm:w-auto">{label}:</span>
      <button
        onClick={() => {
          changeQueries(undefined as T);
        }}
        className="px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer"
        style={{
          background: value === undefined ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)',
          color: value === undefined ? '#38bdf8' : '#64748b',
          border:
            value === undefined
              ? '1px solid rgba(56,189,248,0.3)'
              : '1px solid rgba(255,255,255,0.07)',
        }}
      >
        Semua
      </button>
      {options.map((option) => (
        <button
          key={option.label}
          onClick={() => {
            changeQueries(option.value);
          }}
          className="px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer"
          style={{
            background: value === option.value ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)',
            color: value === option.value ? '#38bdf8' : '#64748b',
            border:
              value === option.value
                ? '1px solid rgba(56,189,248,0.3)'
                : '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {option.label === 'Semua'
            ? 'Semua'
            : label === 'Tingkatan'
              ? `Kelas ${option.label}`
              : option.label}
        </button>
      ))}
    </div>
  );
}
