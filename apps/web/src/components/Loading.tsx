interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export default function Loading({
  size = 'md',
  label = 'Carregando',
  className = '',
}: LoadingProps) {
  const sizeStyles = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-[3px]',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <span
      aria-label={label}
      role="status"
      className={`inline-block animate-spin rounded-full border-blue-100 border-t-blue-600 ${sizeStyles[size]} ${className}`}
    />
  );
}
