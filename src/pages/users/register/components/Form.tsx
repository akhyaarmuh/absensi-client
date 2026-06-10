import { Eye, EyeOff, Mail, User, Lock } from 'lucide-react';
import type { RegisterRequest } from '../../../../lib/api/UserApi';
import FormTerms from './FormTerms';
import FormInput from './FormInput';
import type { ErrorData422 } from '../../../../lib/api';

interface FormProps {
  handleSubmit: React.SubmitEventHandler<HTMLFormElement>;
  handleChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  isSubmitting: boolean;
  form: RegisterRequest;
  formError: ErrorData422;
  isShowPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  errorMessage: string;
}

const Form: React.FC<FormProps> = ({
  handleSubmit,
  isSubmitting,
  form,
  formError,
  handleChange,
  isShowPassword,
  setShowPassword,
  errorMessage,
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormInput
        isSubmitting={isSubmitting}
        label="Nama Lengkap"
        icon={User}
        name="full_name"
        type="text"
        value={form.full_name}
        error={formError.full_name?.errors[0]}
        handleChange={handleChange}
        placeholder="Contoh: Ahmad Fauzi"
      />

      <FormInput
        isSubmitting={isSubmitting}
        label="Email"
        icon={Mail}
        name="email"
        type="text"
        value={form.email}
        error={formError.email?.errors[0]}
        handleChange={handleChange}
        placeholder="nama@sekolah.sch.id"
      />

      <FormInput
        isSubmitting={isSubmitting}
        label="Katasandi"
        icon={Lock}
        name="password"
        type={isShowPassword ? 'text' : 'password'}
        value={form.password}
        error={formError.password?.errors[0]}
        handleChange={handleChange}
        placeholder="Min. 8 karakter"
      >
        <button
          type="button"
          onClick={() => setShowPassword(!isShowPassword)}
          className="text-slate-400 hover:text-slate-200 transition-colors"
        >
          {isShowPassword ? (
            <EyeOff
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-4 h-4"
            />
          ) : (
            <Eye
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-4 h-4"
            />
          )}
        </button>
      </FormInput>

      <FormTerms />

      {errorMessage && <p className="text-error text-sm text-center">{errorMessage}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn w-full border-0 text-white font-semibold text-sm tracking-wide mt-2"
        style={{
          background: isSubmitting
            ? 'rgba(56,189,248,0.3)'
            : 'linear-gradient(135deg, #38bdf8, #6366f1)',
          borderRadius: '10px',
          boxShadow: isSubmitting ? 'none' : '0 4px 20px rgba(56,189,248,0.25)',
          transition: 'all 0.2s',
        }}
      >
        {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : 'Daftar Sekarang'}
      </button>
    </form>
  );
};

export default Form;
