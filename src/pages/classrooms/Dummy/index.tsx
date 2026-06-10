import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Loader2,
  BookOpen,
  Users,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────
interface Classroom {
  id: number;
  name: string; // e.g. "X-A"
  grade: string; // e.g. "X", "XI", "XII"
  major: string; // e.g. "IPA", "IPS", "Umum"
  homeroom: string; // Wali kelas
  capacity: number;
  students: number;
  academic_year: string;
}

interface ClassroomForm {
  name: string;
  grade: string;
  major: string;
  homeroom: string;
  capacity: string;
  academic_year: string;
}

type FormErrors = Partial<Record<keyof ClassroomForm, string>>;
type ModalMode = 'add' | 'edit';

// ── Mock Data ──────────────────────────────────────────────
const MOCK_CLASSROOMS: Classroom[] = [
  {
    id: 1,
    name: 'X-A',
    grade: 'X',
    major: 'IPA',
    homeroom: 'Budi Santoso, S.Pd',
    capacity: 32,
    students: 30,
    academic_year: '2024/2025',
  },
  {
    id: 2,
    name: 'X-B',
    grade: 'X',
    major: 'IPA',
    homeroom: 'Siti Rahayu, S.Pd',
    capacity: 32,
    students: 31,
    academic_year: '2024/2025',
  },
  {
    id: 3,
    name: 'X-C',
    grade: 'X',
    major: 'IPS',
    homeroom: 'Ahmad Fauzi, M.Pd',
    capacity: 32,
    students: 28,
    academic_year: '2024/2025',
  },
  {
    id: 4,
    name: 'X-D',
    grade: 'X',
    major: 'IPS',
    homeroom: 'Dewi Lestari, S.Pd',
    capacity: 32,
    students: 29,
    academic_year: '2024/2025',
  },
  {
    id: 5,
    name: 'XI-A',
    grade: 'XI',
    major: 'IPA',
    homeroom: 'Hendra Wijaya, S.Pd',
    capacity: 32,
    students: 32,
    academic_year: '2024/2025',
  },
  {
    id: 6,
    name: 'XI-B',
    grade: 'XI',
    major: 'IPA',
    homeroom: 'Rina Kusuma, M.Pd',
    capacity: 32,
    students: 30,
    academic_year: '2024/2025',
  },
  {
    id: 7,
    name: 'XI-C',
    grade: 'XI',
    major: 'IPS',
    homeroom: 'Yoga Pratama, S.Pd',
    capacity: 32,
    students: 27,
    academic_year: '2024/2025',
  },
  {
    id: 8,
    name: 'XII-A',
    grade: 'XII',
    major: 'IPA',
    homeroom: 'Wulandari, M.Pd',
    capacity: 32,
    students: 31,
    academic_year: '2024/2025',
  },
  {
    id: 9,
    name: 'XII-B',
    grade: 'XII',
    major: 'IPA',
    homeroom: 'Fajar Nugroho, S.Pd',
    capacity: 32,
    students: 29,
    academic_year: '2024/2025',
  },
  {
    id: 10,
    name: 'XII-C',
    grade: 'XII',
    major: 'IPS',
    homeroom: 'Anisa Putri, S.Pd',
    capacity: 32,
    students: 30,
    academic_year: '2024/2025',
  },
];

const GRADE_OPTIONS = ['X', 'XI', 'XII'];
const MAJOR_OPTIONS = ['IPA', 'IPS', 'Bahasa', 'Umum'];
const YEAR_OPTIONS = ['2024/2025', '2025/2026'];
const PAGE_SIZE = 6;

const EMPTY_FORM: ClassroomForm = {
  name: '',
  grade: 'X',
  major: 'IPA',
  homeroom: '',
  capacity: '32',
  academic_year: '2024/2025',
};

