import { useState, useRef, useEffect } from 'react';
import { Check } from '@mui/icons-material';

interface SelectProps {
  options: {
    value: number | string;
    label: string;
  }[];
  value: number | string | null;
  onChange: (value: number | string) => void;
  placeholder?: string;
}

export default function Select({
  options,
  value,
  onChange,
  placeholder = 'Selecione',
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const sortedOptions = () => {
    if (!value) return options;

    const remainingOptions = options.filter((opt) => opt.value !== value);
    const selectedOption = {
      value,
      label: options.find((opt) => opt.value === value)?.label || String(value),
    };

    return [selectedOption, ...remainingOptions];
  };

  const displayValue =
    options.find((opt) => opt.value === value)?.label || placeholder;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  const handleOptionClick = (option: number | string) => {
    onChange(option);
    setIsOpen(false);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    if (newValue) {
      onChange(newValue as number | string);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <select
        value={value ?? ''}
        onChange={handleSelectChange}
        className="absolute opacity-0 w-0 h-0 pointer-events-none"
        aria-hidden="true">
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded border border-gray-300 bg-white text-blue-700 text-sm cursor-pointer flex justify-between items-center w-full min-w-[120px] transition-colors hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-600">
        <span>{displayValue}</span>
        <svg
          className={`w-3 h-3 ml-2 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 min-w-full"
          style={{
            minWidth: triggerRef.current
              ? triggerRef.current.offsetWidth
              : '120px',
          }}>
          <ul>
            {sortedOptions().map((option) => (
              <li key={option.value}>
                <button
                  onClick={() => handleOptionClick(option.value)}
                  className={`w-full px-4 py-2 flex items-center justify-start text-left text-sm transition-colors ${
                    value === option.value
                      ? 'bg-gray-100 text-blue-700'
                      : 'bg-white text-blue-700 hover:bg-gray-100'
                  }`}>
                  {value === option.value && (
                    <Check fontSize="small" color="inherit" className="mr-2" />
                  )}
                  <span>{option.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
