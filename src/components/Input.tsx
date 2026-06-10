import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';
import type { DetailedHTMLProps, InputHTMLAttributes } from 'react';

interface InputProps extends DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> {
  label?: string;
  error?: string;
  className?: string;
  customStyle?: keyof typeof styles;
  colorInput?: keyof typeof colors;
  sizeInput?: keyof typeof sizes;
  icon?: LucideIcon;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  className,
  customStyle,
  colorInput,
  sizeInput = 'md',
  icon: Icon,
  ...props
}) => {
  const inputClass = clsx(
    'input w-full rounded-xl text-sm text-white placeholder:text-slate-600 outline-none',
    className && className,
    customStyle && styles[customStyle],
    colorInput && colors[colorInput],
    sizeInput && sizes[sizeInput],
  );

  return (
    <fieldset className="fieldset">
      {label && (
        <legend className="fieldset-legend label-text text-slate-300 text-xs font-medium">
          {label}
        </legend>
      )}
      <label
        className={inputClass}
        style={{
          background: 'rgba(255,255,255,0.06)',
          border: error ? '1px solid rgba(248,113,113,0.6)' : '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {Icon && <Icon className="h-[1em] opacity-50" />}
        <input {...props} />
      </label>
      {error && (
        <p className="label text-xs ml-1" style={{ color: '#f87171' }}>
          {error}
        </p>
      )}
    </fieldset>
  );
};

export default Input;

const styles = {
  ghost: 'input-ghost',
};

const colors = {
  neutral: 'input-neutral',
  primary: 'input-primary',
  secondary: 'input-secondary',
  accent: 'input-accent',
  info: 'input-info',
  success: 'input-success',
  warning: 'input-warning',
  error: 'input-error',
};

const sizes = {
  xs: 'input-xs',
  sm: 'input-sm',
  md: 'input-md',
  lg: 'input-lg',
  xl: 'input-xl',
};
