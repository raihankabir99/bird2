import React, { useState } from 'react';
import { Edit3, Plus, Trash2, Upload, X } from 'lucide-react';
import { AnimalKind, PetGender, PetProfile } from '../../types';
import { ASSETS } from '../../data/catalog';
import { useEscapeKey } from '../../utils/useEscapeKey';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';

const MAX_PHOTO_BYTES = 1_500_000;

const SAMPLE_PHOTOS: Record<AnimalKind, { label: string; url: string }[]> = {
  bird: [
    { label: 'African Grey', url: ASSETS.africanGrey },
    { label: 'Scarlet Macaw', url: ASSETS.scarletMacaw },
    { label: 'Sun Conure', url: ASSETS.sunConure },
  ],
  fish: [
    { label: 'Neon Tetra', url: ASSETS.fishNeonTetra },
    { label: 'Fancy Guppy', url: ASSETS.fishFancyGuppy },
    { label: 'Crown Betta', url: ASSETS.fishCrownBetta },
  ],
  tortoise: [
    { label: "Hermann's Tortoise", url: ASSETS.tortoiseHermanns },
    { label: 'Sulcata Tortoise', url: ASSETS.tortoiseSulcata },
  ],
};

const ANIMAL_LABELS: Record<AnimalKind, { en: string; ar: string }> = {
  bird: { en: 'Bird', ar: 'طائر' },
  fish: { en: 'Small Aquarium Fish', ar: 'سمك زينة صغير' },
  tortoise: { en: 'Tortoise', ar: 'سلحفاة برية' },
};

