import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Camera,
  CheckCircle2,
  MessageSquare,
  Send,
  Star,
  Upload,
} from 'lucide-react';
import { AnimalKind, CareGuideCategory } from '../../types';
import { ASSETS } from '../../data/catalog';
import { formatDisplayDate } from '../../utils/datetime';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';

const MAX_PHOTO_BYTES = 1_500_000;

const GUIDE_CATEGORIES: { id: CareGuideCategory | 'All'; ar: string }[] = [
  { id: 'All', ar: 'الكل' },
  { id: 'Bird Care', ar: 'رعاية الطيور' },
  { id: 'Aquarium Fish Care', ar: 'رعاية أسماك الزينة' },
  { id: 'Tortoise Care', ar: 'رعاية السلاحف البرية' },
  { id: 'Nutrition', ar: 'التغذية المتوازنة' },
  { id: 'Habitat & Accessories', ar: 'الموائل والمستلزمات' },
];

export const SavedCareGuidesSection: React.FC = () => {
  const { lang, navigate } = useStore();
  const { careGuides, savedGuideIds, toggleSaveGuide } = useCare();
  const [selectedCategory, setSelectedCategory] = useState<CareGuideCategory | 'All'>('All');
  const [onlySaved, setOnlySaved] = useState(false);

  const visibleGuides = careGuides.filter((g) => {
    if (onlySaved && !savedGuideIds.includes(g.id)) return false;
    if (selectedCategory !== 'All' && g.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'أدلة الرعاية المحفوظة' : 'Saved Care Guides'}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {lang === 'ar'
              ? 'موسوعة كوزي نيست لرعاية الطيور وأسماك الزينة والسلاحف والتغذية والموائل.'
              : 'Bookmark official CozyNest guides for Bird Care, Aquarium Fish, Tortoises, Nutrition & Habitats.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOnlySaved((p) => !p)}
          className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-bold border inline-flex items-center gap-2 cursor-pointer ${
            onlySaved
              ? 'bg-primary text-on-primary border-primary'
              : 'bg-surface-container-lowest text-primary border-outline-variant/40'
          }`}
        >
          <BookmarkCheck className="w-4 h-4" />
          <span>
            {lang === 'ar' ? `المحفوظات فقط (${savedGuideIds.length})` : `Saved Only (${savedGuideIds.length})`}
          </span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {GUIDE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-secondary text-on-secondary border-secondary'
                : 'bg-surface-container-lowest text-primary border-outline-variant/30 hover:border-primary'
            }`}
          >
            {lang === 'ar' ? cat.ar : cat.id === 'All' ? 'All Categories' : cat.id}
          </button>
        ))}
      </div>

      {visibleGuides.length === 0 && (
        <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25">
          <p className="font-serif-display text-lg font-bold text-primary">
            {lang === 'ar' ? 'لا توجد أدلة مطابقة لهذا التصنيف' : 'No care guides match this filter'}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleGuides.map((guide) => {
          const isSaved = savedGuideIds.includes(guide.id);
          return (
            <article
              key={guide.id}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-xs flex flex-col"
            >
              <div className="h-44 overflow-hidden relative bg-surface-container">
                <img src={guide.image} alt={guide.title[lang]} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => toggleSaveGuide(guide.id)}
                  className={`absolute top-3 end-3 min-h-[38px] px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer ${
                    isSaved
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest/95 text-primary hover:bg-surface-container-lowest'
                  }`}
                >
                  {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  <span>{isSaved ? (lang === 'ar' ? 'محفوظ' : 'Saved') : lang === 'ar' ? 'حفظ' : 'Save'}</span>
                </button>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    {lang === 'ar' ? guide.categoryAr : guide.category}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-primary">
                    {guide.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {guide.summary[lang]}
                  </p>
                  <ul className="space-y-1 pt-1 text-xs text-primary">
                    {guide.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                        <span>{pt[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(guide.targetRoute)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center justify-between cursor-pointer"
                >
                  <span>{guide.cta[lang]}</span>
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const CommunityInteractionSection: React.FC = () => {
  const { lang, showToast } = useStore();
  const {
    customerProfile,
    questions,
    submitQuestion,
    deleteQuestion,
    reviews,
    submitReview,
    deleteReview,
    photoShares,
    submitPhotoShare,
    deletePhotoShare,
    adminProducts,
  } = useCare();

  const [qCategory, setQCategory] = useState<'bird' | 'fish' | 'tortoise' | 'general'>('bird');
  const [qText, setQText] = useState('');

  const [revProductId, setRevProductId] = useState(adminProducts[0]?.id ?? 'brass-dome-aviary-cage');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revBody, setRevBody] = useState('');

  const [phoAnimal, setPhoAnimal] = useState<AnimalKind>('bird');
  const [phoCaption, setPhoCaption] = useState('');
  const [phoImg, setPhoImg] = useState<string>(ASSETS.africanGrey);

  const approvedQuestions = questions.filter((q) => q.status === 'approved');
  const approvedReviews = reviews.filter((r) => r.status === 'approved');
  const approvedPhotos = photoShares.filter((p) => p.status === 'approved');

  // Customers can withdraw their own submissions while they are still pending.
  const myPendingSubmissions = [
    ...questions
      .filter((q) => q.authorName === customerProfile.name && q.status === 'pending')
      .map((q) => ({
        kind: 'question',
        kindLabel: lang === 'ar' ? 'سؤال' : 'Question',
        id: q.id,
        label: q.question,
        remove: () => deleteQuestion(q.id),
      })),
    ...reviews
      .filter((r) => r.authorName === customerProfile.name && r.status === 'pending')
      .map((r) => ({
        kind: 'review',
        kindLabel: lang === 'ar' ? 'تقييم' : 'Review',
        id: r.id,
        label: r.title,
        remove: () => deleteReview(r.id),
      })),
    ...photoShares
      .filter((p) => p.authorName === customerProfile.name && p.status === 'pending')
      .map((p) => ({
        kind: 'photo',
        kindLabel: lang === 'ar' ? 'صورة' : 'Photo',
        id: p.id,
        label: p.caption,
        remove: () => deletePhotoShare(p.id),
      })),
  ];

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim()) return;
    const duplicate = questions.some(
      (q) =>
        q.status !== 'rejected' &&
        q.authorName === customerProfile.name &&
        q.question.trim().toLowerCase() === qText.trim().toLowerCase()
    );
    if (duplicate) {
      showToast(
        lang === 'ar' ? 'لقد أرسلت هذا السؤال بالفعل.' : 'You have already submitted that question.'
      );
      return;
    }
    submitQuestion({
      authorName: customerProfile.name,
      category: qCategory,
      question: qText.trim(),
    });
    setQText('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revTitle.trim() || !revBody.trim()) return;
    const duplicate = reviews.some(
      (r) =>
        r.productId === revProductId &&
        r.authorName === customerProfile.name &&
        r.title.trim().toLowerCase() === revTitle.trim().toLowerCase()
    );
    if (duplicate) {
      showToast(
        lang === 'ar' ? 'لقد أرسلت تقييماً بهذا العنوان بالفعل.' : 'You have already reviewed this product with that headline.'
      );
      return;
    }
    submitReview({
      authorName: customerProfile.name,
      productId: revProductId,
      rating: revRating,
      title: revTitle.trim(),
      body: revBody.trim(),
    });
    setRevTitle('');
    setRevBody('');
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
      if (typeof reader.result === 'string') setPhoImg(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoCaption.trim()) return;
    submitPhotoShare({
      authorName: customerProfile.name,
      animalCategory: phoAnimal,
      caption: phoCaption.trim(),
      imageUrl: phoImg,
    });
    setPhoCaption('');
  };

  return (
    <div className="space-y-10">
      {/* Q&A Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <MessageSquare className="w-5 h-5 text-secondary" />
            <h3 className="font-serif-display text-xl font-bold">
              {lang === 'ar' ? 'اطرح سؤالاً على فريق الرعاية' : 'Ask a Care Question'}
            </h3>
          </div>
          <p className="text-xs text-on-surface-variant">
            {lang === 'ar'
              ? 'جميع الأسئلة والتقييمات والصور تخضع لمراجعة المشرف قبل النشر العام.'
              : 'All customer questions, reviews, and photos enter moderation first before public display.'}
          </p>
          <form onSubmit={handleQuestionSubmit} className="space-y-3">
            <select
              value={qCategory}
              onChange={(e) => setQCategory(e.target.value as 'bird' | 'fish' | 'tortoise' | 'general')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
            >
              <option value="bird">{lang === 'ar' ? 'الطيور' : 'Birds'}</option>
              <option value="fish">{lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Aquarium Fish'}</option>
              <option value="tortoise">{lang === 'ar' ? 'السلاحف البرية' : 'Tortoises'}</option>
              <option value="general">{lang === 'ar' ? 'استفسار عام' : 'General Store Care'}</option>
            </select>
            <textarea
              required
              rows={3}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب سؤالك حول التغذية أو التجهيز...' : 'Ask about cages, tankmates, UVB lighting, or pellets...'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-full inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'إرسال للمراجعة' : 'Submit Question'}</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-serif-display text-xl font-bold text-primary">
            {lang === 'ar' ? 'الأسئلة والأجوبة المعتمدة (عرض تجريبي)' : 'Approved Community Q&A (Demo Entries)'}
          </h3>
          {approvedQuestions.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              {lang === 'ar' ? 'لا توجد أسئلة معتمدة للنشر بعد.' : 'No approved questions to show yet.'}
            </p>
          )}
          {approvedQuestions.map((q) => (
            <div
              key={q.id}
              className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-on-surface-variant">
                <span className="font-bold text-secondary">{q.authorName}</span>
                <span className="tabular-nums">{formatDisplayDate(q.date, lang)}</span>
              </div>
              <p className="font-bold text-sm text-primary">{q.question}</p>
              {q.answer && (
                <p className="text-xs sm:text-sm text-on-surface-variant bg-surface-container-low p-3 rounded-xl">
                  <strong className="text-primary">{lang === 'ar' ? 'إجابة المتجر: ' : 'Store Reply: '}</strong>
                  {q.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Product Reviews */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Star className="w-5 h-5 text-secondary" />
            <h3 className="font-serif-display text-xl font-bold">
              {lang === 'ar' ? 'إضافة تقييم منتج' : 'Write a Product Review'}
            </h3>
          </div>
          <form onSubmit={handleReviewSubmit} className="space-y-3">
            <select
              value={revProductId}
              onChange={(e) => setRevProductId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
            >
              {adminProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name[lang]}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRevRating(star)}
                  className="p-1.5 cursor-pointer"
                  aria-pressed={star === revRating}
                  aria-label={`${star} stars`}
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= revRating ? 'fill-tertiary-fixed-dim text-tertiary-fixed-dim' : 'text-outline'
                    }`}
                  />
                </button>
              ))}
            </div>
            <input
              required
              value={revTitle}
              onChange={(e) => setRevTitle(e.target.value)}
              placeholder={lang === 'ar' ? 'عنوان التقييم' : 'Review headline'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
            />
            <textarea
              required
              rows={3}
              value={revBody}
              onChange={(e) => setRevBody(e.target.value)}
              placeholder={lang === 'ar' ? 'شارك تجربتك بصدق...' : 'Share your honest experience...'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold rounded-full cursor-pointer"
            >
              {lang === 'ar' ? 'إرسال التقييم للمراجعة' : 'Submit Review for Approval'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-serif-display text-xl font-bold text-primary">
            {lang === 'ar' ? 'تقييمات العملاء المعتمدة (تجريبية)' : 'Approved Customer Reviews (Demo)'}
          </h3>
          {approvedReviews.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              {lang === 'ar' ? 'لا توجد تقييمات معتمدة بعد.' : 'No approved reviews to show yet.'}
            </p>
          )}
          {approvedReviews.map((r) => {
            const product = adminProducts.find((p) => p.id === r.productId);
            return (
              <div
                key={r.id}
                className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-primary">{r.authorName}</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-tertiary-fixed-dim text-tertiary-fixed-dim" />
                    ))}
                  </div>
                </div>
                {product && <p className="text-[11px] font-bold text-secondary">{product.name[lang]}</p>}
                <h4 className="font-bold text-sm text-primary">{r.title}</h4>
                <p className="text-xs text-on-surface-variant">{r.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pet Photo Sharing */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Camera className="w-5 h-5 text-secondary" />
            <h3 className="font-serif-display text-xl font-bold">
              {lang === 'ar' ? 'شارك صورة أليفك' : 'Share Your Pet Photo'}
            </h3>
          </div>
          <form onSubmit={handlePhotoSubmit} className="space-y-3">
            <select
              value={phoAnimal}
              onChange={(e) => setPhoAnimal(e.target.value as AnimalKind)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
            >
              <option value="bird">{lang === 'ar' ? 'طائر' : 'Bird'}</option>
              <option value="fish">{lang === 'ar' ? 'سمك زينة صغير' : 'Small Aquarium Fish'}</option>
              <option value="tortoise">{lang === 'ar' ? 'سلحفاة برية' : 'Tortoise'}</option>
            </select>
            <div className="flex items-center gap-3">
              <img src={phoImg} alt="" className="w-16 h-16 rounded-2xl object-cover border border-outline-variant/25" />
              <label className="min-h-[40px] px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'اختر صورة (معاينة محلية)' : 'Choose Photo (Local Preview)'}</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
              </label>
            </div>
            <input
              required
              value={phoCaption}
              onChange={(e) => setPhoCaption(e.target.value)}
              placeholder={lang === 'ar' ? 'وصف قصير للصورة...' : 'Short photo caption...'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] bg-primary hover:bg-primary-container text-on-primary text-xs font-bold rounded-full cursor-pointer"
            >
              {lang === 'ar' ? 'إرسال للمراجعة' : 'Submit Photo for Moderation'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-serif-display text-xl font-bold text-primary">
            {lang === 'ar' ? 'صور المجتمع المعتمدة (تجريبية)' : 'Approved Community Gallery (Demo)'}
          </h3>
          {approvedPhotos.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              {lang === 'ar' ? 'لا توجد صور معتمدة بعد.' : 'No approved community photos yet.'}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {approvedPhotos.map((p) => (
              <div
                key={p.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/25"
              >
                <img src={p.imageUrl} alt={p.caption} className="w-full h-40 object-cover" />
                <div className="p-3.5 space-y-1">
                  <p className="text-xs font-bold text-secondary">{p.authorName}</p>
                  <p className="text-xs text-primary">{p.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {myPendingSubmissions.length > 0 && (
        <section className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3">
          <h3 className="font-serif-display text-xl font-bold text-primary">
            {lang === 'ar' ? 'مشاركاتك قيد المراجعة' : 'Your Pending Submissions'}
          </h3>
          <p className="text-xs text-on-surface-variant">
            {lang === 'ar'
              ? 'يمكنك سحب أي مشاركة قبل اعتمادها من المشرف.'
              : 'You can withdraw any submission before a moderator reviews it.'}
          </p>
          <ul className="space-y-2">
            {myPendingSubmissions.map((item) => (
              <li
                key={`${item.kind}-${item.id}`}
                className="flex flex-wrap items-center justify-between gap-2 bg-surface-container-low rounded-xl p-3"
              >
                <span className="text-xs text-primary min-w-0">
                  <strong className="text-secondary">{item.kindLabel}</strong> · {item.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        lang === 'ar'
                          ? 'سحب هذه المشاركة من المراجعة؟'
                          : 'Withdraw this submission from moderation?'
                      )
                    )
                      item.remove();
                  }}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-error-container/40 text-error text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'سحب' : 'Withdraw'}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
