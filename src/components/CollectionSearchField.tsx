import React from 'react';
import { Search, X } from 'lucide-react';

interface CollectionSearchFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  clearLabel: string;
  className?: string;
}

/** Shared search input so shop and every collection search identically. */
export const CollectionSearchField: React.FC<CollectionSearchFieldProps> = ({
  id,
  value,
  onChange,
  label,
  placeholder,
  clearLabel,
  className = '',
}) => {
  return (
    <div className={`relative flex-1 min-w-0 ${className}`}>
      <Search
        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        autoComplete="off"
        dir="auto"
        className="w-full min-h-[44px] rounded-xl border border-outline-variant/40 bg-surface-container-low ps-10 pe-11 text-sm font-medium text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute end-1 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
