import { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'text' | 'pink';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  href?: string;
  download?: string;
  target?: boolean;
  className?: string;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  onClick,
  href,
  download,
  target = false,
  className = '',
}: ButtonProps) {
  const baseStyles =
    'font-bold transition-colors stretch inline-flex gap-2 items-center justify-center text-center';

  const variantStyles = {
    primary: 'bg-blue-700 text-white px-12 py-3 rounded-full hover:bg-blue-600',
    secondary:
      'border-2 border-pink-600 text-pink-600 px-12 py-3 rounded-full hover:bg-pink-50',
    text: 'text-blue-600 font-bold uppercase tracking-wider hover:underline',
    pink: 'bg-pink-600 text-white px-12 py-3 rounded-full hover:bg-pink-700',
  };

  const sizeStyles = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={!target ? undefined : '_blank'}
        rel="noreferrer"
        download={download}
        className={combinedClassName}>
        {icon && icon}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {icon && icon}
      <span>{children}</span>
    </button>
  );
}
