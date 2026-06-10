import { useState, useEffect, useRef, type ChangeEvent, type FormEvent } from 'react';
import {
  Users,
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Search,
  Upload,
  Camera,
  User,
  Phone,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Filter,
} from 'lucide-react';
// import { swalDelete } from '@/lib/swal'; // sesuaikan path

// ── Types ──────────────────────────────────────────────────
interface Student {
  id: number;
  nis: string;
  full_name: string;
  gender: 'L' | 'P';
  birth_date: string;
  phone: string;
  address: string;
  grade: string; // tingkatan, e.g. "VII"
  classroom: string; // kelas, e.g. "VII-A"
  photo: string | null;
  status: 'Aktif' | 'Tidak Aktif' | 'Lulus';
  created_at: string;
}

interface StudentForm {
  nis: string;
  full_name: string;
  gender: 'L' | 'P' | '';
  birth_date: string;
  phone: string;
  address: string;
  grade: string;
  classroom: string;
  status: 'Aktif' | 'Tidak Aktif' | 'Lulus';
  photo: string | null;
}

type FormErrors = Partial<Record<keyof StudentForm, string>>;
type ModalMode = 'add' | 'edit';

// ── Mock Data ──────────────────────────────────────────────
const MOCK_STUDENTS: Student[] = [
  {
    id: 1,
    nis: '24001',
    full_name: 'Aisyah Ramadhani',
    gender: 'P',
    birth_date: '2009-03-15',
    phone: '081234567890',
    address: 'Jl. Melati No.12, Samarinda',
    grade: 'VII',
    classroom: 'VII-A',
    photo: null,
    status: 'Aktif',
    created_at: '2024-07-01',
  },
  {
    id: 2,
    nis: '24002',
    full_name: 'Budi Santoso',
    gender: 'L',
    birth_date: '2008-11-22',
    phone: '082345678901',
    address: 'Jl. Mawar No.5, Samarinda',
    grade: 'VIII',
    classroom: 'VIII-B',
    photo: null,
    status: 'Aktif',
    created_at: '2024-07-01',
  },
  {
    id: 3,
    nis: '24003',
    full_name: 'Citra Dewi',
    gender: 'P',
    birth_date: '2007-06-08',
    phone: '083456789012',
    address: 'Jl. Anggrek No.3, Balikpapan',
    grade: 'IX',
    classroom: 'IX-A',
    photo: null,
    status: 'Lulus',
    created_at: '2024-07-01',
  },
  {
    id: 4,
    nis: '24004',
    full_name: 'Dimas Pratama',
    gender: 'L',
    birth_date: '2009-01-30',
    phone: '084567890123',
    address: 'Jl. Kenanga No.7, Samarinda',
    grade: 'VII',
    classroom: 'VII-C',
    photo: null,
    status: 'Aktif',
    created_at: '2024-07-01',
  },
  {
    id: 5,
    nis: '24005',
    full_name: 'Eka Putri',
    gender: 'P',
    birth_date: '2008-09-14',
    phone: '085678901234',
    address: 'Jl. Dahlia No.2, Samarinda',
    grade: 'VIII',
    classroom: 'VIII-A',
    photo: null,
    status: 'Aktif',
    created_at: '2024-07-01',
  },
  {
    id: 6,
    nis: '24006',
    full_name: 'Fajar Nugroho',
    gender: 'L',
    birth_date: '2009-05-20',
    phone: '086789012345',
    address: 'Jl. Flamboyan No.9, Bontang',
    grade: 'VII',
    classroom: 'VII-B',
    photo: null,
    status: 'Aktif',
    created_at: '2024-07-01',
  },
  {
    id: 7,
    nis: '24007',
    full_name: 'Gita Nuraini',
    gender: 'P',
    birth_date: '2008-12-03',
    phone: '087890123456',
    address: 'Jl. Bougenville No.1, Tenggarong',
    grade: 'VIII',
    classroom: 'VIII-C',
    photo: null,
    status: 'Tidak Aktif',
    created_at: '2024-07-01',
  },
  {
    id: 8,
    nis: '24008',
    full_name: 'Hendra Wijaya',
    gender: 'L',
    birth_date: '2007-08-17',
    phone: '088901234567',
    address: 'Jl. Cempaka No.4, Samarinda',
    grade: 'IX',
    classroom: 'IX-B',
    photo: null,
    status: 'Aktif',
    created_at: '2024-07-01',
  },
];

