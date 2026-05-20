import { Loader2, Pencil } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import FormInput from './FormInput';
import type { UpdateProfileRequest } from '../../../../lib/api/UserApi';
import clsx from 'clsx';

interface ProfileTabProps {
  isSubmitting: boolean;
  handleSubmit: React.SubmitEventHandler<HTMLFormElement>;
  form: UpdateProfileRequest;
  handleChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  formError: Record<string, { errors: string[] }>;
  role: string;
  isLoading: boolean;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  isSubmitting,
  handleSubmit,
  form,
  handleChange,
  formError,
  role,
  isLoading,
}) => {
  const [avatar, setAvatar] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const handleAvatar: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement> = useCallback(
    (e): void => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    },
    [],
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Avatar */}
      <div
        className="flex flex-col sm:flex-row items-center gap-5 p-5 rounded-2xl"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="relative shrink-0">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white overflow-hidden"
            style={{
              background: avatar ? 'transparent' : 'linear-gradient(135deg,#38bdf8,#6366f1)',
              boxShadow: '0 4px 20px rgba(56,189,248,0.25)',
            }}
          >
            {avatar ? (
              <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              form.full_name[0]
            )}
          </div>
          <button
            // disabled={isSubmitting || isLoading}
            disabled
            type="button"
            onClick={() => fileRef.current?.click()}
            className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg flex items-center justify-center transition-opacity hover:opacity-80"
            style={{
              background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
            }}
          >
            <Pencil size={12} color="white" />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatar}
          />
        </div>

        <div className="text-center sm:text-left">
          <p
            className={clsx('text-white font-semibold text-sm', isLoading && 'skeleton w-full h-5')}
          >
            {form.full_name}
          </p>
          <p className={clsx('text-slate-500 text-xs mt-0.5', isLoading && 'skeleton w-full h-4')}>
            {role}
          </p>
          <p className="text-slate-600 text-xs mt-2">JPG, JPEG, atau PNG · Maks 2MB</p>
          <button
            // disabled={isSubmitting || isLoading}
            disabled
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-2 text-xs font-medium px-3 py-1.5 rounded-lg transition-opacity hover:opacity-80"
            style={{
              background: 'rgba(56,189,248,0.12)',
              color: '#38bdf8',
              border: '1px solid rgba(56,189,248,0.2)',
            }}
          >
            Ganti Foto
          </button>
        </div>
      </div>

      <FormInput
        disabled={isSubmitting || isLoading}
        type="text"
        label="Nama Lengkap"
        name="full_name"
        placeholder="Nama lengkap..."
        value={form.full_name}
        onChange={handleChange}
        error={formError.full_name?.errors[0]}
      />

      <button
        type="submit"
        disabled={isSubmitting || isLoading}
        className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 flex items-center justify-center gap-2 mt-7"
        style={{
          background: isSubmitting
            ? 'rgba(56,189,248,0.3)'
            : 'linear-gradient(135deg,#38bdf8,#6366f1)',
          boxShadow: isSubmitting ? 'none' : '0 4px 16px rgba(56,189,248,0.25)',
        }}
      >
        {isSubmitting && <Loader2 size={14} className="animate-spin" />}
        {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
      </button>
    </form>
  );
};

export default ProfileTab;
