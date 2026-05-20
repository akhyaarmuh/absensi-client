import type { LucideIcon } from 'lucide-react';

interface FormInputProps {
  label: string;
  name: string;
  error: string;
  type: React.HTMLInputTypeAttribute;
  value: string;
  handleChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  icon: LucideIcon;
  placeholder: string;
  isSubmitting: boolean;
  children?: React.ReactNode;
}

const FormInput: React.FC<FormInputProps> = ({
  icon: Icon,
  type,
  label,
  name,
  error,
  value,
  handleChange,
  placeholder,
  isSubmitting,
  children,
}) => {
  return (
    <div className="form-control">
      <label className="label pb-1">
        <span className="label-text text-slate-300 text-sm font-medium">{label}</span>
      </label>
      <label
        className="input w-full input-bordered flex items-center gap-2"
        style={{
          background: 'rgba(255,255,255,0.06)',
          border: error ? '1px solid rgba(239,68,68,0.7)' : '1px solid rgba(255,255,255,0.12)',
          borderRadius: '10px',
          color: 'white',
        }}
      >
        <Icon
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-4 h-4 text-slate-400 shrink-0"
        />
        <input
          readOnly={isSubmitting}
          required
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className="grow bg-transparent outline-none text-white placeholder:text-slate-500 text-sm"
        />
        {children}
      </label>
      {error && <p className="text-error text-xs mt-1 ml-1">{error}</p>}
    </div>
  );
};

export default FormInput;