export const PetProfilesSection: React.FC = () => {
  const { lang, showToast } = useStore();
  const { pets, addPet, updatePet, deletePet } = useCare();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<AnimalKind>('bird');
  const [species, setSpecies] = useState('');
  const [breedOrType, setBreedOrType] = useState('');
  const [ageOrDob, setAgeOrDob] = useState('');
  const [gender, setGender] = useState<PetGender>('unknown');
  const [photo, setPhoto] = useState<string>(ASSETS.africanGrey);
  const [careNotes, setCareNotes] = useState('');

  useEscapeKey(modalOpen, () => setModalOpen(false));

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setCategory('bird');
    setSpecies('');
    setBreedOrType('');
    setAgeOrDob('');
    setGender('unknown');
    setPhoto(ASSETS.africanGrey);
    setCareNotes('');
    setModalOpen(true);
  };

  const openEdit = (pet: PetProfile) => {
    setEditingId(pet.id);
    setName(pet.name);
    setCategory(pet.category);
    setSpecies(pet.species);
    setBreedOrType(pet.breedOrType);
    setAgeOrDob(pet.ageOrDob);
    setGender(pet.gender ?? 'unknown');
    setPhoto(pet.photo);
    setCareNotes(pet.careNotes);
    setModalOpen(true);
  };

  const handleCategoryChange = (nextCat: AnimalKind) => {
    setCategory(nextCat);
    const defaultImg = SAMPLE_PHOTOS[nextCat][0].url;
    setPhoto(defaultImg);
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
    if (!name.trim() || !species.trim()) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال اسم الحيوان ونوعه.'
          : 'Please enter the pet name and species.'
      );
      return;
    }
    const payload = {
      name: name.trim(),
      category,
      species: species.trim(),
      breedOrType: breedOrType.trim() || species.trim(),
      ageOrDob: ageOrDob.trim() || (lang === 'ar' ? 'غير محدد' : 'Not specified'),
      gender,
      photo: photo || SAMPLE_PHOTOS[category][0].url,
      careNotes: careNotes.trim(),
    };
    if (editingId) {
      updatePet(editingId, payload);
    } else {
      addPet(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'ملفات حيواناتي الأليفة' : 'My Pet Profiles'}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {lang === 'ar'
              ? 'مخصص للطيور وأسماك الزينة الصغيرة والسلاحف البرية فقط.'
              : 'Dedicated profiles for Birds, Small Aquarium Fish, and Tortoises only.'}
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="min-h-[44px] px-5 py-2.5 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary text-sm font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إضافة ملف جديد' : 'Add Pet Profile'}</span>
        </button>
      </div>

      {pets.length === 0 ? (
        <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25 space-y-3">
          <p className="font-serif-display text-lg font-bold text-primary">
            {lang === 'ar' ? 'لا توجد ملفات حيوانات أليفة بعد' : 'No pet profiles yet'}
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="min-h-[40px] px-5 py-2 rounded-full bg-primary text-on-primary text-xs font-bold cursor-pointer"
          >
            {lang === 'ar' ? 'إضافة أول طائر أو سمكة أو سلحفاة' : 'Add Your First Bird, Fish or Tortoise'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pets.map((pet) => (
            <article
              key={pet.id}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-xs flex flex-col"
            >
              <div className="aspect-[16/10] bg-surface-container overflow-hidden relative">
                <img
                  src={pet.photo}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = SAMPLE_PHOTOS[pet.category][0].url;
                  }}
                />
                <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-surface-container-lowest/95 text-primary text-[11px] font-bold border border-outline-variant/25">
                  {ANIMAL_LABELS[pet.category][lang]}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif-display text-xl font-bold text-primary">
                        {pet.name}
                      </h3>
                      <p className="text-xs font-semibold text-secondary">{pet.species}</p>
                    </div>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-medium">
                      {pet.ageOrDob}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant">{pet.breedOrType}</p>
                  {pet.careNotes && (
                    <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-xl p-3 leading-relaxed">
                      {pet.careNotes}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20 gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(pet)}
                    className="min-h-[40px] flex-1 px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'تعديل' : 'Edit'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const confirmed = window.confirm(
                        lang === 'ar'
                          ? `حذف ملف ${pet.name} وسجلات الرعاية والتذكيرات المرتبطة به؟`
                          : `Delete ${pet.name}'s profile along with its care journal, reminders and health records?`
                      );
                      if (confirmed) deletePet(pet.id);
                    }}
                    className="min-h-[40px] px-3 py-2 rounded-xl bg-error-container/40 hover:bg-error-container/70 text-error text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    aria-label={lang === 'ar' ? `حذف ${pet.name}` : `Delete ${pet.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
              {editingId
                ? lang === 'ar'
                  ? 'تعديل ملف الحيوان الأليف'
                  : 'Edit Pet Profile'
                : lang === 'ar'
                ? 'إضافة حيوان أليف جديد'
                : 'Add Pet Profile'}
            </h3>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'الفئة (الطيور، الأسماك، السلاحف فقط)' : 'Category (Allowed Store Species Only)'}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['bird', 'fish', 'tortoise'] as AnimalKind[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => handleCategoryChange(kind)}
                    className={`min-h-[42px] px-2 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      category === kind
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-primary border-outline-variant/40'
                    }`}
                  >
                    {ANIMAL_LABELS[kind][lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="pet-name" className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'الاسم *' : 'Pet Name *'}
                </label>
                <input
                  id="pet-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: كوكو' : 'e.g. Koko'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="pet-species" className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'النوع *' : 'Species *'}
                </label>
                <input
                  id="pet-species"
                  required
                  value={species}
                  onChange={(e) => setSpecies(e.target.value)}
                  placeholder={
                    category === 'bird'
                      ? 'Congo African Grey'
                      : category === 'fish'
                      ? 'Neon Tetra'
                      : "Hermann's Tortoise"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="pet-breed" className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'الفصيلة أو حجم الحوض/الموئل' : 'Breed / Tank or Enclosure Type'}
                </label>
                <input
                  id="pet-breed"
                  value={breedOrType}
                  onChange={(e) => setBreedOrType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="pet-age" className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'العمر أو تاريخ الميلاد' : 'Age or Date of Birth'}
                </label>
                <input
                  id="pet-age"
                  value={ageOrDob}
                  onChange={(e) => setAgeOrDob(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: 6 أشهر' : 'e.g. 6 Months'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="pet-gender" className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'الجنس (اختياري)' : 'Gender (Optional)'}
              </label>
              <select
                id="pet-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as PetGender)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
              >
                <option value="unknown">{lang === 'ar' ? 'غير محدد' : 'Unknown / N/A'}</option>
                <option value="male">{lang === 'ar' ? 'ذكر' : 'Male'}</option>
                <option value="female">{lang === 'ar' ? 'أنثى' : 'Female'}</option>
              </select>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'صورة الحيوان (اختر أو ارفع للمعاينة المحلية)' : 'Pet Photo (Preset or Local Device Preview)'}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {SAMPLE_PHOTOS[category].map((item) => (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => setPhoto(item.url)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                      photo === item.url
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-primary border-outline-variant/30'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <label className="min-h-[38px] px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'رفع صورة' : 'Upload Photo'}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
                </label>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="pet-notes" className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'ملاحظات الرعاية والتغذية' : 'Care & Habitat Notes'}
              </label>
              <textarea
                id="pet-notes"
                rows={3}
                maxLength={500}
                value={careNotes}
                onChange={(e) => setCareNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] bg-secondary hover:bg-secondary-container text-on-secondary font-bold py-3 rounded-full text-sm cursor-pointer"
            >
              {editingId
                ? lang === 'ar'
                  ? 'حفظ التعديلات'
                  : 'Save Changes'
                : lang === 'ar'
                ? 'إضافة الملف'
                : 'Save Pet Profile'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
