import clsx from 'clsx';
import type { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';

interface ButtonProps extends DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> {
  children: React.ReactNode;
  className?: string;
  color?: keyof typeof colors;
  customStyle?: keyof typeof styles;
  behavior?: keyof typeof behaviors;
  size?: keyof typeof sizes;
  modifier?: keyof typeof modifiers;
}

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  color,
  customStyle,
  behavior,
  size = 'md',
  modifier,
  ...props
}) => {
  const buttonClass = clsx(
    'btn rounded-xl',
    color && colors[color],
    customStyle && styles[customStyle],
    behavior && behaviors[behavior],
    size && sizes[size],
    modifier && modifiers[modifier],
    className && className,
  );

  return (
    <button
      {...props}
      className={buttonClass}
      // style={
      //   color === 'customPrimary'
      //     ? {
      //         background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
      //         boxShadow: '0 4px 16px rgba(56,189,248,0.25)',
      //       }
      //     : {}
      // }
    >
      {children}
    </button>
  );
};

export default Button;

const colors = {
  neutral: 'btn-neutral',
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  info: 'btn-info',
  success: 'btn-success',
  warning: 'btn-warning',
  error: 'btn-error',
  customPrimary: 'transition-opacity hover:opacity-90 text-white border-0',
};

const styles = {
  outline: 'btn-outline',
  dash: 'btn-dash',
  soft: 'btn-soft',
  ghost: 'btn-ghost',
  link: 'btn-link',
};

const behaviors = {
  active: 'btn-active',
  disabled: 'btn-disabled',
};

const sizes = {
  xs: 'btn-xs',
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
  xl: 'btn-xl',
};

const modifiers = {
  wide: 'btn-wide',
  block: 'btn-block',
  square: 'btnsquared',
  circle: 'btcirclelg',
};
