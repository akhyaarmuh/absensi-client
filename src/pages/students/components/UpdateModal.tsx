import { Camera, Loader2, Phone, Plus, Upload } from 'lucide-react';
import Modal from '../../../components/Modal';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import ReactSelect from '../../../components/ReactSelect';
import type { SelectOptions } from '../../../types';
import { useRef, type ChangeEvent } from 'react';
import type { SearchItemResponse } from '../../../lib/api/StudentApi';
import useUpdate from '../hooks/useUpdate';

interface UpdateModalProps {
  data: SearchItemResponse | null;
  reload: () => Promise<void>;
  gradeOptions: SelectOptions;
}

const UpdateModal: React.FC<UpdateModalProps> = ({ data, reload, gradeOptions }) => {
  const {
    form,
    formRef,
    handleSubmit,
    trigggerSubmit,
    handleChangeForm,
    isSubmitting,
    errorMessage,
    formError,
    firstInputRef,
    genderOptions,
    gender,
    changeGender,
    grade,
    changeGrade,
    preview,
    changeImage,
    isLoading,
    oldImage,
  } = useUpdate(data?.id || '', reload, gradeOptions);

  return (
    <Modal
      id="update_modal"
      header={header(data?.full_name || '')}
      submitButton={
        <Button
          onClick={trigggerSubmit}
          disabled={isSubmitting || isLoading}
          className="text-white items-center justify-center gap-2 transition-opacity hover:opacity-90 sm:w-auto flex-1 sm:flex-none sm:px-10"
          style={{
            background: isSubmitting
              ? 'rgba(56,189,248,0.3)'
              : 'linear-gradient(135deg,#a78bfa,#6366f1)',
            boxShadow: isSubmitting ? 'none' : '0 4px 16px rgba(56,189,248,0.25)',
          }}
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting ? 'Mengubah...' : 'Ubah'}
        </Button>
      }
      isSubmitting={isSubmitting || isLoading}
    >
      <form className="grid sm:grid-cols-2 gap-3" ref={formRef} onSubmit={handleSubmit}>
        {/* image */}
        <div className="col-span-full">
          <div className="flex justify-center py-2">
            <PhotoUpload
              value={
                preview || (oldImage ? `${import.meta.env.VITE_API_URL}/images/${oldImage}` : null)
              }
              onChange={changeImage}
            />
          </div>

          <div className="h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
        </div>

        <Input
          label="NIS"
          placeholder="Contoh: 24001..."
          type="text"
          name="nis"
          autoComplete="off"
          required
          ref={firstInputRef}
          onChange={handleChangeForm}
          disabled={isSubmitting || isLoading}
          value={form.nis}
          error={formError.nis?.errors[0]}
        />
        <Input
          label="Nama Lengkap"
          placeholder="Nama lengkap siswa..."
          type="text"
          name="full_name"
          autoComplete="off"
          required
          onChange={handleChangeForm}
          disabled={isSubmitting || isLoading}
          value={form.full_name}
          error={formError.full_name?.errors[0]}
        />
        <ReactSelect
          label="Jenis Kelamin"
          required
          options={genderOptions}
          value={gender}
          isDisabled={isSubmitting || isLoading}
          error={formError.gender?.errors[0]}
          onChange={changeGender}
        />
        <Input
          lang="id-ID"
          label="Tanggal Lahir"
          type="date"
          name="date_of_birth"
          required
          onChange={handleChangeForm}
          disabled={isSubmitting || isLoading}
          value={form.date_of_birth}
          error={formError.date_of_birth?.errors[0]}
        />
        <ReactSelect
          label="Tingkatan"
          placeholder="Pilih tingkatan..."
          required
          isDisabled={isSubmitting || isLoading}
          options={gradeOptions}
          value={grade}
          error={formError.grade_id?.errors[0]}
          onChange={changeGrade}
        />
        <Input
          label="Nomor Telepon"
          type="text"
          name="phone_number"
          placeholder="628xxxxxxxxxx..."
          autoComplete="off"
          required
          onChange={handleChangeForm}
          disabled={isSubmitting || isLoading}
          value={form.phone_number}
          error={formError.phone_number?.errors[0]}
          icon={Phone}
        />
        <div className="sm:col-span-full">
          <Input
            label="Alamat"
            type="text"
            name="address"
            placeholder="Alamat lengkap siswa..."
            autoComplete="off"
            required
            onChange={handleChangeForm}
            disabled={isSubmitting || isLoading}
            value={form.address}
            error={formError.address?.errors[0]}
          />
        </div>

        {errorMessage && (
          <p className="text-error text-xs text-center col-span-full">{errorMessage}</p>
        )}
      </form>
    </Modal>
  );
};

export default UpdateModal;

const header = (fullName: string) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center"
        style={{ background: 'rgba(167,139,250,0.15)' }}
      >
        <Plus size={15} color="#a78bfa" />
      </div>
      <div>
        <h3 className="text-white font-semibold text-sm">Ubah Data Siswa</h3>
        <p className="text-slate-500 text-xs">Mengubah data {fullName}</p>
      </div>
    </div>
  </div>
);

function PhotoUpload({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (imageFile: File | null) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      onChange(null);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran foto maksimal 2MB');
      return;
    }

    onChange(file);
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
