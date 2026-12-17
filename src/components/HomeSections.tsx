import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  BRAND_INFO,
  CATALOG_PRODUCTS,
  DIAMOND_SHAPES,
  EDITORIAL_IMAGES,
  JOURNAL_ARTICLES,
  RING_SETTINGS,
  SHOP_CATEGORIES,
  TRANSLATIONS,
} from '../data/catalog';
import {
  DiamondOrigin,
  FilterState,
  JournalArticle,
  LanguageCode,
  Product,
} from '../types/jewellery';
import {
  DiamondShapeLineIcon,
  ResilientImage,
  ResilientVideo,
  RingSettingLineIcon,
} from './JewelleryVisuals';
import { ProductCard } from './ProductCard';

interface HomeSectionsProps {
  language: LanguageCode;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickView: (product: Product) => void;
  onOpenCollection: (partial: Partial<FilterState>, title?: string, description?: string) => void;
  onOpenArticle: (article: JournalArticle) => void;
}

const WhatsAppBrandGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2zm5.82 14.22c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z"
      fill="currentColor"
    />
  </svg>
);

const OriginToggle: React.FC<{
  value: DiamondOrigin;
  onChange: (val: DiamondOrigin) => void;
  language: LanguageCode;
}> = ({ value, onChange, language }) => {
  const t = TRANSLATIONS[language];
  return (
    <div
      role="group"
      aria-label="Select diamond origin"
      className="inline-flex items-center p-1 md:p-1.5 rounded-full bg-[#EAE2D6] border border-[#2C221E]/15 shadow-xs"
    >
      {(['Natural', 'Lab Grown'] as DiamondOrigin[]).map((origin) => {
        const active = value === origin;
        return (
          <button
            key={origin}
            type="button"
            onClick={() => onChange(origin)}
            aria-pressed={active}
            className={`px-4 py-2 md:px-6 md:py-2.5 rounded-full text-[11px] md:text-[13px] font-medium md:font-semibold uppercase tracking-[0.08em] md:tracking-[0.1em] transition-[transform,background-color,color] duration-200 cursor-pointer whitespace-nowrap ${
              active
                ? 'bg-[#2C221E] text-[#F8F5EF] shadow-sm'
                : 'bg-transparent text-[#2C221E] hover:text-[#382B25] hover:bg-[#F8F5EF]/60'
            }`}
          >
            {origin === 'Natural' ? t.natural : t.labGrown}
          </button>
        );
      })}
    </div>
  );
};

