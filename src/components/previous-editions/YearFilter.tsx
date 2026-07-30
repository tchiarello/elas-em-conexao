import { useState, useEffect } from 'react';

import { Select } from '../index';

import styles from '../../styles/YearFilter.module.scss';

interface YearFilterProps {
  availableYears: (number | 'all')[];
  selectedYear: number | 'all' | null;
  onYearChange: (year: number | 'all' | null) => void;
}

export default function YearFilter({
  availableYears,
  selectedYear,
  onYearChange,
}: YearFilterProps) {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 600);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 600);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const numericalYears = availableYears.filter(
    (year) => year !== 'all',
  ) as number[];

  const allOption = availableYears.includes('all');

  if (isDesktop) {
    return (
      <div className="flex gap-2 items-center mb-[4px] justify-center">
        <div
          aria-roledescription={
            numericalYears.length > 3 ? 'carousel' : undefined
          }
          className={`flex gap-4 overflow-x-auto pb-2 scroll-smooth ${styles['custom-scrollbar']} max-w-[15rem]`}>
          {numericalYears.map((year) => (
            <button
              key={year}
              role="group"
              aria-roledescription="slide"
              onClick={() => onYearChange(year)}
              className={`px-4 py-2 font-medium transition-colors text-sm hover:bg-gray-100 flex-shrink-0 ${
                selectedYear === year
                  ? 'border-b border-blue-700 text-blue-700'
                  : 'text-gray-700'
              }`}
              aria-current={selectedYear === year ? 'page' : undefined}>
              {year}
            </button>
          ))}
        </div>

        {allOption && (
          <div className={`pb-2 ${numericalYears.length > 3 ? 'ml-3' : ''}`}>
            <button
              onClick={() => onYearChange('all')}
              className={`px-4 py-2 font-medium text-sm transition-colors hover:bg-gray-100 uppercase ${
                selectedYear === 'all'
                  ? 'border-b border-blue-700 text-blue-700'
                  : 'text-gray-700'
              }`}
              aria-current={selectedYear === 'all' ? 'page' : undefined}>
              Todas
            </button>
          </div>
        )}
      </div>
    );
  }

  const mobileOptions = () => {
    const years = numericalYears
      .map((year) => ({
        value: year,
        label: String(year),
      }))
      .sort((a, b) => b.value - a.value);

    if (!allOption) return years;

    const options = [
      ...years,
      {
        value: 'all',
        label: 'Todas',
      },
    ];

    return options;
  };

  return (
    <div className="mb-8">
      <Select
        options={mobileOptions()}
        value={selectedYear}
        onChange={(value) => {
          if (value === 'all') {
            onYearChange('all');
          } else {
            onYearChange(Number(value));
          }
        }}
      />
    </div>
  );
}