const GRADE_OPTIONS = ['VII', 'VIII', 'IX'];
const CLASS_OPTIONS = [
  'VII-A',
  'VII-B',
  'VII-C',
  'VIII-A',
  'VIII-B',
  'VIII-C',
  'IX-A',
  'IX-B',
  'IX-C',
];
const STATUS_OPTIONS = ['Aktif', 'Tidak Aktif', 'Lulus'] as const;
const PAGE_SIZE = 6;

const EMPTY_FORM: StudentForm = {
  nis: '',
  full_name: '',
  gender: '',
  birth_date: '',
  phone: '',
  address: '',
  grade: 'VII',
  classroom: 'VII-A',
  status: 'Aktif',
  photo: null,
};

// ── Helpers ────────────────────────────────────────────────
const statusStyle: Record<string, { bg: string; color: string }> = {
  Aktif: { bg: 'rgba(52,211,153,0.12)', color: '#34d399' },
  'Tidak Aktif': { bg: 'rgba(248,113,113,0.12)', color: '#f87171' },
  Lulus: { bg: 'rgba(56,189,248,0.12)', color: '#38bdf8' },
};

const genderLabel = (g: 'L' | 'P') => (g === 'L' ? 'Laki-laki' : 'Perempuan');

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
        zIndex: 9999,
      }}
    >
      {ok ? (
        <CheckCircle2 size={17} color="#34d399" className="shrink-0" />
      ) : (
        <AlertCircle size={17} color="#f87171" className="shrink-0" />
      )}
      <p className="text-sm font-medium" style={{ color: ok ? '#34d399' : '#f87171' }}>
        {message}
      </p>
      <button
        onClick={onClose}
        className="ml-auto text-slate-500 hover:text-slate-300 transition-colors"
      >
        <X size={15} />
      </button>
    </div>
  );
}

// ── Skeleton ───────────────────────────────────────────────
function TableSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 px-4 py-3.5 rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            className="w-10 h-10 rounded-2xl shrink-0"
            style={{
              background: 'rgba(255,255,255,0.08)',
              animation: 'skShimmer 1.6s ease-in-out infinite',
            }}
          />
          <div className="flex-1 space-y-2">
            <div
              className="h-3 rounded-md"
              style={{
                width: `${[45, 60, 38, 52, 42][i]}%`,
                background: 'rgba(255,255,255,0.07)',
                animation: 'skShimmer 1.6s ease-in-out infinite',
              }}
            />
            <div
              className="h-2.5 rounded-md w-28"
              style={{
                background: 'rgba(255,255,255,0.04)',
                animation: 'skShimmer 1.6s ease-in-out infinite',
              }}
            />
          </div>
          <div
            className="w-14 h-6 rounded-full hidden sm:block"
            style={{
              background: 'rgba(255,255,255,0.05)',
              animation: 'skShimmer 1.6s ease-in-out infinite',
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ── Avatar ─────────────────────────────────────────────────
function Avatar({ name, photo, size = 40 }: { name: string; photo: string | null; size?: number }) {
  return (
    <div
      className="rounded-2xl overflow-hidden flex items-center justify-center shrink-0 text-white font-bold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.32,
        background: photo ? 'transparent' : avatarGradient(name),
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      }}
    >
      {photo ? (
        <img src={photo} alt={name} className="w-full h-full object-cover" />
      ) : (
        avatarInitials(name)
      )}
    </div>
  );
}

// ── Photo Upload Area ──────────────────────────────────────
interface PhotoUploadProps {
  value: string | null;
  onChange: (base64: string | null) => void;
}
function PhotoUpload({ value, onChange }: PhotoUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran foto maksimal 2MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative group">
        <div
          className="w-24 h-24 rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer transition-all"
          style={{
            background: value ? 'transparent' : 'rgba(255,255,255,0.06)',
            border: '2px dashed rgba(255,255,255,0.12)',
          }}
          onClick={() => fileRef.current?.click()}
        >
          {value ? (
            <img src={value} alt="preview" className="w-full h-full object-cover" />
          ) : (
            <Camera size={28} className="text-slate-600" />
          )}
          {/* overlay on hover */}
          <div
            className="absolute inset-0 flex items-center justify-center rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          >
            <Upload size={20} color="white" />
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="text-xs px-3 py-1.5 rounded-lg font-medium transition-opacity hover:opacity-80 flex items-center gap-1.5"
          style={{
            background: 'rgba(56,189,248,0.12)',
            color: '#38bdf8',
            border: '1px solid rgba(56,189,248,0.2)',
          }}
        >
          <Upload size={12} /> Upload Foto
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-xs px-3 py-1.5 rounded-lg font-medium transition-opacity hover:opacity-80"
            style={{
              background: 'rgba(248,113,113,0.1)',
              color: '#f87171',
              border: '1px solid rgba(248,113,113,0.2)',
            }}
          >
            Hapus
          </button>
        )}
      </div>
      <p className="text-xs" style={{ color: '#475569' }}>
        JPG, PNG · Maks 2MB
      </p>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
}

