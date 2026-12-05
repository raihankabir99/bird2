import React, { useState } from 'react';
import { BellRing, CheckCircle2, Circle, HeartPulse, Plus, ShieldAlert, Trash2, Upload } from 'lucide-react';
import { HealthRecordType, ReminderType, RepeatFrequency } from '../../types';
import { TODAY_ISO } from '../../data/careDemoData';
import { formatClockTime, formatDisplayDate } from '../../utils/datetime';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';

const REMINDER_TYPES: { id: ReminderType; ar: string }[] = [
  { id: 'Feeding Reminder', ar: 'تذكير التغذية' },
  { id: 'Aquarium Cleaning Reminder', ar: 'تذكير تنظيف الحوض' },
  { id: 'Water Change Reminder', ar: 'تذكير تغيير المياه' },
  { id: 'Medicine Reminder', ar: 'تذكير الدواء/المكمل' },
  { id: 'Vet Visit Reminder', ar: 'تذكير زيارة الطبيب البيطري' },
  { id: 'Custom Reminder', ar: 'تذكير مخصص' },
];

const REPEAT_OPTIONS: { id: RepeatFrequency; ar: string }[] = [
  { id: 'Once', ar: 'مرة واحدة' },
  { id: 'Daily', ar: 'يومياً' },
  { id: 'Weekly', ar: 'أسبوعياً' },
  { id: 'Monthly', ar: 'شهرياً' },
];

const HEALTH_TYPES: { id: HealthRecordType; ar: string }[] = [
  { id: 'Health Observation', ar: 'ملاحظة صحية' },
  { id: 'Weight Record', ar: 'سجل الوزن' },
  { id: 'Medication Notes', ar: 'ملاحظات الأدوية' },
  { id: 'Vaccination Record', ar: 'سجل التطعيمات' },
  { id: 'Vet Visit Notes', ar: 'ملاحظات الزيارة البيطرية' },
];

