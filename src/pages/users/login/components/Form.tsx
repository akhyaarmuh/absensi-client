import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import FormInput from './FormInput';
import type { LoginRequest } from '../../../../lib/api/UserApi';

interface FormProps {
  handleSubmit: React.SubmitEventHandler<HTMLFormElement>;
  handleChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  isSubmitting: boolean;
  form: LoginRequest;
  isShowPassword: boolean;
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  errorMessage: string;
}

const Form: React.FC<FormProps> = ({
  handleSubmit,
  handleChange,
  isSubmitting,
  form,
  isShowPassword,
  setShowPassword,
  errorMessage,
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormInput
        handleChange={handleChange}
        isSubmitting={isSubmitting}
        label="Email"
        name="email"
        placeholder="nama@sekolah.sch.id"
        type="text"
        value={form.email}
        icon={Mail}
      />
      <FormInput
        handleChange={handleChange}
        isSubmitting={isSubmitting}
        label="Katasandi"
        name="password"
        placeholder="Masukkan katasandi"
        type={isShowPassword ? 'text' : 'password'}
        value={form.password}
        icon={Lock}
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
        {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : 'Masuk'}
      </button>

      {/* <div className="divider text-slate-600 text-xs">atau masuk dengan</div>
        <LoginOptionButton /> */}
    </form>
  );
};

export default Form;
