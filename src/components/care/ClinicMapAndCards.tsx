import React from 'react';
import { ExternalLink, MapPin, Navigation, Phone, ShieldAlert } from 'lucide-react';
import { VetClinicItem } from '../../types';
import { useStore } from '../../context/StoreContext';

interface ClinicCardProps {
  clinic: VetClinicItem;
  selected: boolean;
  onSelect: () => void;
}

export const ClinicCard: React.FC<ClinicCardProps> = ({ clinic, selected, onSelect }) => {
  const { lang } = useStore();
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinic.mapQuery
  )}`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    clinic.mapQuery
  )}`;

  return (
    <article
      className={`bg-surface-container-lowest rounded-3xl p-5 border transition-all space-y-3.5 ${
        selected ? 'border-primary shadow-sm' : 'border-outline-variant/25'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            {clinic.specialtyLabel[lang]} ·{' '}
            {clinic.verified ? (
              <span className="text-primary">{lang === 'ar' ? 'بيانات موثقة' : 'Verified'}</span>
            ) : (
              <span className="text-tertiary">
                {lang === 'ar' ? 'تجريبي · غير موثق' : 'DEMO · NOT VERIFIED'}
              </span>
            )}
          </p>
          <button type="button" onClick={onSelect} className="text-start cursor-pointer">
            <h3 className="font-serif-display text-lg font-bold text-primary hover:text-secondary transition-colors">
              {clinic.name[lang]}
            </h3>
          </button>
          <p className="text-xs font-medium text-on-surface-variant">{clinic.area[lang]}</p>
        </div>
      </div>

      <p className="text-xs text-on-surface-variant leading-relaxed">{clinic.address[lang]}</p>

      <div className="bg-surface-container-low rounded-2xl p-3 text-xs space-y-1 text-on-surface-variant">
        <p>
          <strong className="text-primary">{lang === 'ar' ? 'الهاتف:' : 'Phone:'}</strong>{' '}
          {clinic.phone ?? (lang === 'ar' ? 'غير موثق بالعرض التجريبي — تحقق عبر خرائط جوجل' : 'Unverified in demo — check Google Maps')}
        </p>
        <p>
          <strong className="text-primary">{lang === 'ar' ? 'الساعات:' : 'Hours:'}</strong>{' '}
          {clinic.hours ?? (lang === 'ar' ? 'يُرجى التحقق من الساعات الفعلية عبر خرائط جوجل' : 'Confirm live opening hours via Google Maps')}
        </p>
      </div>

      <p className="text-xs text-on-surface-variant leading-relaxed">{clinic.notes[lang]}</p>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {clinic.phone ? (
          <a
            href={`tel:${clinic.phone}`}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'اتصال' : 'Call Clinic'}</span>
          </a>
        ) : (
          <span className="min-h-[40px] px-3.5 py-2 rounded-xl bg-surface-container text-on-surface-variant text-xs font-semibold inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'الهاتف عبر الخرائط' : 'Phone on Maps'}</span>
          </span>
        )}

        <a
          href={googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-secondary text-on-secondary text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'الاتجاهات' : 'Directions'}</span>
        </a>

        <a
          href={googleMapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/35 text-primary text-xs font-bold inline-flex items-center gap-1.5 hover:border-primary"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'عرض في الخرائط' : 'Open Maps'}</span>
        </a>
      </div>
    </article>
  );
};

interface ClinicMapProps {
  clinics: VetClinicItem[];
  selectedId: string;
  onSelectClinic: (id: string) => void;
  userCoords: { lat: number; lng: number } | null;
  searchQuery: string;
}

export const ClinicMap: React.FC<ClinicMapProps> = ({
  clinics,
  selectedId,
  onSelectClinic,
  userCoords,
  searchQuery,
}) => {
  const { lang } = useStore();
  const activeClinic = clinics.find((c) => c.id === selectedId) ?? clinics[0];

  const liveSearchTerm = searchQuery.trim()
    ? `veterinary clinic near ${searchQuery.trim()}`
    : userCoords
    ? `veterinary clinic near ${userCoords.lat.toFixed(4)},${userCoords.lng.toFixed(4)}`
    : activeClinic?.mapQuery || 'veterinary clinic near Al Hofuf Al Ahsa Saudi Arabia';

  return (
    <div className="bg-surface-container-low rounded-[28px] border border-outline-variant/25 overflow-hidden flex flex-col">
      <div className="p-4 sm:p-5 border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            {lang === 'ar'
              ? 'خريطة توضيحية · المواقع ليست إحداثيات حقيقية'
              : 'Illustrative Map · Pins Are Not Real Coordinates'}
          </p>
          <h2 className="font-serif-display text-lg font-bold text-primary">
            {lang === 'ar' ? 'موقع البحث في الأحساء والشرقية' : 'Al Ahsa & Regional Clinic Map'}
          </h2>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(liveSearchTerm)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[40px] px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold inline-flex items-center gap-1.5"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'بحث حي في خرائط جوجل' : 'Live Google Maps Search'}</span>
        </a>
      </div>

      {/* Interactive SVG Map Canvas showing store + sample pins cleanly without paid API keys */}
      <div className="relative h-72 sm:h-80 bg-[#efe7d8] overflow-hidden p-4">
        <svg
          viewBox="0 0 600 320"
          className="w-full h-full rounded-2xl border border-outline-variant/30 bg-[#f6efe2]"
          role="img"
          aria-label={lang === 'ar' ? 'خريطة العيادات البيطرية التجريبية' : 'Sample Veterinary Clinic Discovery Map'}
        >
          {/* Decorative map grid & roads */}
          <g stroke="#ded5c3" strokeWidth="1.5">
            <line x1="0" y1="80" x2="600" y2="80" />
            <line x1="0" y1="160" x2="600" y2="160" />
            <line x1="0" y1="240" x2="600" y2="240" />
            <line x1="150" y1="0" x2="150" y2="320" />
            <line x1="300" y1="0" x2="300" y2="320" />
            <line x1="450" y1="0" x2="450" y2="320" />
          </g>
          <path d="M 40 260 Q 250 180 560 95" fill="none" stroke="#c8bfa9" strokeWidth="6" />
          <path d="M 190 25 Q 270 150 380 295" fill="none" stroke="#c8bfa9" strokeWidth="5" />

          {/* Store Anchor Pin */}
          <g transform="translate(275, 165)">
            <circle r="14" fill="#003533" />
            <text x="0" y="4" textAnchor="middle" fill="#ffdea6" fontSize="11" fontWeight="bold">
              CN
            </text>
            <text x="0" y="28" textAnchor="middle" fill="#003533" fontSize="10" fontWeight="bold">
              CozyNest Store
            </text>
          </g>

          {/* Clinic Demo Pins — decorative placement, NOT geographic coordinates */}
          {clinics.map((c, idx) => {
            const positions = [
              { x: 165, y: 115 },
              { x: 415, y: 105 },
              { x: 350, y: 225 },
              { x: 485, y: 210 },
            ];
            const pos = positions[idx % positions.length];
            const isSel = c.id === selectedId;
            return (
              <g
                key={c.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => onSelectClinic(c.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectClinic(c.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isSel}
                aria-label={c.name[lang]}
                className="cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <circle
                  r={isSel ? 13 : 10}
                  fill={isSel ? '#b7210c' : '#ffffff'}
                  stroke="#b7210c"
                  strokeWidth="2.5"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill={isSel ? '#ffffff' : '#b7210c'}
                  fontSize="10"
                  fontWeight="bold"
                >
                  V
                </text>
                <text
                  x="0"
                  y="24"
                  textAnchor="middle"
                  fill="#1e1b15"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {c.specialty.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>

        {clinics.length === 0 && (
          <div className="absolute inset-4 rounded-2xl bg-surface-container-lowest/92 border border-outline-variant/40 flex items-center justify-center p-6 text-center">
            <p className="text-xs sm:text-sm font-semibold text-primary leading-relaxed max-w-xs">
              {lang === 'ar'
                ? 'لا توجد سجلات تجريبية مطابقة للخريطة. استخدم "بحث حي في خرائط جوجل" للعيادات الحقيقية.'
                : 'No demo listings match the map filter. Use “Live Google Maps Search” for real clinics.'}
            </p>
          </div>
        )}

        {userCoords && (
          <div className="absolute bottom-6 start-6 bg-surface-container-lowest/95 px-3 py-1.5 rounded-full text-[11px] font-bold text-primary border border-outline-variant/40 shadow-xs tabular-nums inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-secondary" />
            <span>
              {userCoords.lat.toFixed(3)}, {userCoords.lng.toFixed(3)}
            </span>
          </div>
        )}
      </div>

      <div className="p-4 bg-surface-container-lowest border-t border-outline-variant/20 flex items-start gap-2.5 text-xs text-on-surface-variant">
        <ShieldAlert className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          {activeClinic ? (
            <p>
              {lang === 'ar'
                ? `العنصر المحدد: ${activeClinic.name.ar} — سجل تجريبي غير موثق. المواقع على الخريطة توضيحية وليست إحداثيات حقيقية.`
                : `Selected: ${activeClinic.name.en} — demo listing, not verified. Map pins are illustrative and are not real coordinates.`}
            </p>
          ) : null}
          <p>
            {lang === 'ar'
              ? 'لا تتوفر بيانات عيادات حية بدون خدمة خرائط — اضغط "بحث حي في خرائط جوجل" للحصول على العيادات الحقيقية المفتوحة الآن.'
              : 'Live clinic records need a map service integration; tap “Live Google Maps Search” for verified clinics open now.'}
          </p>
        </div>
      </div>
    </div>
  );
};