// ── Form Field Helpers ─────────────────────────────────────
interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  as?: 'select' | 'textarea';
  options?: string[];
  icon?: React.ReactNode;
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  as,
  options,
  icon,
}: FieldProps) {
  const borderStyle = error ? '1px solid rgba(248,113,113,0.6)' : '1px solid rgba(255,255,255,0.1)';
  const baseStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.06)',
    border: borderStyle,
    borderRadius: '0.75rem',
    color: 'white',
    fontSize: '0.875rem',
    outline: 'none',
    width: '100%',
    padding: icon ? '0.65rem 0.75rem 0.65rem 2.5rem' : '0.65rem 0.75rem',
  };

  return (
    <div className="form-control space-y-1">
      <label className="label pb-0">
        <span className="label-text text-slate-300 text-xs font-medium">{label}</span>
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
            {icon}
          </div>
        )}
        {as === 'select' ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            style={{ ...baseStyle, padding: '0.65rem 0.75rem', appearance: 'none' }}
          >
            {options?.map((o) => (
              <option key={o} value={o} style={{ background: '#1e293b' }}>
                {o}
              </option>
            ))}
          </select>
        ) : as === 'textarea' ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={2}
            style={{ ...baseStyle, resize: 'none' }}
            className="placeholder:text-slate-600"
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            style={baseStyle}
            className="placeholder:text-slate-600"
          />
        )}
      </div>
      {error && (
        <p className="text-xs flex items-center gap-1" style={{ color: '#f87171' }}>
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────
export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('Semua');
  const [filterGrade, setFilterGrade] = useState<string>('Semua');
  const [page, setPage] = useState<number>(1);
  const [modalMode, setModalMode] = useState<ModalMode>('add');
  const [selected, setSelected] = useState<Student | null>(null);
  const [form, setForm] = useState<StudentForm>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | '' }>({
    message: '',
    type: '',
  });
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const addModalRef = useRef<HTMLDialogElement>(null);
  const editModalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setStudents(MOCK_STUDENTS);
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(t);
  }, []);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ message: msg, type });
    setTimeout(() => setToast({ message: '', type: '' }), 3000);
  };

  // ── Filter ─────────────────────────────────────────────
  const filtered = students.filter((s) => {
    const q = search.toLowerCase();
    const matchSearch =
      s.full_name.toLowerCase().includes(q) ||
      s.nis.includes(q) ||
      s.classroom.toLowerCase().includes(q);
    const matchStatus = filterStatus === 'Semua' || s.status === filterStatus;
    const matchGrade = filterGrade === 'Semua' || s.grade === filterGrade;
    return matchSearch && matchStatus && matchGrade;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // ── Validate ────────────────────────────────────────────
  const validate = (): FormErrors => {
    const err: FormErrors = {};
    if (!form.nis.trim()) err.nis = 'NIS wajib diisi.';
    else if (students.some((s) => s.nis === form.nis.trim() && s.id !== selected?.id))
      err.nis = 'NIS sudah digunakan.';
    if (!form.full_name.trim()) err.full_name = 'Nama lengkap wajib diisi.';
    if (!form.gender) err.gender = 'Jenis kelamin wajib dipilih.';
    if (!form.birth_date) err.birth_date = 'Tanggal lahir wajib diisi.';
    return err;
  };

  // ── Open modals ─────────────────────────────────────────
  const openAdd = (): void => {
    setForm(EMPTY_FORM);
    setFormErrors({});
    setModalMode('add');
    addModalRef.current?.showModal();
  };

  const openEdit = (s: Student): void => {
    setSelected(s);
    setForm({
      nis: s.nis,
      full_name: s.full_name,
      gender: s.gender,
      birth_date: s.birth_date,
      phone: s.phone,
      address: s.address,
      grade: s.grade,
      classroom: s.classroom,
      status: s.status,
      photo: s.photo,
    });
    setFormErrors({});
    setModalMode('edit');
    editModalRef.current?.showModal();
  };

  const handleDelete = async (s: Student): Promise<void> => {
    // const result = await swalDelete(
    //   `Hapus siswa "${s.full_name}"?`,
    //   `NIS ${s.nis} akan dihapus permanen.`,
    // );
    // if (!result.isConfirmed) return;
    // setStudents((prev) => prev.filter((x) => x.id !== s.id));
    // showToast(`Siswa "${s.full_name}" berhasil dihapus.`, 'success');
  };

  // ── Form change ─────────────────────────────────────────
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof StudentForm]) setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // ── Submit ───────────────────────────────────────────────
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) {
      setFormErrors(err);
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (modalMode === 'add') {
        const newStudent: Student = {
          id: Date.now(),
          ...form,
          gender: form.gender as 'L' | 'P',
          created_at: new Date().toISOString().slice(0, 10),
        };
        setStudents((prev) => [newStudent, ...prev]);
        showToast(`Siswa "${form.full_name}" berhasil ditambahkan!`, 'success');
        addModalRef.current?.close();
      } else if (selected) {
        setStudents((prev) =>
          prev.map((s) =>
            s.id === selected.id ? { ...s, ...form, gender: form.gender as 'L' | 'P' } : s,
          ),
        );
        showToast(`Data "${form.full_name}" berhasil diperbarui!`, 'success');
        editModalRef.current?.close();
      }
      setSaving(false);
    }, 1100);
  };

  // ── Modal box style ──────────────────────────────────────
  const modalBoxStyle: React.CSSProperties = {
    background: 'linear-gradient(160deg, #0f172a 0%, #111827 100%)',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
    borderRadius: '1rem',
    padding: 0,
    maxWidth: '38rem',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
  };

  // ── Reusable modal form ──────────────────────────────────
  const ModalForm = ({
    dialogRef,
    isEdit,
  }: {
    dialogRef?: React.RefObject<HTMLDialogElement>;
    isEdit: boolean;
  }) => (
    <>
      {/* Handle */}
      <div className="flex justify-center pt-3 pb-1 sm:hidden">
        <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
      </div>

      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b sticky top-0 z-10"
        style={{
          borderColor: 'rgba(255,255,255,0.08)',
          background: 'rgba(15,23,42,0.95)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: isEdit ? 'rgba(167,139,250,0.15)' : 'rgba(56,189,248,0.15)' }}
          >
            {isEdit ? <Pencil size={14} color="#a78bfa" /> : <Plus size={14} color="#38bdf8" />}
          </div>
          <div>
            <p className="text-white text-sm font-semibold">
              {isEdit ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
            </p>
            <p className="text-slate-500 text-xs">
              {isEdit ? `Mengubah data ${selected?.full_name}` : 'Isi data siswa dengan lengkap'}
            </p>
          </div>
        </div>
        <form method="dialog">
          <button className="text-slate-500 hover:text-slate-300 transition-colors p-1">
            <X size={17} />
          </button>
        </form>
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="px-5 py-5 space-y-5">
          {/* Photo upload */}
          <div className="flex justify-center py-2">
            <PhotoUpload
              value={form.photo}
              onChange={(v) => setForm((prev) => ({ ...prev, photo: v }))}
            />
          </div>

          <div className="h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />

          {/* NIS + Nama */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field
              label="NIS"
              name="nis"
              value={form.nis}
              onChange={handleChange}
              error={formErrors.nis}
              placeholder="Contoh: 24001"
              icon={<BookOpen size={14} />}
            />
            <Field
              label="Nama Lengkap"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              error={formErrors.full_name}
              placeholder="Nama lengkap siswa"
              icon={<User size={14} />}
            />
          </div>

          {/* Gender + TTL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="form-control space-y-1">
              <label className="label pb-0">
                <span className="label-text text-slate-300 text-xs font-medium">Jenis Kelamin</span>
              </label>
              <div className="flex gap-2">
                {(['L', 'P'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setForm((p) => ({ ...p, gender: g }));
                      if (formErrors.gender) setFormErrors((p) => ({ ...p, gender: '' }));
                    }}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all"
                    style={{
                      background:
                        form.gender === g
                          ? g === 'L'
                            ? 'rgba(56,189,248,0.18)'
                            : 'rgba(236,72,153,0.18)'
                          : 'rgba(255,255,255,0.05)',
                      border:
                        form.gender === g
                          ? `1px solid ${g === 'L' ? 'rgba(56,189,248,0.4)' : 'rgba(236,72,153,0.4)'}`
                          : '1px solid rgba(255,255,255,0.08)',
                      color: form.gender === g ? (g === 'L' ? '#38bdf8' : '#ec4899') : '#475569',
                    }}
                  >
                    {g === 'L' ? 'Laki-laki' : 'Perempuan'}
                  </button>
                ))}
              </div>
              {formErrors.gender && (
                <p className="text-xs flex items-center gap-1" style={{ color: '#f87171' }}>
                  <AlertCircle size={11} />
                  {formErrors.gender}
                </p>
              )}
            </div>
            <Field
              label="Tanggal Lahir"
              name="birth_date"
              type="date"
              value={form.birth_date}
              onChange={handleChange}
              error={formErrors.birth_date}
              icon={<Calendar size={14} />}
            />
          </div>

          {/* Kelas + Tingkat */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field
              label="Tingkatan"
              name="grade"
              as="select"
              value={form.grade}
              onChange={handleChange}
              options={GRADE_OPTIONS}
            />
            <Field
              label="Kelas"
              name="classroom"
              as="select"
              value={form.classroom}
              onChange={handleChange}
              options={CLASS_OPTIONS}
            />
          </div>

          {/* Telepon + Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field
              label="Nomor Telepon"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="08xxxxxxxxxx"
              icon={<Phone size={14} />}
            />
            <Field
              label="Status"
              name="status"
              as="select"
              value={form.status}
              onChange={handleChange}
              options={[...STATUS_OPTIONS]}
            />
          </div>

          {/* Alamat */}
          <Field
            label="Alamat"
            name="address"
            as="textarea"
            value={form.address}
            onChange={handleChange}
            placeholder="Alamat lengkap siswa"
          />
        </div>

        {/* Footer */}
        <div
          className="flex gap-3 px-5 pb-5 sticky bottom-0"
          style={{
            background: 'rgba(15,23,42,0.95)',
            backdropFilter: 'blur(12px)',
            paddingTop: '0.75rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <form method="dialog" className="flex-1">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-sm font-medium transition-opacity hover:opacity-70"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: '#94a3b8',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              Batal
            </button>
          </form>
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
            {saving ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Siswa'}
          </button>
        </div>
      </form>
    </>
  );

  return (
    <div
      className="min-h-screen w-full px-4 py-6 md:px-6 md:py-8"
      style={{ background: '#0b1120', fontFamily: "'Georgia', serif", color: '#e2e8f0' }}
    >
      <style>{`
        @keyframes fadeDown  { from { opacity:0; transform:translate(-50%,-12px) } to { opacity:1; transform:translate(-50%,0) } }
        @keyframes skShimmer { 0%,100% { opacity:.4 } 50% { opacity:.9 } }
        @keyframes fadeUp    { from { opacity:0; transform:translateY(6px) } to { opacity:1; transform:translateY(0) } }
        .modal::backdrop     { background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.5); cursor: pointer; }
      `}</style>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: '' })}
      />

      {/* ── Header ── */}
      <div className="max-w-5xl mx-auto mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-600 mb-4">
          <span>Dashboard</span>
          <span>/</span>
          <span style={{ color: '#38bdf8' }}>Data Siswa</span>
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
              <Users size={20} color="white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg md:text-xl leading-tight">Data Siswa</h1>
              <p className="text-slate-500 text-xs mt-0.5">Kelola data siswa sekolah</p>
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
            <Plus size={16} /> Tambah Siswa
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Siswa', value: students.length, color: '#38bdf8' },
            {
              label: 'Aktif',
              value: students.filter((s) => s.status === 'Aktif').length,
              color: '#34d399',
            },
            {
              label: 'Tidak Aktif',
              value: students.filter((s) => s.status === 'Tidak Aktif').length,
              color: '#f87171',
            },
            {
              label: 'Lulus',
              value: students.filter((s) => s.status === 'Lulus').length,
              color: '#a78bfa',
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-3 md:p-4"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <p className="text-white font-bold text-xl leading-none">
                {isLoading ? '—' : s.value}
              </p>
              <p className="text-xs mt-1.5 font-medium" style={{ color: s.color }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <div
              className="flex items-center gap-2 flex-1 px-3 py-2.5 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.09)',
              }}
            >
              <Search size={14} className="text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="Cari nama, NIS, atau kelas..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="bg-transparent outline-none text-sm text-white placeholder:text-slate-600 w-full"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="text-slate-500 hover:text-slate-300"
                >
                  <X size={13} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilter((v) => !v)}
              className="px-3 py-2.5 rounded-xl text-slate-400 hover:text-white transition-colors"
              style={{
                background: showFilter ? 'rgba(56,189,248,0.1)' : 'rgba(255,255,255,0.05)',
                border: showFilter
                  ? '1px solid rgba(56,189,248,0.3)'
                  : '1px solid rgba(255,255,255,0.09)',
                color: showFilter ? '#38bdf8' : undefined,
              }}
            >
              <Filter size={16} />
            </button>
          </div>

          {/* Filter chips */}
          {showFilter && (
            <div
              className="flex flex-wrap gap-2 p-3 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="flex items-center gap-2 flex-wrap w-full">
                <span className="text-xs text-slate-500 font-medium w-full sm:w-auto">
                  Tingkatan:
                </span>
                {['Semua', ...GRADE_OPTIONS].map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setFilterGrade(g);
                      setPage(1);
                    }}
                    className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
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
              <div className="flex items-center gap-2 flex-wrap w-full">
                <span className="text-xs text-slate-500 font-medium w-full sm:w-auto">Status:</span>
                {['Semua', ...STATUS_OPTIONS].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setFilterStatus(s);
                      setPage(1);
                    }}
                    className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background:
                        filterStatus === s ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)',
                      color: filterStatus === s ? '#38bdf8' : '#64748b',
                      border:
                        filterStatus === s
                          ? '1px solid rgba(56,189,248,0.3)'
                          : '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Table */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Desktop header */}
          <div
            className="hidden md:grid grid-cols-[auto_2.5fr_1fr_1fr_1fr_1fr_auto] gap-3 px-5 py-3 text-xs font-medium text-slate-500 border-b"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <span className="w-10" />
            <span>Nama Siswa</span>
            <span>NIS</span>
            <span>Kelas</span>
            <span>Gender</span>
            <span>Status</span>
            <span>Aksi</span>
          </div>

          <div>
            {isLoading ? (
              <div className="p-4">
                <TableSkeleton />
              </div>
            ) : paginated.length === 0 ? (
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
            ) : (
              paginated.map((s, i) => (
                <div
                  key={s.id}
                  className="group border-b hover:bg-white/[0.02] transition-colors"
                  style={{
                    borderColor: 'rgba(255,255,255,0.04)',
                    animation: `fadeUp 0.3s ease ${i * 0.04}s both`,
                  }}
                >
                  {/* Mobile */}
                  <div className="flex items-center gap-3 px-4 py-3.5 md:hidden">
                    <Avatar name={s.full_name} photo={s.photo} size={42} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-white text-sm font-semibold">{s.full_name}</p>
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                          style={{
                            background: statusStyle[s.status]?.bg,
                            color: statusStyle[s.status]?.color,
                          }}
                        >
                          {s.status}
                        </span>
                      </div>
                      <p className="text-slate-500 text-xs mt-0.5">
                        {s.nis} · {s.classroom} · {genderLabel(s.gender)}
                      </p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => openEdit(s)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(s)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'rgba(248,113,113,0.1)', color: '#f87171' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Desktop */}
                  <div className="hidden md:grid grid-cols-[auto_2.5fr_1fr_1fr_1fr_1fr_auto] gap-3 items-center px-5 py-3.5">
                    <Avatar name={s.full_name} photo={s.photo} size={38} />
                    <div className="min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{s.full_name}</p>
                      <p className="text-slate-600 text-xs truncate">{s.phone || '—'}</p>
                    </div>
                    <span className="text-slate-400 text-sm font-mono">{s.nis}</span>
                    <span className="text-slate-300 text-sm">{s.classroom}</span>
                    <span className="text-slate-400 text-sm">{genderLabel(s.gender)}</span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium w-fit"
                      style={{
                        background: statusStyle[s.status]?.bg,
                        color: statusStyle[s.status]?.color,
                      }}
                    >
                      {s.status}
                    </span>
                    <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEdit(s)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                        style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa' }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(s)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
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

        {/* Pagination */}
        {!isLoading && totalPages > 1 && (
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-slate-600">
              {filtered.length} siswa · halaman {page} dari {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-30 transition-opacity"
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
                className="w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-30 transition-opacity"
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

      {/* Modal Tambah */}
      <dialog ref={addModalRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box" style={modalBoxStyle}>
          <ModalForm
            // dialogRef={addModalRef}
            isEdit={false}
          />
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      {/* Modal Edit */}
      <dialog ref={editModalRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box" style={modalBoxStyle}>
          <ModalForm
            // dialogRef={editModalRef}
            isEdit={true}
          />
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
}