// ── Skeleton ───────────────────────────────────────────────
function TableSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-4 rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            className="w-10 h-10 rounded-xl shrink-0"
            style={{ background: 'rgba(255,255,255,0.07)', animation: 'skShimmer 1.6s infinite' }}
          />
          <div className="flex-1 space-y-2">
            <div
              className="h-3 rounded-md w-1/4"
              style={{ background: 'rgba(255,255,255,0.07)', animation: 'skShimmer 1.6s infinite' }}
            />
            <div
              className="h-2.5 rounded-md w-1/2"
              style={{ background: 'rgba(255,255,255,0.05)', animation: 'skShimmer 1.6s infinite' }}
            />
          </div>
          <div
            className="w-16 h-6 rounded-full hidden sm:block"
            style={{ background: 'rgba(255,255,255,0.05)', animation: 'skShimmer 1.6s infinite' }}
          />
          <div
            className="w-16 h-8 rounded-xl hidden md:block"
            style={{ background: 'rgba(255,255,255,0.05)', animation: 'skShimmer 1.6s infinite' }}
          />
        </div>
      ))}
    </div>
  );
}

// ── Capacity badge ─────────────────────────────────────────
function CapacityBar({ students, capacity }: { students: number; capacity: number }) {
  const pct = Math.round((students / capacity) * 100);
  const color = pct >= 100 ? '#f87171' : pct >= 85 ? '#fbbf24' : '#34d399';
  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.min(pct, 100)}%`, background: color }}
        />
      </div>
      <span className="text-xs tabular-nums shrink-0" style={{ color }}>
        {students}/{capacity}
      </span>
    </div>
  );
}

// ── Grade badge ────────────────────────────────────────────
const GRADE_COLOR: Record<string, { bg: string; text: string }> = {
  X: { bg: 'rgba(56,189,248,0.12)', text: '#38bdf8' },
  XI: { bg: 'rgba(167,139,250,0.12)', text: '#a78bfa' },
  XII: { bg: 'rgba(52,211,153,0.12)', text: '#34d399' },
};

function GradeBadge({ grade }: { grade: string }) {
  const c = GRADE_COLOR[grade] ?? { bg: 'rgba(255,255,255,0.08)', text: '#94a3b8' };
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-semibold"
      style={{ background: c.bg, color: c.text }}
    >
      Kelas {grade}
    </span>
  );
}

// ── Modal form ─────────────────────────────────────────────
interface ModalProps {
  mode: ModalMode;
  form: ClassroomForm;
  errors: FormErrors;
  saving: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

function ClassroomModal({ mode, form, errors, saving, onChange, onSubmit, onClose }: ModalProps) {
  const isEdit = mode === 'edit';

  const Field = ({
    label,
    name,
    type = 'text',
    placeholder,
    as,
  }: {
    label: string;
    name: keyof ClassroomForm;
    type?: string;
    placeholder?: string;
    as?: 'select';
    children?: React.ReactNode;
  }) => (
    <div className="form-control">
      <label className="label pb-1">
        <span className="label-text text-slate-300 text-xs font-medium">{label}</span>
      </label>
      {as === 'select' ? null : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={form[name]}
          onChange={onChange}
          className="w-full px-3 py-2.5 rounded-xl text-sm text-white placeholder:text-slate-600 outline-none"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: errors[name]
              ? '1px solid rgba(248,113,113,0.6)'
              : '1px solid rgba(255,255,255,0.1)',
          }}
        />
      )}
      {errors[name] && (
        <p className="text-xs mt-1 ml-0.5" style={{ color: '#f87171' }}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  const SelectField = ({
    label,
    name,
    options,
  }: {
    label: string;
    name: keyof ClassroomForm;
    options: string[];
  }) => (
    <div className="form-control">
      <label className="label pb-1">
        <span className="label-text text-slate-300 text-xs font-medium">{label}</span>
      </label>
      <select
        name={name}
        value={form[name]}
        onChange={onChange}
        className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none appearance-none"
        style={{
          background: 'rgba(255,255,255,0.06)',
          border: errors[name]
            ? '1px solid rgba(248,113,113,0.6)'
            : '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {options.map((o) => (
          <option key={o} value={o} style={{ background: '#1e293b' }}>
            {o}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p className="text-xs mt-1 ml-0.5" style={{ color: '#f87171' }}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #0f172a 0%, #111827 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
          animation: 'slideUp 0.25s ease',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
      >
        {/* Handle bar (mobile) */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
        </div>

        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: isEdit ? 'rgba(167,139,250,0.15)' : 'rgba(56,189,248,0.15)' }}
            >
              {isEdit ? <Pencil size={15} color="#a78bfa" /> : <Plus size={15} color="#38bdf8" />}
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">
                {isEdit ? 'Edit Kelas' : 'Tambah Kelas Baru'}
              </h3>
              <p className="text-slate-500 text-xs">
                {isEdit ? 'Perbarui data kelas' : 'Isi data kelas yang akan ditambahkan'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 transition-colors p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} noValidate>
          <div className="p-5 space-y-4">
            {/* Nama kelas + Tingkat */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Nama Kelas" name="name" placeholder="Contoh: X-A" />
              <SelectField label="Tingkat" name="grade" options={GRADE_OPTIONS} />
            </div>

            {/* Jurusan + Tahun */}
            <div className="grid grid-cols-2 gap-3">
              <SelectField label="Jurusan" name="major" options={MAJOR_OPTIONS} />
              <SelectField label="Tahun Ajaran" name="academic_year" options={YEAR_OPTIONS} />
            </div>

            {/* Wali kelas */}
            <Field label="Wali Kelas" name="homeroom" placeholder="Nama wali kelas" />

            {/* Kapasitas */}
            <Field label="Kapasitas Siswa" name="capacity" type="number" placeholder="32" />
          </div>

          {/* Footer */}
          <div className="flex gap-3 px-5 pb-6 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-opacity hover:opacity-70"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: '#94a3b8',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              style={{
                background: saving
                  ? 'rgba(56,189,248,0.3)'
                  : isEdit
                    ? 'linear-gradient(135deg,#a78bfa,#6366f1)'
                    : 'linear-gradient(135deg,#38bdf8,#6366f1)',
                boxShadow: saving ? 'none' : '0 4px 16px rgba(56,189,248,0.2)',
              }}
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {saving ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Kelas'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Delete confirm modal ───────────────────────────────────
interface DeleteModalProps {
  classroom: Classroom;
  deleting: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

function DeleteModal({ classroom, deleting, onConfirm, onClose }: DeleteModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl p-6"
        style={{
          background: 'linear-gradient(160deg, #0f172a 0%, #111827 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
          animation: 'slideUp 0.25s ease',
        }}
      >
        {/* Handle */}
        <div className="flex justify-center mb-4 sm:hidden">
          <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(248,113,113,0.12)',
              border: '1px solid rgba(248,113,113,0.2)',
            }}
          >
            <AlertTriangle size={26} color="#f87171" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-base">Hapus Kelas?</h3>
            <p className="text-slate-400 text-sm mt-1">
              Kelas <span className="text-white font-semibold">{classroom.name}</span> (
              {classroom.academic_year}) akan dihapus permanen.
            </p>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-opacity hover:opacity-70"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#94a3b8',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            style={{
              background: deleting
                ? 'rgba(248,113,113,0.3)'
                : 'linear-gradient(135deg,#f87171,#dc2626)',
              boxShadow: deleting ? 'none' : '0 4px 16px rgba(248,113,113,0.25)',
            }}
          >
            {deleting && <Loader2 size={14} className="animate-spin" />}
            {deleting ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Toast ──────────────────────────────────────────────────
interface ToastProps {
  message: string;
  type: 'success' | 'error' | '';
  onClose: () => void;
}

function Toast({ message, type, onClose }: ToastProps) {
  if (!message) return null;
  const ok = type === 'success';
  return (
    <div
      className="fixed top-4 left-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl"
      style={{
        transform: 'translateX(-50%)',
        background: ok ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)',
        border: `1px solid ${ok ? 'rgba(52,211,153,0.3)' : 'rgba(248,113,113,0.3)'}`,
        backdropFilter: 'blur(16px)',
        minWidth: 260,
        maxWidth: '90vw',
        animation: 'fadeDown 0.3s ease',
      }}
    >
      <span className="text-xl">{ok ? '✅' : '❌'}</span>
      <p className="text-sm font-medium" style={{ color: ok ? '#34d399' : '#f87171' }}>
        {message}
      </p>
      <button onClick={onClose} className="ml-auto text-slate-500 hover:text-slate-300">
        <X size={16} />
      </button>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────
export function ClassroomPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [filterGrade, setFilterGrade] = useState<string>('Semua');
  const [page, setPage] = useState<number>(1);

  // Modal states
  const [modalMode, setModalMode] = useState<ModalMode>('add');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showDelete, setShowDelete] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<Classroom | null>(null);
  const [form, setForm] = useState<ClassroomForm>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | '' }>({
    message: '',
    type: '',
  });

  // Simulate fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setClassrooms(MOCK_CLASSROOMS);
      setIsLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  // Filter + search
  const filtered = classrooms.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.homeroom.toLowerCase().includes(search.toLowerCase()) ||
      c.major.toLowerCase().includes(search.toLowerCase());
    const matchGrade = filterGrade === 'Semua' || c.grade === filterGrade;
    return matchSearch && matchGrade;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Summary stats
  const totalStudents = classrooms.reduce((s, c) => s + c.students, 0);
  const totalCapacity = classrooms.reduce((s, c) => s + c.capacity, 0);

  // Form handlers
  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof ClassroomForm]) setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = (): FormErrors => {
    const err: FormErrors = {};
    if (!form.name.trim()) err.name = 'Nama kelas wajib diisi.';
    if (!form.homeroom.trim()) err.homeroom = 'Wali kelas wajib diisi.';
    const cap = Number(form.capacity);
    if (!form.capacity || isNaN(cap) || cap < 1) err.capacity = 'Kapasitas tidak valid.';
    return err;
  };

  const openAdd = (): void => {
    setForm(EMPTY_FORM);
    setFormErrors({});
    setModalMode('add');
    setShowModal(true);
  };

  const openEdit = (c: Classroom): void => {
    setForm({
      name: c.name,
      grade: c.grade,
      major: c.major,
      homeroom: c.homeroom,
      capacity: String(c.capacity),
      academic_year: c.academic_year,
    });
    setFormErrors({});
    setSelectedItem(c);
    setModalMode('edit');
    setShowModal(true);
  };

  const openDelete = (c: Classroom): void => {
    setSelectedItem(c);
    setShowDelete(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const err = validateForm();
    if (Object.keys(err).length) {
      setFormErrors(err);
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (modalMode === 'add') {
        const newItem: Classroom = {
          id: Date.now(),
          name: form.name,
          grade: form.grade,
          major: form.major,
          homeroom: form.homeroom,
          capacity: Number(form.capacity),
          students: 0,
          academic_year: form.academic_year,
        };
        setClassrooms((prev) => [newItem, ...prev]);
        showToast(`Kelas ${form.name} berhasil ditambahkan!`, 'success');
      } else if (selectedItem) {
        setClassrooms((prev) =>
          prev.map((c) =>
            c.id === selectedItem.id
              ? {
                  ...c,
                  name: form.name,
                  grade: form.grade,
                  major: form.major,
                  homeroom: form.homeroom,
                  capacity: Number(form.capacity),
                  academic_year: form.academic_year,
                }
              : c,
          ),
        );
        showToast(`Kelas ${form.name} berhasil diperbarui!`, 'success');
      }
      setSaving(false);
      setShowModal(false);
    }, 1200);
  };

  const handleDelete = (): void => {
    if (!selectedItem) return;
    setDeleting(true);
    setTimeout(() => {
      setClassrooms((prev) => prev.filter((c) => c.id !== selectedItem.id));
      showToast(`Kelas ${selectedItem.name} berhasil dihapus.`, 'success');
      setDeleting(false);
      setShowDelete(false);
    }, 1000);
  };

  return (
    <div
      className="min-h-screen w-full px-4 py-6 md:px-6 md:py-8"
      style={{ background: '#0b1120', fontFamily: "'Georgia', serif", color: '#e2e8f0' }}
    >
      <style>{`
        @keyframes fadeIn    { from { opacity: 0 }                              to { opacity: 1 } }
        @keyframes slideUp   { from { transform: translateY(24px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        @keyframes fadeDown  { from { opacity: 0; transform: translate(-50%,-12px) } to { opacity: 1; transform: translate(-50%,0) } }
        @keyframes skShimmer { 0%   { opacity: 0.5 } 50% { opacity: 1 } 100% { opacity: 0.5 } }
      `}</style>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: '' })}
      />

      {/* ── Header ── */}
      <div className="max-w-5xl mx-auto mb-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-600 mb-4">
          <span>Dashboard</span>
          <span>/</span>
          <span style={{ color: '#38bdf8' }}>Manajemen Kelas</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
                boxShadow: '0 4px 16px rgba(56,189,248,0.25)',
              }}
            >
              <BookOpen size={20} color="white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg md:text-xl leading-tight">
                Manajemen Kelas
              </h1>
              <p className="text-slate-500 text-xs mt-0.5">Kelola data kelas dan wali kelas</p>
            </div>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 shrink-0"
            style={{
              background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
              boxShadow: '0 4px 16px rgba(56,189,248,0.25)',
            }}
          >
            <Plus size={16} />
            Tambah Kelas
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-4">
        {/* ── Summary stats ── */}
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: 'Total Kelas',
              value: classrooms.length,
              icon: <BookOpen size={16} />,
              color: '#38bdf8',
            },
            {
              label: 'Total Siswa',
              value: totalStudents,
              icon: <Users size={16} />,
              color: '#a78bfa',
            },
            {
              label: 'Total Kapasitas',
              value: totalCapacity,
              icon: <GraduationCap size={16} />,
              color: '#34d399',
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-3 md:p-4 text-center"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="flex justify-center mb-1.5" style={{ color: s.color }}>
                {s.icon}
              </div>
              <p className="text-white font-bold text-lg md:text-xl leading-none">
                {isLoading ? '—' : s.value}
              </p>
              <p className="text-slate-500 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── Filters ── */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div
            className="flex items-center gap-2 flex-1 px-3 py-2.5 rounded-xl"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.09)',
            }}
          >
            <Search size={15} className="text-slate-500 shrink-0" />
            <input
              type="text"
              placeholder="Cari nama kelas atau wali kelas..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="bg-transparent outline-none text-sm text-white placeholder:text-slate-600 w-full"
            />
          </div>

          {/* Grade filter */}
          <div className="flex gap-2 overflow-x-auto pb-0.5 shrink-0">
            {['Semua', ...GRADE_OPTIONS].map((g) => (
              <button
                key={g}
                onClick={() => {
                  setFilterGrade(g);
                  setPage(1);
                }}
                className="px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all"
                style={{
                  background:
                    filterGrade === g ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)',
                  color: filterGrade === g ? '#38bdf8' : '#64748b',
                  border:
                    filterGrade === g
                      ? '1px solid rgba(56,189,248,0.3)'
                      : '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {g === 'Semua' ? 'Semua' : `Kelas ${g}`}
              </button>
            ))}
          </div>
        </div>

        {/* ── Table / List ── */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Desktop table header */}
          <div
            className="hidden md:grid grid-cols-[2fr_1fr_1fr_2fr_1.5fr_auto] gap-4 px-5 py-3 text-xs font-medium text-slate-500 border-b"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <span>Kelas</span>
            <span>Tingkat</span>
            <span>Jurusan</span>
            <span>Wali Kelas</span>
            <span>Kapasitas</span>
            <span>Aksi</span>
          </div>

          {/* Content */}
          <div
            className="divide-y"
            // style={{ divideColor: 'rgba(255,255,255,0.05)' }}
          >
            {isLoading ? (
              <div className="p-4">
                <TableSkeleton />
              </div>
            ) : paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                >
                  <BookOpen size={24} className="text-slate-600" />
                </div>
                <p className="text-slate-400 text-sm font-medium">Kelas tidak ditemukan</p>
                <p className="text-slate-600 text-xs mt-1">
                  Coba ubah kata kunci pencarian atau tambah kelas baru
                </p>
              </div>
            ) : (
              paginated.map((c) => (
                <div
                  key={c.id}
                  className="group px-4 md:px-5 py-3.5 hover:bg-white/[0.02] transition-colors"
                  style={{ borderColor: 'rgba(255,255,255,0.05)' }}
                >
                  {/* Mobile layout */}
                  <div className="flex items-center gap-3 md:hidden">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm"
                      style={{
                        background: GRADE_COLOR[c.grade]?.bg ?? 'rgba(255,255,255,0.08)',
                        color: GRADE_COLOR[c.grade]?.text ?? '#94a3b8',
                      }}
                    >
                      {c.name}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-white text-sm font-semibold">{c.name}</span>
                        <span className="text-xs text-slate-500">{c.major}</span>
                      </div>
                      <p className="text-slate-500 text-xs truncate">{c.homeroom}</p>
                      <div className="mt-1.5">
                        <CapacityBar students={c.students} capacity={c.capacity} />
                      </div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => openEdit(c)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                        style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => openDelete(c)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                        style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_2fr_1.5fr_auto] gap-4 items-center">
                    <div>
                      <p className="text-white text-sm font-semibold">{c.name}</p>
                      <p className="text-slate-500 text-xs">{c.academic_year}</p>
                    </div>
                    <GradeBadge grade={c.grade} />
                    <span className="text-slate-300 text-sm">{c.major}</span>
                    <span className="text-slate-400 text-sm truncate">{c.homeroom}</span>
                    <CapacityBar students={c.students} capacity={c.capacity} />
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(c)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                        style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => openDelete(c)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                        style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── Pagination ── */}
        {!isLoading && totalPages > 1 && (
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-slate-600">
              {filtered.length} kelas ditemukan · halaman {page} dari {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-opacity disabled:opacity-30"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  color: '#94a3b8',
                  border: '1px solid rgba(255,255,255,0.09)',
                }}
              >
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className="w-8 h-8 rounded-xl text-xs font-medium transition-all"
                  style={{
                    background:
                      page === n
                        ? 'linear-gradient(135deg,#38bdf8,#6366f1)'
                        : 'rgba(255,255,255,0.06)',
                    color: page === n ? 'white' : '#64748b',
                    border: page === n ? 'none' : '1px solid rgba(255,255,255,0.09)',
                  }}
                >
                  {n}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-opacity disabled:opacity-30"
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
        )}
      </div>

      {/* ── Modals ── */}
      {showModal && (
        <ClassroomModal
          mode={modalMode}
          form={form}
          errors={formErrors}
          saving={saving}
          onChange={handleFormChange}
          onSubmit={handleSubmit}
          onClose={() => setShowModal(false)}
        />
      )}

      {showDelete && selectedItem && (
        <DeleteModal
          classroom={selectedItem}
          deleting={deleting}
          onConfirm={handleDelete}
          onClose={() => setShowDelete(false)}
        />
      )}
    </div>
  );
}

export default ClassroomPage;
