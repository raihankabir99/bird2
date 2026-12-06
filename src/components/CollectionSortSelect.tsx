import React from 'react';

export interface CollectionSortOption<T extends string> {
  value: T;
  label: string;
}

interface CollectionSortSelectProps<T extends string> {
  value: T;
  options: CollectionSortOption<T>[];
  onChange: (value: T) => void;
  label: string;
  className?: string;
}

/** One sort control for every listing, so ordering behaves the same everywhere. */
export function CollectionSortSelect<T extends string>({
  value,
  options,
  onChange,
  label,
  className = '',
}: CollectionSortSelectProps<T>) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
      aria-label={label}
      className={`min-h-[44px] max-w-full rounded-xl border border-outline-variant/40 bg-surface-container-low px-3.5 py-2 text-xs font-bold text-primary focus:border-primary cursor-pointer ${className}`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
