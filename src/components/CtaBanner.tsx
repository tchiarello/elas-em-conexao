interface CtaBannerProps {
  children: React.ReactNode;
  alignment?: 'left' | 'center';
  color?: 'primary' | 'secondary' | 'neutral';
  className?: string;
}

export default function CtaBanner({
  children,
  alignment = 'left',
  color = 'primary',
  className,
}: CtaBannerProps) {
  const baseStyles =
    'rounded-lg px-10 py-8 flex flex-col gap-6 justify-center w-full h-full';

  const aligmentStyles = {
    left: 'items-start',
    center: 'text-center items-center',
  };

  const colorStyles = {
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-rose-100 text-blue-700',
    neutral: 'bg-gray-300 text-gray-700',
  };

  const combinedClassName = `${baseStyles} ${aligmentStyles[alignment]} ${colorStyles[color]} ${className}`;

  return <div className={combinedClassName}>{children}</div>;
}
