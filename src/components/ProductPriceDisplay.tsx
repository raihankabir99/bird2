import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';

interface ProductPriceDisplayProps {
  price: number;
  originalPrice?: number;
  lang: 'en' | 'ar';
  size?: 'normal' | 'large';
}

export const ProductPriceDisplay: React.FC<ProductPriceDisplayProps> = ({
  price,
  originalPrice,
  lang,
  size = 'normal',
}) => {
  const formatted = price.toLocaleString('en-US');
  const currency = lang === 'ar' ? 'ر.س' : 'SAR';
  const numClass =
    size === 'large'
      ? 'text-2xl sm:text-3xl font-serif font-bold text-primary tabular-nums'
      : 'font-serif font-bold text-lg text-primary tabular-nums';
  const curClass =
    size === 'large'
      ? 'text-xs font-sans font-semibold tracking-wider text-primary/80 uppercase'
      : 'text-[11px] font-sans font-semibold tracking-wider text-primary/80 uppercase';

  return (
    <div className="flex items-baseline gap-2">
      <div className="flex items-baseline gap-1">
        <span className={numClass}>{formatted}</span>
        <span className={curClass}>{currency}</span>
      </div>
      {originalPrice && (
        <span className="text-xs text-on-surface-variant line-through tabular-nums font-serif">
          {originalPrice.toLocaleString('en-US')} {currency}
        </span>
      )}
    </div>
  );
};

interface AddProductButtonProps {
  onClick: (e: React.MouseEvent) => void;
  lang: 'en' | 'ar';
  label?: string;
  className?: string;
}

export const AddProductButton: React.FC<AddProductButtonProps> = ({
  onClick,
  lang,
  label,
  className = '',
}) => {
  const defaultLabel = lang === 'ar' ? 'أضف' : 'Add';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[40px] px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs ${className}`}
    >
      <span className="relative inline-flex items-center justify-center">
        <ShoppingCart className="w-3.5 h-3.5" />
        <Plus className="w-2.5 h-2.5 absolute -top-1 -right-1 stroke-[3]" />
      </span>
      <span>{label || defaultLabel}</span>
    </button>
  );
};
