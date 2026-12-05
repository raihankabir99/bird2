import React, { useMemo, useState } from 'react';
import { BookOpen, Edit3, Plus, Trash2, Upload, X } from 'lucide-react';
import { CareJournalEntry, JournalCategory } from '../../types';
import { TODAY_ISO } from '../../data/careDemoData';
import { formatDisplayDate } from '../../utils/datetime';
import { useEscapeKey } from '../../utils/useEscapeKey';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';

const MAX_PHOTO_BYTES = 1_500_000;

const JOURNAL_CATEGORIES: { id: JournalCategory; ar: string }[] = [
  { id: 'Daily Care', ar: 'رعاية يومية' },
  { id: 'Feeding', ar: 'التغذية' },
  { id: 'Health Observation', ar: 'ملاحظة صحية' },
  { id: 'Behaviour', ar: 'السلوك والنشاط' },
  { id: 'Cleaning & Maintenance', ar: 'التنظيف والصيانة' },
  { id: 'Weight Update', ar: 'تحديث الوزن' },
  { id: 'General Notes', ar: 'ملاحظات عامة' },
];

export const CareJournalSection: React.FC = () => {
  const { lang, showToast } = useStore();
  const { pets, journalEntries, addJournalEntry, updateJournalEntry, deleteJournalEntry } = useCare();
  const [filterPetId, setFilterPetId] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<JournalCategory | 'all'>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<CareJournalEntry | null>(null);
  const [petId, setPetId] = useState<string>(pets[0]?.id ?? '');
  const [date, setDate] = useState<string>(TODAY_ISO);
  const [category, setCategory] = useState<JournalCategory>('Daily Care');
  const [notes, setNotes] = useState<string>('');
  const [photo, setPhoto] = useState<string>('');

  useEscapeKey(modalOpen, () => setModalOpen(false));

  const petMap = useMemo(() => {
    const map = new Map<string, { name: string; species: string; category: string }>();
    pets.forEach((p) => map.set(p.id, p));
    return map;
  }, [pets]);

  const filtered = useMemo(() => {
    return journalEntries.filter((entry) => {
      if (filterPetId !== 'all' && entry.petId !== filterPetId) return false;
      if (filterCategory !== 'all' && entry.category !== filterCategory) return false;
      return true;
    });
  }, [journalEntries, filterPetId, filterCategory]);

  const selectedPet = pets.find((p) => p.id === petId);
  const promptExamples =
    selectedPet?.category === 'fish'
      ? lang === 'ar'
        ? 'أمثلة للأسماك: نسبة تغيير الماء (25%)، حرارة الحوض، استجابة الأسماك للرقائق، نظافة الفلتر.'
        : 'Fish log ideas: 25% water change, temp stability, flake appetite, filter sponge rinse.'
      : selectedPet?.category === 'tortoise'
      ? lang === 'ar'
        ? 'أمثلة للسلاحف: فحص مصباح UVB، حرارة منطقة التشمس، نقع الماء الدافئ، الأعشاب الغنية بالألياف.'
        : 'Tortoise log ideas: basking temp check, UVB lamp height, warm shallow soak, fibrous leafy greens.'
      : lang === 'ar'
      ? 'أمثلة للطيور: كمية الحبيبات العضوية، تحديث الوزن صباحاً، رذاذ الماء الدافئ، ألعاب الاستكشاف.'
      : 'Bird log ideas: organic pellet intake, morning weight check, warm misting, foraging toy rotation.';

  const openAdd = () => {
    setEditingEntry(null);
    setPetId(pets[0]?.id ?? '');
    setDate(TODAY_ISO);
    setCategory('Daily Care');
    setNotes('');
    setPhoto('');
    setModalOpen(true);
  };

  const openEdit = (entry: CareJournalEntry) => {
    setEditingEntry(entry);
    setPetId(entry.petId);
    setDate(entry.date);
    setCategory(entry.category);
    setNotes(entry.notes);
    setPhoto(entry.photo ?? '');
    setModalOpen(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > MAX_PHOTO_BYTES) {
      showToast(
        lang === 'ar'
          ? 'حجم الصورة كبير جداً للعرض التجريبي (الحد ١.٥ ميجابايت).'
          : 'That photo is too large for the local demo (1.5 MB limit).'
      );
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petId || !date || !notes.trim()) {
      showToast(
        lang === 'ar' ? 'يرجى اختيار التاريخ والحيوان وكتابة الملاحظات.' : 'Please choose a date, pet, and care notes.'
      );
      return;
    }
    if (editingEntry) {
      updateJournalEntry(editingEntry.id, {
        petId,
        date,
        category,
        notes: notes.trim(),
        photo: photo || undefined,
      });
    } else {
      addJournalEntry({
        petId,
        date,
        category,
        notes: notes.trim(),
        photo: photo || undefined,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'سجل الرعاية اليومية' : 'My Care Journal'}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {lang === 'ar'
              ? 'دوّن التغذية، تغييرات مياه الحوض، الوزن، وملاحظات السلوك لكل حيوان أليف.'
              : 'Track feeding notes, tank maintenance, basking logs, weight updates, and daily behavior.'}
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          disabled={pets.length === 0}
          className="min-h-[44px] px-5 py-2.5 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary text-sm font-bold inline-flex items-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'ar' ? 'تدوينة رعاية جديدة' : 'New Journal Entry'}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/25">
        <select
          aria-label={lang === 'ar' ? 'تصفية حسب الحيوان' : 'Filter by pet'}
          value={filterPetId}
          onChange={(e) => setFilterPetId(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/35 text-xs sm:text-sm font-semibold text-primary"
        >
          <option value="all">{lang === 'ar' ? 'جميع الحيوانات' : 'All My Pets'}</option>
          {pets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.species})
            </option>
          ))}
        </select>

        <select
          aria-label={lang === 'ar' ? 'تصفية حسب التصنيف' : 'Filter by category'}
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as JournalCategory | 'all')}
          className="px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/35 text-xs sm:text-sm font-semibold text-primary"
        >
          <option value="all">{lang === 'ar' ? 'كل التصنيفات' : 'All Categories'}</option>
          {JOURNAL_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {lang === 'ar' ? c.ar : c.id}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25 space-y-2">
          <BookOpen className="w-8 h-8 text-primary/40 mx-auto" />
          <p className="font-serif-display text-lg font-bold text-primary">
            {lang === 'ar' ? 'لا توجد تدوينات مطابقة للبحث' : 'No journal entries match this filter'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((entry) => {
            const pet = petMap.get(entry.petId);
            const catAr = JOURNAL_CATEGORIES.find((c) => c.id === entry.category)?.ar ?? entry.category;
            return (
              <article
                key={entry.id}
                className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-xs flex flex-col sm:flex-row gap-4 justify-between"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-3 py-1 rounded-full bg-primary-fixed/60 text-primary font-bold">
                      {pet ? `${pet.name} · ${pet.species}` : lang === 'ar' ? 'ملف محذوف' : 'Removed Pet'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-secondary-fixed/50 text-secondary font-bold">
                      {lang === 'ar' ? catAr : entry.category}
                    </span>
                    <span className="text-on-surface-variant tabular-nums">
                      {formatDisplayDate(entry.date, lang)}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed">{entry.notes}</p>
                </div>

                {entry.photo && (
                  <img
                    src={entry.photo}
                    alt=""
                    className="w-full sm:w-28 h-28 rounded-2xl object-cover border border-outline-variant/25 shrink-0"
                  />
                )}

                <div className="flex sm:flex-col items-center justify-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(entry)}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'تعديل' : 'Edit'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const confirmed = window.confirm(
                        lang === 'ar'
                          ? 'هل ترغب في حذف تدوينة الرعاية هذه؟'
                          : 'Delete this care journal entry?'
                      );
                      if (confirmed) deleteJournalEntry(entry.id);
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-error-container/40 hover:bg-error-container/70 text-error text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    aria-label={lang === 'ar' ? 'حذف التدوينة' : 'Delete entry'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest rounded-[28px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 border border-outline-variant/30 shadow-xl relative"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close"
              className="absolute top-4 end-4 w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-serif-display text-2xl font-bold text-primary">
              {editingEntry
                ? lang === 'ar'
                  ? 'تعديل تدوينة الرعاية'
                  : 'Edit Care Journal Entry'
                : lang === 'ar'
                ? 'تدوينة رعاية جديدة'
                : 'New Care Journal Entry'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="jrn-pet" className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'الحيوان الأليف' : 'Pet Profile'}
                </label>
                <select
                  id="jrn-pet"
                  value={petId}
                  onChange={(e) => setPetId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                >
                  {pets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.species})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="jrn-date" className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'التاريخ' : 'Date'}
                </label>
                <input
                  id="jrn-date"
                  type="date"
                  max={TODAY_ISO}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="jrn-cat" className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'التصنيف' : 'Category'}
              </label>
              <select
                id="jrn-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as JournalCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
              >
                {JOURNAL_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === 'ar' ? c.ar : c.id}
                  </option>
                ))}
              </select>
            </div>

            <p className="text-xs text-primary bg-primary-fixed/30 rounded-xl p-3">{promptExamples}</p>

            <div className="space-y-1">
              <label htmlFor="jrn-notes" className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'الملاحظات *' : 'Care Notes *'}
              </label>
              <textarea
                id="jrn-notes"
                required
                rows={4}
                maxLength={1000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="min-h-[40px] px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إرفاق صورة (معاينة محلية)' : 'Attach Photo (Local Preview)'}</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
              </label>
              {photo && (
                <div className="flex items-center gap-3">
                  <img src={photo} alt="" className="w-16 h-16 rounded-xl object-cover" />
                  <button
                    type="button"
                    onClick={() => setPhoto('')}
                    className="text-xs font-bold text-error cursor-pointer"
                  >
                    {lang === 'ar' ? 'إزالة الصورة' : 'Remove photo'}
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] bg-secondary hover:bg-secondary-container text-on-secondary font-bold py-3 rounded-full text-sm cursor-pointer"
            >
              {editingEntry
                ? lang === 'ar'
                  ? 'حفظ التعديلات'
                  : 'Update Entry'
                : lang === 'ar'
                ? 'حفظ التدوينة'
                : 'Save Journal Entry'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
