import { Eye, EyeOff } from 'lucide-react';
import { useState, type InputHTMLAttributes } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder: string;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  error?: string;
  withSuffix?: boolean;
  ref?: React.Ref<HTMLInputElement> | undefined;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  type,
  name,
  placeholder,
  value,
  onChange,
  error,
  withSuffix,
  ref,
  ...props
}) => {
  const [isShow, setShow] = useState(false);

  return (
    <div className="form-control">
      <label className="label pb-1">
        <span className="label-text text-slate-300 text-sm font-medium">{label}</span>
      </label>
      <div className="relative">
        <input
          ref={ref}
          autoComplete="off"
          required
          type={type ? type : isShow ? 'text' : 'password'}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-slate-600 outline-none transition-all"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: error ? '1px solid rgba(248,113,113,0.6)' : '1px solid rgba(255,255,255,0.1)',
            paddingRight: withSuffix ? '3rem' : undefined,
          }}
          {...props}
        />

        {withSuffix && (
          <button
            type="button"
            onClick={() => setShow(!isShow)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            {isShow ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && (
        <p className="text-xs mt-1 ml-1" style={{ color: '#f87171' }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default FormInput;