export const RemindersAndHealthSection: React.FC = () => {
  const { lang, showToast } = useStore();
  const {
    pets,
    reminders,
    addReminder,
    toggleReminderCompleted,
    deleteReminder,
    healthRecords,
    addHealthRecord,
    deleteHealthRecord,
  } = useCare();

  const [remTitle, setRemTitle] = useState('');
  const [remType, setRemType] = useState<ReminderType>('Feeding Reminder');
  const [remPetId, setRemPetId] = useState<string>(pets[0]?.id ?? '');
  const [remDate, setRemDate] = useState(TODAY_ISO);
  const [remTime, setRemTime] = useState('09:00');
  const [remRepeat, setRemRepeat] = useState<RepeatFrequency>('Daily');

  const [recPetId, setRecPetId] = useState<string>(pets[0]?.id ?? '');
  const [recType, setRecType] = useState<HealthRecordType>('Weight Record');
  const [recDate, setRecDate] = useState(TODAY_ISO);
  const [recTitle, setRecTitle] = useState('');
  const [recDetails, setRecDetails] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentPreview, setAttachmentPreview] = useState('');

  const getPetName = (id: string) => pets.find((p) => p.id === id)?.name ?? 'Pet';

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!remTitle.trim() || !remPetId || !remDate || !remTime) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال عنوان التذكير والتاريخ والوقت.'
          : 'Please add a reminder title, date and time.'
      );
      return;
    }
    addReminder({
      title: remTitle.trim(),
      type: remType,
      petId: remPetId,
      date: remDate,
      time: remTime,
      repeat: remRepeat,
    });
    setRemTitle('');
  };

  const handleAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachmentName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') setAttachmentPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setAttachmentPreview('');
    }
  };

  const handleAddHealth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recTitle.trim() || !recPetId || !recDate) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال عنوان السجل وتاريخه.'
          : 'Please add a record title and date.'
      );
      return;
    }
    addHealthRecord({
      petId: recPetId,
      type: recType,
      date: recDate,
      title: recTitle.trim(),
      details: recDetails.trim(),
      attachmentName: attachmentName || undefined,
      attachmentPreview: attachmentPreview || undefined,
    });
    setRecTitle('');
    setRecDetails('');
    setAttachmentName('');
    setAttachmentPreview('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Care Reminders */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <BellRing className="w-6 h-6 text-secondary" />
          <div>
            <h2 className="font-serif-display text-2xl font-bold text-primary">
              {lang === 'ar' ? 'تذكيرات الرعاية' : 'Care Reminders'}
            </h2>
            <p className="text-xs text-on-surface-variant">
              {lang === 'ar'
                ? 'مواعيد التغذية، تغيير مياه الحوض، الأدوية، أو متابعة الطبيب البيطري.'
                : 'Schedule feeding, water changes, tank cleaning, medication, or custom tasks.'}
            </p>
          </div>
        </div>

        {pets.length === 0 && (
          <p className="text-xs text-tertiary bg-tertiary-fixed/25 rounded-xl px-3.5 py-2.5 leading-relaxed">
            {lang === 'ar'
              ? 'أضف ملف حيوان أليف أولاً لتتمكن من إنشاء تذكيرات وسجلات صحية.'
              : 'Add a pet profile first before creating reminders or health records.'}
          </p>
        )}

        <form
          onSubmit={handleAddReminder}
          className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3"
        >
          <input
            required
            value={remTitle}
            onChange={(e) => setRemTitle(e.target.value)}
            placeholder={lang === 'ar' ? 'عنوان التذكير (مثال: تغيير 25% من ماء الحوض)' : 'Reminder title (e.g. 25% water change)'}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
          />
          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={remType}
              onChange={(e) => setRemType(e.target.value as ReminderType)}
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-semibold"
            >
              {REMINDER_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {lang === 'ar' ? t.ar : t.id}
                </option>
              ))}
            </select>
            <select
              value={remPetId}
              onChange={(e) => setRemPetId(e.target.value)}
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-semibold"
            >
              {pets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={remDate}
              onChange={(e) => setRemDate(e.target.value)}
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs tabular-nums"
            />
            <div className="flex gap-2">
              <input
                type="time"
                value={remTime}
                onChange={(e) => setRemTime(e.target.value)}
                className="flex-1 px-2.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs tabular-nums"
              />
              <select
                value={remRepeat}
                onChange={(e) => setRemRepeat(e.target.value as RepeatFrequency)}
                className="px-2.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-semibold"
              >
                {REPEAT_OPTIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {lang === 'ar' ? r.ar : r.id}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={pets.length === 0}
            className="w-full min-h-[42px] bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-full inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'ar' ? 'إضافة التذكير' : 'Add Care Reminder'}</span>
          </button>
        </form>

        <div className="space-y-3">
          {reminders.length === 0 && (
            <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25">
              <p className="font-serif-display text-lg font-bold text-primary">
                {lang === 'ar' ? 'لا توجد تذكيرات بعد' : 'No care reminders yet'}
              </p>
            </div>
          )}
          {reminders.map((rem) => {
            const typeLabel = REMINDER_TYPES.find((t) => t.id === rem.type)?.[lang === 'ar' ? 'ar' : 'id'] ?? rem.type;
            const repeatLabel = REPEAT_OPTIONS.find((r) => r.id === rem.repeat)?.[lang === 'ar' ? 'ar' : 'id'] ?? rem.repeat;
            return (
              <div
                key={rem.id}
                className={`rounded-2xl p-4 border flex items-start justify-between gap-3 transition-colors ${
                  rem.completed
                    ? 'bg-surface-container-low border-outline-variant/20 opacity-75'
                    : 'bg-surface-container-lowest border-outline-variant/30 shadow-xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleReminderCompleted(rem.id)}
                  className="mt-0.5 text-primary cursor-pointer"
                  aria-label={rem.completed ? 'Mark incomplete' : 'Mark complete'}
                >
                  {rem.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  ) : (
                    <Circle className="w-5 h-5 text-outline" />
                  )}
                </button>
                <div className="flex-1 min-w-0 space-y-1">
                  <p className={`text-sm font-bold text-primary ${rem.completed ? 'line-through' : ''}`}>
                    {rem.title}
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] text-on-surface-variant tabular-nums">
                    <span className="font-semibold text-secondary">{getPetName(rem.petId)}</span>
                    <span>·</span>
                    <span>{typeLabel}</span>
                    <span>·</span>
                    <span>
                      {formatDisplayDate(rem.date, lang)} · {formatClockTime(rem.time, lang)} ({repeatLabel})
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteReminder(rem.id)}
                  aria-label="Delete reminder"
                  className="p-2 text-on-surface-variant hover:text-error cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Right: Health Records */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <HeartPulse className="w-6 h-6 text-secondary" />
          <div>
            <h2 className="font-serif-display text-2xl font-bold text-primary">
              {lang === 'ar' ? 'السجلات الصحية الشخصية' : 'Personal Health Records'}
            </h2>
            <p className="text-xs text-on-surface-variant">
              {lang === 'ar'
                ? 'سجل ملاحظاتك الشخصية للوزن أو زيارات الطبيب البيطري في متصفحك.'
                : 'Keep personal logs for weight checks, medication notes, and vet visit summaries.'}
            </p>
          </div>
        </div>

        <div className="bg-tertiary-fixed/25 border border-tertiary-fixed-dim/50 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs text-on-surface">
          <ShieldAlert className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
          <p>
            {lang === 'ar'
              ? 'تنويه: هذه السجلات لحفظ الملاحظات الشخصية فقط وليست بديلاً عن التشخيص أو السجل الطبي البيطري المعتمد.'
              : 'Disclaimer: Stored locally for personal tracking only — not medical advice or an official clinical record. Always consult an avian/exotic veterinarian for treatment.'}
          </p>
        </div>

        <form
          onSubmit={handleAddHealth}
          className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              value={recPetId}
              onChange={(e) => setRecPetId(e.target.value)}
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-semibold"
            >
              {pets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <select
              value={recType}
              onChange={(e) => setRecType(e.target.value as HealthRecordType)}
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-semibold"
            >
              {HEALTH_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {lang === 'ar' ? t.ar : t.id}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={recDate}
              onChange={(e) => setRecDate(e.target.value)}
              className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs tabular-nums"
            />
          </div>
          <input
            required
            value={recTitle}
            onChange={(e) => setRecTitle(e.target.value)}
            placeholder={lang === 'ar' ? 'عنوان السجل (مثال: وزن الصباح 420 غرام)' : 'Record title (e.g. Morning weight 420g)'}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
          />
          <textarea
            rows={2}
            value={recDetails}
            onChange={(e) => setRecDetails(e.target.value)}
            placeholder={lang === 'ar' ? 'التفاصيل والملاحظات...' : 'Details or veterinary visit summary...'}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>
                {attachmentName
                  ? attachmentName
                  : lang === 'ar'
                  ? 'إرفاق ملف/صورة (تجريبي)'
                  : 'Attach File / Photo (Demo)'}
              </span>
              <input type="file" accept="image/*,.pdf" onChange={handleAttachment} className="sr-only" />
            </label>
            <button
              type="submit"
              disabled={pets.length === 0}
              className="min-h-[40px] px-5 py-2 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold cursor-pointer"
            >
              {lang === 'ar' ? 'حفظ السجل' : 'Save Record'}
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {healthRecords.length === 0 && (
            <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25">
              <p className="font-serif-display text-lg font-bold text-primary">
                {lang === 'ar' ? 'لا توجد سجلات صحية بعد' : 'No personal health records yet'}
              </p>
            </div>
          )}
          {healthRecords.map((rec) => {
            const typeLabel = HEALTH_TYPES.find((t) => t.id === rec.type)?.[lang === 'ar' ? 'ar' : 'id'] ?? rec.type;
            return (
              <div
                key={rec.id}
                className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-on-surface-variant tabular-nums">
                      <span className="font-bold text-secondary">{getPetName(rec.petId)}</span>
                      <span>·</span>
                      <span>{typeLabel}</span>
                      <span>·</span>
                      <span>{formatDisplayDate(rec.date, lang)}</span>
                    </div>
                    <h4 className="font-bold text-sm text-primary">{rec.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteHealthRecord(rec.id)}
                    aria-label="Delete record"
                    className="p-1.5 text-on-surface-variant hover:text-error cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                {rec.details && <p className="text-xs text-on-surface-variant">{rec.details}</p>}
                {rec.attachmentPreview && (
                  <img
                    src={rec.attachmentPreview}
                    alt={rec.attachmentName ?? ''}
                    className="w-20 h-20 rounded-xl object-cover border border-outline-variant/25"
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