export const HomeSections: React.FC<HomeSectionsProps> = ({
  language,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onOpenCollection,
  onOpenArticle,
}) => {
  const t = TRANSLATIONS[language];

  // Independent toggles for Sections 05, 06, 07
  const [styleOrigin, setStyleOrigin] = useState<DiamondOrigin>('Natural');
  const [categoryOrigin, setCategoryOrigin] = useState<DiamondOrigin>('Natural');
  const [shapeOrigin, setShapeOrigin] = useState<DiamondOrigin>('Natural');

  // Tap/selection feedback for Section 05, 06, 07 cards
  const [activeSettingId, setActiveSettingId] = useState<string | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeShapeId, setActiveShapeId] = useState<string | null>(null);

  // Section 13 Bespoke Form toggle & state
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const enquiryFormRef = useRef<HTMLDivElement | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    jewelleryType: 'Engagement Ring',
    contactMethod: 'WhatsApp',
    budgetRange: '',
    projectDetails: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleToggleEnquiryForm = () => {
    setShowEnquiryForm((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          enquiryFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      return next;
    });
  };

  const readyToShipProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.readyToShip).slice(0, 6),
    []
  );

  const showcaseProducts = useMemo(() => {
    const showcaseIds = ['side-2', 'tri-1', 'uh-1', 'tem-1', 'gem-1', 'gem-4'];
    return showcaseIds
      .map((id) => CATALOG_PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, []);

  const groupStats = useMemo(() => {
    const totals = new Map<string, number>();
    const byOrigin = new Map<string, number>();
    for (const p of CATALOG_PRODUCTS) {
      if (!p.collectionGroup) continue;
      totals.set(p.collectionGroup, (totals.get(p.collectionGroup) || 0) + 1);
      const originKey = `${p.collectionGroup}::${p.origin}`;
      byOrigin.set(originKey, (byOrigin.get(originKey) || 0) + 1);
    }
    return { totals, byOrigin };
  }, []);

  const getGroupCount = (groupKey: string) => groupStats.totals.get(groupKey) || 0;

  const getGroupOriginCount = (groupKey: string, origin: DiamondOrigin) =>
    groupStats.byOrigin.get(`${groupKey}::${origin}`) || 0;

  const handleBespokeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formState.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!formState.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formState.phone.trim()) {
      errors.phone = 'Please enter your phone or WhatsApp number.';
    }
    if (!formState.projectDetails.trim()) {
      errors.projectDetails = 'Please briefly describe your bespoke piece.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setFormSubmitted(true);
    }
  };

  return (
    <main>
      {/* SECTION 03 — HERO SECTION (Desktop: shorter horizontal video on top, copy below; Mobile: unchanged) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 md:py-10">
        <div className="grid grid-cols-1 gap-6 md:gap-7 items-start">
          {/* Video: 16:10 on Mobile, reduced vertical height on Desktop Top */}
          <div className="order-1">
            <div className="relative aspect-[16/10] md:aspect-auto md:h-[410px] lg:h-[460px] w-full rounded-2xl overflow-hidden bg-[#EAE2D6]">
              <ResilientVideo
                src={BRAND_INFO.heroVideoUrl}
                ariaLabel="Fededioro luxury fine jewellery showcase video"
                className="absolute inset-0 w-full h-full object-cover object-center transform-gpu"
              />
            </div>
          </div>

          {/* Copy & CTAs: Below video on both Mobile & Desktop */}
          <div className="order-2 flex flex-col items-start md:max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#382B25]/80">
              {t.hero.eyebrow}
            </span>
            <h1 className="mt-3 font-serif-luxury text-4xl md:text-[40px] lg:text-[42px] font-medium leading-[1.08] text-[#2C221E]">
              {t.hero.headline}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#382B25]/90 max-w-2xl">
              {t.hero.description}
            </p>
            <div className="mt-6 flex flex-col md:flex-row items-start md:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenCollection(
                    {},
                    'Fine Jewellery Collection',
                    'Explore engagement rings, diamond pendants, earrings, and bracelets.'
                  )
                }
                className="btn-luxury btn-luxury-primary"
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenCollection(
                    { availability: 'ReadyToShip' },
                    'Curated Collections',
                    'Explore natural and lab-grown pieces crafted for enduring beauty.'
                  )
                }
                className="btn-luxury btn-luxury-secondary"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — SOCIAL PROOF / TRUST STRIP */}
      <section className="bg-[#EAE2D6]/65 border-y border-[#2C221E]/10 py-4 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
          <div className="flex items-center gap-1.5 text-[#2C221E]">
            <div className="flex items-center gap-0.5 text-[#C6A46A]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-[#C6A46A] text-[#C6A46A]" />
              ))}
            </div>
            <span className="text-xs font-semibold tracking-[0.04em] tabular-nums">
              {BRAND_INFO.rating} ({BRAND_INFO.reviewCount} reviews)
            </span>
          </div>
          <span className="hidden sm:inline text-[#2C221E]/25" aria-hidden="true">|</span>
          <p className="font-serif-luxury text-base sm:text-lg italic text-[#2C221E]">
            {t.trustStrip}
          </p>
        </div>
      </section>

      {/* SECTION 05 — INTERACTIVE ENGAGEMENT RING / STYLE FINDER */}
      <section id="style-finder" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
            Find Your Perfect Engagement Ring
          </h2>
          <div className="mt-5 flex flex-col items-center gap-2.5">
            <OriginToggle value={styleOrigin} onChange={setStyleOrigin} language={language} />
            <p
              key={`origin-note-${styleOrigin}`}
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] md:text-xs font-medium animate-origin-shift transition-colors ${
                styleOrigin === 'Natural'
                  ? 'bg-[#F3EDE2] border-[#C6A46A]/65 text-[#2C221E]'
                  : 'bg-[#2C221E] border-[#2C221E] text-[#F8F5EF]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  styleOrigin === 'Natural' ? 'bg-[#C6A46A]' : 'bg-[#C6A46A]'
                }`}
                aria-hidden="true"
              />
              <span>
                {styleOrigin === 'Natural'
                  ? 'Natural Diamond Settings Selected'
                  : 'Lab-Grown Diamond Settings Selected'}
              </span>
            </p>
          </div>
        </div>

        <div key={`style-grid-${styleOrigin}`} className="mt-6 md:mt-8 grid-style-finder animate-origin-shift">
          {RING_SETTINGS.map((setting) => {
            const groupKey = `setting:${setting.id}`;
            const totalCount = getGroupCount(groupKey);
            const originCount = getGroupOriginCount(groupKey, styleOrigin);
            const displayCount = originCount > 0 ? originCount : totalCount;
            const effectiveOrigin: FilterState['origin'] =
              originCount > 0 ? styleOrigin : 'All';
            const isSelected = activeSettingId === setting.id;
            return (
              <button
                key={setting.id}
                type="button"
                onClick={() => {
                  setActiveSettingId(setting.id);
                  setTimeout(() => {
                    onOpenCollection(
                      {
                        category: 'Rings',
                        setting: setting.id,
                        origin: effectiveOrigin,
                        collectionGroup: groupKey,
                      },
                      `${setting.label} Engagement Rings`,
                      `${originCount > 0 ? styleOrigin : 'Natural'} & bespoke ${setting.label.toLowerCase()} engagement rings by ${BRAND_INFO.name}.`
                    );
                    setActiveSettingId(null);
                  }, 120);
                }}
                className={`h-[88px] md:h-auto md:min-h-[112px] lg:min-h-[120px] flex flex-col items-center justify-center gap-0.5 md:gap-1.5 px-1.5 py-1.5 md:px-2 md:py-2.5 lg:p-3 rounded-xl border transition-[transform,background-color,border-color,color] duration-150 cursor-pointer active:scale-[0.96] active:border-[#C6A46A] active:bg-[#EAE2D6] ${
                  isSelected
                    ? 'bg-[#2C221E] text-[#F8F5EF] border-[#C6A46A] ring-2 ring-[#C6A46A] scale-[0.97]'
                    : styleOrigin === 'Lab Grown'
                    ? 'bg-[#2C221E]/[0.06] md:bg-[#EFEBE2] text-[#2C221E] border-[#2C221E]/40 md:border-[#2C221E]/25 ring-1 ring-[#2C221E]/15 md:ring-0 hover:border-[#C6A46A] hover:bg-[#EAE2D6]'
                    : 'bg-[#F3EDE2] text-[#2C221E] border-[#C6A46A]/55 md:border-[#C6A46A]/45 hover:border-[#C6A46A] hover:bg-[#EAE2D6]'
                }`}
              >
                <RingSettingLineIcon
                  setting={setting.id}
                  className={`w-6 h-6 md:w-7 md:h-7 shrink-0 ${
                    isSelected ? 'text-[#F8F5EF]' : 'text-[#2C221E]'
                  }`}
                />
                <span className="text-[10.5px] md:text-[12.5px] lg:text-[13px] font-medium text-center leading-tight min-h-[22px] md:min-h-0 flex items-center justify-center px-0.5">
                  {language === 'ar' ? setting.labelAr : setting.label}
                </span>
                <div className="flex flex-row items-center gap-1 lg:gap-1.5">
                  <span
                    className={`md:hidden w-1.5 h-1.5 rounded-full shrink-0 ${
                      isSelected
                        ? 'bg-[#C6A46A]'
                        : styleOrigin === 'Natural'
                        ? 'bg-[#C6A46A]'
                        : 'bg-[#2C221E]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[8.5px] md:text-[10px] uppercase tracking-[0.06em] tabular-nums whitespace-nowrap ${
                      isSelected ? 'text-[#EAE2D6]' : 'text-[#382B25]/70'
                    }`}
                  >
                    {displayCount} PC
                  </span>
                  <span
                    className={`hidden lg:inline-block text-[9px] uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-full border whitespace-nowrap ${
                      isSelected
                        ? 'border-[#C6A46A] text-[#C6A46A]'
                        : styleOrigin === 'Lab Grown' && originCount > 0
                        ? 'border-[#2C221E]/25 bg-[#F8F5EF] text-[#2C221E]'
                        : 'border-[#C6A46A]/50 bg-[#F8F5EF] text-[#382B25]'
                    }`}
                  >
                    {originCount > 0 && styleOrigin === 'Lab Grown' ? 'Lab' : 'Nat'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 06 — SHOP BY CATEGORY */}
      <section className="bg-[#EAE2D6]/50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
              Shop by Category
            </h2>
            <div className="mt-5 flex flex-col items-center gap-2.5">
              <OriginToggle value={categoryOrigin} onChange={setCategoryOrigin} language={language} />
              <p
                key={`cat-origin-note-${categoryOrigin}`}
                className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] md:text-xs font-medium animate-origin-shift transition-colors ${
                  categoryOrigin === 'Natural'
                    ? 'bg-[#F3EDE2] border-[#C6A46A]/65 text-[#2C221E]'
                    : 'bg-[#2C221E] border-[#2C221E] text-[#F8F5EF]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#C6A46A]" aria-hidden="true" />
                <span>
                  {categoryOrigin === 'Natural'
                    ? 'Natural Diamond Categories Selected'
                    : 'Lab-Grown Diamond Categories Selected'}
                </span>
              </p>
            </div>
          </div>

          <div key={`cat-grid-${categoryOrigin}`} className="mt-6 md:mt-8 grid-category animate-origin-shift">
            {SHOP_CATEGORIES.map((cat) => {
              const groupKey = `category:${cat.id}`;
              const originCount = getGroupOriginCount(groupKey, categoryOrigin);
              const displayCount = originCount > 0 ? originCount : getGroupCount(groupKey);
              const isSelected = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategoryId(cat.id);
                    setTimeout(() => {
                      onOpenCollection(
                        {
                          category: cat.id,
                          origin: originCount > 0 ? categoryOrigin : 'All',
                          collectionGroup: groupKey,
                        },
                        `${cat.title}`,
                        `${categoryOrigin} diamond selection — ${cat.description}`
                      );
                      setActiveCategoryId(null);
                    }, 120);
                  }}
                  className={`group text-left rounded-xl overflow-hidden border transition-[transform,background-color,border-color,color] duration-150 cursor-pointer flex flex-col active:scale-[0.97] active:border-[#C6A46A] active:bg-[#EAE2D6] ${
                    isSelected
                      ? 'bg-[#2C221E] text-[#F8F5EF] border-[#C6A46A] ring-2 ring-[#C6A46A] scale-[0.98]'
                      : categoryOrigin === 'Lab Grown'
                      ? 'bg-[#2C221E]/[0.06] md:bg-[#EFEBE2] border-[#2C221E]/40 md:border-[#2C221E]/25 ring-1 ring-[#2C221E]/15 md:ring-0 hover:border-[#C6A46A]'
                      : 'bg-[#F3EDE2] border-[#C6A46A]/55 md:border-[#C6A46A]/45 hover:border-[#C6A46A]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6]">
                    <ResilientImage
                      src={cat.image}
                      alt={`${cat.title} fine jewellery`}
                      priority
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-2 left-2 text-[9px] font-medium uppercase tracking-[0.08em] px-2 py-0.5 rounded-full border ${
                        categoryOrigin === 'Lab Grown'
                          ? 'bg-[#2C221E]/90 text-[#F8F5EF] border-[#2C221E]'
                          : 'bg-[#F8F5EF]/95 text-[#2C221E] border-[#C6A46A]/60'
                      }`}
                    >
                      {categoryOrigin === 'Natural' ? 'Natural' : 'Lab Grown'}
                    </span>
                  </div>
                  <div className="p-3 md:p-4 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3
                        className={`font-serif-luxury text-[18px] md:text-2xl font-medium ${
                          isSelected ? 'text-[#F8F5EF]' : 'text-[#2C221E]'
                        }`}
                      >
                        {language === 'ar' ? cat.titleAr : cat.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.08em] tabular-nums shrink-0 ${
                          isSelected ? 'text-[#EAE2D6]' : 'text-[#382B25]/70'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            categoryOrigin === 'Natural' ? 'bg-[#C6A46A]' : 'bg-[#2C221E]'
                          }`}
                          aria-hidden="true"
                        />
                        {displayCount} PC
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs md:text-sm line-clamp-2 ${
                        isSelected ? 'text-[#F8F5EF]/85' : 'text-[#382B25]/85'
                      }`}
                    >
                      {language === 'ar' ? cat.descriptionAr : cat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — DIAMOND SHAPE / CUT SELECTOR */}
      <section id="diamond-shapes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
            Every Shape Has Its Own Story
          </h2>
          <div className="mt-5 flex flex-col items-center gap-2.5">
            <OriginToggle value={shapeOrigin} onChange={setShapeOrigin} language={language} />
            <p
              key={`shape-origin-note-${shapeOrigin}`}
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] md:text-xs font-medium animate-origin-shift transition-colors ${
                shapeOrigin === 'Natural'
                  ? 'bg-[#F3EDE2] border-[#C6A46A]/65 text-[#2C221E]'
                  : 'bg-[#2C221E] border-[#2C221E] text-[#F8F5EF]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#C6A46A]" aria-hidden="true" />
              <span>
                {shapeOrigin === 'Natural'
                  ? 'Natural Cut Diamonds Selected'
                  : 'Lab-Grown Cut Diamonds Selected'}
              </span>
            </p>
          </div>
        </div>

        <div key={`shape-grid-${shapeOrigin}`} className="mt-6 md:mt-8 grid-diamond-shapes animate-origin-shift">
          {DIAMOND_SHAPES.map((shape) => {
            const groupKey = `shape:${shape.id}`;
            const originCount = getGroupOriginCount(groupKey, shapeOrigin);
            const displayCount = originCount > 0 ? originCount : getGroupCount(groupKey);
            const isSelected = activeShapeId === shape.id;
            return (
              <button
                key={shape.id}
                type="button"
                onClick={() => {
                  setActiveShapeId(shape.id);
                  setTimeout(() => {
                    onOpenCollection(
                      {
                        shape: shape.id,
                        origin: originCount > 0 ? shapeOrigin : 'All',
                        collectionGroup: groupKey,
                      },
                      `${shape.label} Cut Diamonds`,
                      `${shapeOrigin} diamond selection — ${shape.label.toLowerCase()}-cut jewellery by ${BRAND_INFO.name}.`
                    );
                    setActiveShapeId(null);
                  }, 120);
                }}
                className={`aspect-square flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl border transition-[transform,background-color,border-color,color] duration-150 cursor-pointer active:scale-[0.96] active:border-[#C6A46A] active:bg-[#EAE2D6] ${
                  isSelected
                    ? 'bg-[#2C221E] text-[#F8F5EF] border-[#C6A46A] ring-2 ring-[#C6A46A] scale-[0.97]'
                    : shapeOrigin === 'Lab Grown'
                    ? 'bg-[#2C221E]/[0.06] md:bg-[#EFEBE2] text-[#2C221E] border-[#2C221E]/40 md:border-[#2C221E]/25 ring-1 ring-[#2C221E]/15 md:ring-0 hover:border-[#C6A46A] hover:bg-[#EAE2D6]'
                    : 'bg-[#F3EDE2] text-[#2C221E] border-[#C6A46A]/55 md:border-[#C6A46A]/45 hover:border-[#C6A46A] hover:bg-[#EAE2D6]'
                }`}
              >
                <DiamondShapeLineIcon
                  shape={shape.id}
                  className={`w-6 h-6 sm:w-7 sm:h-7 ${
                    isSelected ? 'text-[#F8F5EF]' : 'text-[#2C221E]'
                  }`}
                />
                <span className="text-[11px] font-medium text-center leading-tight">
                  {language === 'ar' ? shape.labelAr : shape.label}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.08em] tabular-nums ${
                    isSelected ? 'text-[#EAE2D6]' : 'text-[#382B25]/70'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected
                        ? 'bg-[#C6A46A]'
                        : shapeOrigin === 'Natural'
                        ? 'bg-[#C6A46A]'
                        : 'bg-[#2C221E]'
                    }`}
                    aria-hidden="true"
                  />
                  {displayCount} PC
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 08 — READY-TO-SHIP HIGHLIGHT BANNER (Compact & Vertically Aligned on Desktop) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-[#2C221E] text-[#F8F5EF] rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#C6A46A]/25">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A46A]">
                  READY TO SHIP SELECTION
                </span>
                <h2 className="mt-2 font-serif-luxury text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.14] text-[#F8F5EF]">
                  Beautifully Chosen. Ready to Ship.
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#F8F5EF]/85 leading-relaxed max-w-lg">
                  A curated selection of finished rings, pendants, earrings, and bracelets prepared for prompt insured dispatch from Fededioro.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 py-3 border-y border-[#F8F5EF]/15 text-[11px] font-medium uppercase tracking-[0.07em] text-[#EAE2D6]">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  <span>INSURED DELIVERY</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  <span>SECURE PACKAGING</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  <span>CERTIFICATION DETAILS</span>
                </li>
              </ul>

              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenCollection(
                      { availability: 'ReadyToShip' },
                      'Ready to Ship Selection',
                      'Curated fine jewellery available for prompt insured delivery.'
                    )
                  }
                  className="btn-luxury btn-luxury-ivory"
                >
                  SHOP READY TO SHIP →
                </button>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] md:aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#382B25]">
                <ResilientImage
                  src={EDITORIAL_IMAGES.readyToShipBanner}
                  alt="Ready to ship platinum diamond solitaire ring by Fededioro"
                  priority
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — CURATED READY-TO-SHIP SELECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-serif-luxury text-2xl sm:text-4xl font-medium text-[#2C221E]">
            Curated Ready-to-Ship Selection
          </h2>
          <button
            type="button"
            onClick={() =>
              onOpenCollection(
                { availability: 'ReadyToShip' },
                'Ready to Ship Selection',
                'Browse all ready-to-ship diamond jewellery.'
              )
            }
            className="text-xs font-medium uppercase tracking-[0.1em] text-[#2C221E] underline underline-offset-4 hover:text-[#C6A46A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            VIEW ALL
          </button>
        </div>

        <div className="grid-product">
          {readyToShipProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              priority
            />
          ))}
        </div>
      </section>

      {/* SECTION 10 — BRAND STORY / CRAFTSMANSHIP */}
      <section id="our-story" className="bg-[#EAE2D6]/55 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 items-start">
            {/* Full-Width Photo on Top (4:3 Mobile, Full-Width 16:9 Desktop) */}
            <div className="order-1">
              <div className="relative editorial-desktop-16-9 w-full rounded-2xl overflow-hidden bg-[#EAE2D6]">
                <ResilientImage
                  src={EDITORIAL_IMAGES.artOfTimeless}
                  alt="Jeweller adjusting a diamond ring setting at the Fededioro workbench"
                  priority
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="order-2 flex flex-col items-start md:max-w-3xl">
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
                The Art of Timeless Jewellery
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#382B25]">
                At Fededioro, every piece begins with considered proportion—pairing luminous natural and lab-grown diamonds with solid Platinum and 18K Gold settings.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#382B25]/85">
                From crisp prong geometry to balanced gallery heights designed to sit comfortably every day, our focus rests on quiet permanence rather than fleeting trends.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onOpenCollection(
                      {},
                      'The Fededioro Collection',
                      'Explore fine jewellery crafted in Platinum and 18K Solid Gold.'
                    )
                  }
                  className="btn-luxury btn-luxury-primary"
                >
                  DISCOVER OUR STORY →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — FULL CATALOG SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="font-serif-luxury text-2xl sm:text-4xl font-medium text-[#2C221E]">
            Pieces to Treasure Forever
          </h2>
          <button
            type="button"
            onClick={() =>
              onOpenCollection(
                {},
                'Complete Fine Jewellery Catalog',
                'Explore every natural and lab-grown diamond creation.'
              )
            }
            className="btn-luxury btn-luxury-primary"
          >
            EXPLORE FULL CATALOG
          </button>
        </div>

        <div className="grid-product">
          {showcaseProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              priority
            />
          ))}
        </div>
      </section>

      {/* SECTION 12 — LAB-GROWN DIAMOND HIGHLIGHT */}
      <section className="bg-[#EAE2D6]/55 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 items-start">
            <div className="order-1 md:order-2 flex flex-col items-start w-full">
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
                Modern Diamond Innovation
              </h2>

              <div className="mt-6 w-full grid grid-cols-1 md:grid-cols-2 md:gap-5 divide-y divide-[#2C221E]/15 md:divide-y-0">
                {[
                  { num: '01', text: 'A modern diamond option.' },
                  { num: '02', text: 'Designed for individual preferences.' },
                  { num: '03', text: 'Available across selected styles.' },
                  { num: '04', text: 'Explore options and compare.' },
                ].map((benefit) => (
                  <div
                    key={benefit.num}
                    className="py-3.5 md:p-4 md:rounded-xl md:bg-[#F3EDE2] md:border md:border-[#2C221E]/10 flex items-center gap-3"
                  >
                    <span className="text-xs font-semibold text-[#C6A46A] tabular-nums shrink-0">
                      {benefit.num}
                    </span>
                    <span className="text-sm font-medium text-[#2C221E]">{benefit.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onOpenCollection(
                      { origin: 'Lab Grown' },
                      'Lab-Grown Diamond Collection',
                      'Compare lab-grown diamond rings, pendants, earrings, and bracelets.'
                    )
                  }
                  className="btn-luxury btn-luxury-primary"
                >
                  DISCOVER LAB GROWN →
                </button>
              </div>
            </div>

            <div className="order-2 md:order-1">
              <div className="relative editorial-desktop-16-9 w-full rounded-2xl overflow-hidden bg-[#EAE2D6]">
                <ResilientImage
                  src={EDITORIAL_IMAGES.modernDiamondInnovation}
                  alt="Precision tweezers holding loose cut diamonds at Fededioro"
                  priority
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — BESPOKE ATELIER */}
      <section id="bespoke-atelier" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
              One of a Kind. Made for You.
            </h2>
          </div>
          <button
            type="button"
            onClick={handleToggleEnquiryForm}
            aria-expanded={showEnquiryForm}
            aria-controls="bespoke-enquiry-form"
            className="btn-luxury btn-luxury-primary relative z-10 shrink-0"
          >
            {showEnquiryForm ? 'HIDE ENQUIRY FORM' : 'SHOW ENQUIRY FORM'}
          </button>
        </div>

        {/* 4 Process Steps: 1-col Mobile, 2-col Desktop */}
        <div className="grid-bespoke-steps">
          {[
            {
              step: 'STEP 01',
              title: 'Personal Consultation',
              desc: 'Discuss diamond shapes, metal tones, and inspiration one-on-one.',
            },
            {
              step: 'STEP 02',
              title: '3D CAD Design',
              desc: 'Review millimeter-accurate digital proportions before crafting begins.',
            },
            {
              step: 'STEP 03',
              title: 'Handcrafted Creation',
              desc: 'Cast in Platinum or 18K Solid Gold and set under magnification.',
            },
            {
              step: 'STEP 04',
              title: 'Final Presentation',
              desc: 'Prepared in signature packaging for collection or insured delivery.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-3.5 md:p-5 rounded-xl bg-[#F3EDE2] border border-[#2C221E]/10 flex flex-col gap-1 md:gap-1.5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6A46A]">
                {item.step}
              </span>
              <h3 className="font-serif-luxury text-xl md:text-2xl font-medium text-[#2C221E]">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-[#382B25]/85">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Consultation Form */}
        {showEnquiryForm && (
          <div
            id="bespoke-enquiry-form"
            ref={enquiryFormRef}
            className="mt-8 p-5 sm:p-8 rounded-2xl bg-[#F3EDE2] border border-[#2C221E]/12"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#2C221E]">
                  Request a Private Consultation
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#382B25]/80">
                  Demo consultation form — entries are validated locally in your browser; for immediate assistance contact us via WhatsApp or email.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowEnquiryForm(false)}
                className="text-xs font-medium uppercase tracking-[0.08em] text-[#382B25] underline underline-offset-4 hover:text-[#2C221E] shrink-0 cursor-pointer"
              >
                HIDE
              </button>
            </div>

            {formSubmitted ? (
              <div className="mt-6 p-5 rounded-xl bg-[#F8F5EF] border border-[#C6A46A]/50">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2C221E] text-[#F8F5EF] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-[#2C221E]">
                      Demo Consultation Request Recorded
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#382B25]/85">
                      Thank you, {formState.fullName}. Because no live enquiry backend is connected on this preview, this submission was not transmitted to a server. To speak with {BRAND_INFO.name} directly, please message us on WhatsApp ({BRAND_INFO.phoneDisplay}) or email {BRAND_INFO.emailDisplay}.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={BRAND_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-luxury btn-luxury-whatsapp"
                      >
                        <WhatsAppBrandGlyph className="w-4 h-4" />
                        <span>WHATSAPP ATELIER</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormState({
                            fullName: '',
                            email: '',
                            phone: '',
                            jewelleryType: 'Engagement Ring',
                            contactMethod: 'WhatsApp',
                            budgetRange: '',
                            projectDetails: '',
                          });
                        }}
                        className="btn-luxury btn-luxury-secondary"
                      >
                        NEW ENQUIRY
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBespokeSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="bespoke-name"
                      className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="bespoke-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, fullName: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    />
                    {formErrors.fullName && (
                      <p className="mt-1 text-xs text-[#9E3B33]">{formErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bespoke-email"
                      className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="bespoke-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-xs text-[#9E3B33]">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bespoke-phone"
                      className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="bespoke-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, phone: e.target.value }))
                      }
                      placeholder="+32 473 ..."
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-[#9E3B33]">{formErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bespoke-type"
                      className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                    >
                      Jewellery Type
                    </label>
                    <select
                      id="bespoke-type"
                      value={formState.jewelleryType}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, jewelleryType: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    >
                      <option value="Engagement Ring">Engagement Ring</option>
                      <option value="Wedding Band">Wedding Band</option>
                      <option value="Pendant Necklace">Pendant Necklace</option>
                      <option value="Diamond Earrings">Diamond Earrings</option>
                      <option value="Tennis Bracelet">Tennis Bracelet</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bespoke-contact-method"
                      className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                    >
                      Preferred Contact Method
                    </label>
                    <select
                      id="bespoke-contact-method"
                      value={formState.contactMethod}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, contactMethod: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Phone Call">Phone Call</option>
                      <option value="Email">Email</option>
                      <option value="Private Appointment">Private Appointment</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bespoke-budget"
                      className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                    >
                      Budget Range (Optional)
                    </label>
                    <input
                      id="bespoke-budget"
                      type="text"
                      value={formState.budgetRange}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, budgetRange: e.target.value }))
                      }
                      placeholder="e.g. AED 15,000 – AED 30,000"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bespoke-details"
                    className="block text-xs font-medium uppercase tracking-[0.06em] text-[#2C221E] mb-1.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="bespoke-details"
                    rows={3}
                    value={formState.projectDetails}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, projectDetails: e.target.value }))
                    }
                    placeholder="Share your preferred diamond shape, natural or lab-grown preference, metal tone, or target date..."
                    className="w-full p-3.5 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E]"
                  />
                  {formErrors.projectDetails && (
                    <p className="mt-1 text-xs text-[#9E3B33]">{formErrors.projectDetails}</p>
                  )}
                </div>

                <button type="submit" className="btn-luxury btn-luxury-primary !w-full">
                  START YOUR BESPOKE JOURNEY
                </button>
              </form>
            )}
          </div>
        )}
      </section>

      {/* SECTION 14 — BOUTIQUE LOCATION & CONTACT */}
      <section className="bg-[#EAE2D6]/55 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 items-start">
            <div className="order-1">
              <div className="relative editorial-desktop-16-9 w-full rounded-2xl overflow-hidden bg-[#EAE2D6]">
                <ResilientImage
                  src={EDITORIAL_IMAGES.boutiqueSalon}
                  alt="Fededioro luxury fine jewellery salon interior in Izegem, Belgium"
                  priority
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="order-2 flex flex-col items-start">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#382B25]/75">
                {BRAND_INFO.name}
              </span>
              <h2 className="mt-2 font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
                Visit Our Boutique &amp; Connect
              </h2>

              <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#2C221E]">
                <Star className="w-3.5 h-3.5 fill-[#C6A46A] text-[#C6A46A]" />
                <span className="tabular-nums">
                  {BRAND_INFO.rating} Rating ({BRAND_INFO.reviewCount} reviews)
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm sm:text-base text-[#382B25]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/70">
                    Boutique Address
                  </p>
                  <a
                    href={BRAND_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-start gap-1.5 font-medium text-[#2C221E] hover:text-[#C6A46A] transition-colors"
                  >
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{BRAND_INFO.address}</span>
                  </a>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/70">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-0.5 font-medium text-[#2C221E] tabular-nums">
                    {BRAND_INFO.phoneDisplay}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/70">
                    Email
                  </p>
                  <a
                    href={BRAND_INFO.emailHref}
                    className="mt-0.5 block font-medium text-[#2C221E] hover:text-[#C6A46A] transition-colors"
                  >
                    {BRAND_INFO.emailDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/70">
                      Instagram
                    </p>
                    <a
                      href={BRAND_INFO.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-[#2C221E] hover:text-[#C6A46A] transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>{BRAND_INFO.instagramHandle}</span>
                    </a>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#382B25]/70">
                      Facebook
                    </p>
                    <a
                      href={BRAND_INFO.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-[#2C221E] hover:text-[#C6A46A] transition-colors"
                    >
                      <span>Fededioro</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury btn-luxury-primary"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>GET DIRECTIONS</span>
                </a>
                <a href={BRAND_INFO.phoneHref} className="btn-luxury btn-luxury-secondary">
                  <Phone className="w-3.5 h-3.5" />
                  <span>CALL NOW</span>
                </a>
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury btn-luxury-whatsapp"
                >
                  <WhatsAppBrandGlyph className="w-4 h-4" />
                  <span>WHATSAPP</span>
                </a>
                <a href={BRAND_INFO.emailHref} className="btn-luxury btn-luxury-secondary">
                  <Mail className="w-3.5 h-3.5" />
                  <span>EMAIL US</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 — EDITORIAL JOURNAL / BLOG */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8">
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#2C221E]">
            Stories, Knowledge &amp; Inspiration
          </h2>
        </div>

        <div className="grid-article">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col bg-[#F3EDE2] rounded-xl overflow-hidden border border-[#2C221E]/10"
            >
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="relative h-[84px] md:h-auto md:aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] block cursor-pointer"
                aria-label={`Read ${article.title}`}
              >
                <ResilientImage
                  src={article.imageUrl}
                  alt={article.title}
                  priority
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="p-2 md:p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-1 text-[9px] md:text-[11px] uppercase tracking-[0.07em] text-[#382B25]/75 truncate">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="mt-0.5 md:mt-1.5 text-left cursor-pointer"
                >
                  <h3 className="font-serif-luxury text-[13.5px] md:text-xl font-medium text-[#2C221E] leading-tight md:leading-snug line-clamp-1 md:line-clamp-2 group-hover:text-[#382B25]">
                    {article.title}
                  </h3>
                </button>

                <p className="mt-0.5 md:mt-2 text-[10.5px] md:text-sm text-[#382B25]/85 line-clamp-1 md:line-clamp-2 leading-snug md:leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="mt-auto pt-1.5 md:pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex items-center gap-1 text-[9.5px] md:text-[11px] font-medium uppercase tracking-[0.08em] text-[#2C221E] hover:text-[#C6A46A] transition-colors cursor-pointer"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};
