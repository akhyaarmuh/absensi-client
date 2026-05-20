import { Loader2 } from 'lucide-react';
import type { UpdatePasswordRequest } from '../../../../lib/api/UserApi';
import FormInput from './FormInput';
import PasswordInfo from './PasswordInfo';
import type { Ref } from 'react';

interface PasswordTabProps {
  handleSubmit: React.SubmitEventHandler<HTMLFormElement>;
  form: UpdatePasswordRequest;
  handleChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  isSubmitting: boolean;
  formError: Record<string, { errors: string[] }>;
  confPassInput: Ref<HTMLInputElement> | undefined;
}

const PasswordTab: React.FC<PasswordTabProps> = ({
  handleSubmit,
  form,
  handleChange,
  isSubmitting,
  formError,
  confPassInput,
}) => {
  return (
    <>
      <PasswordInfo />

      <form onSubmit={handleSubmit} className="space-y-5 mt-5">
        <FormInput
          disabled={isSubmitting}
          label="Katasandi Saat Ini"
          name="password"
          placeholder="Masukkan katasandi lama..."
          value={form.password}
          onChange={handleChange}
          withSuffix
        />

        <div className="pt-1" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }} />

        <FormInput
          disabled={isSubmitting}
          label="Katasandi Baru"
          name="new_password"
          placeholder="Masukkan katasandi baru..."
          value={form.new_password}
          onChange={handleChange}
          error={formError.new_password?.errors[0]}
          withSuffix
        />

        <FormInput
          disabled={isSubmitting}
          ref={confPassInput}
          label="Konfirmasi Katasandi Baru"
          name="conf_password"
          placeholder="Ulangi katasandi baru..."
          withSuffix
          pattern={form.new_password}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90 flex items-center justify-center gap-2 mt-7"
          style={{
            background: isSubmitting
              ? 'rgba(56,189,248,0.3)'
              : 'linear-gradient(135deg,#38bdf8,#6366f1)',
            boxShadow: isSubmitting ? 'none' : '0 4px 16px rgba(56,189,248,0.25)',
          }}
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting ? 'Menyimpan...' : 'Ubah Password'}
        </button>
      </form>
    </>
  );
};

export default PasswordTab;
