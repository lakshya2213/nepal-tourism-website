import { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowUp, Menu, X, Globe } from 'lucide-react';
import {
  HERO_IMAGE,
  UI_COPY,
  DESTINATIONS,
  PROVINCES,
  PROVINCE_IMAGES,
  PROVINCE_IMAGE_ALTS,
  FOODS,
  MONTHS_GUIDE,
  type Destination,
  type Language,
} from './data/nepalData';
import { DestinationVisual } from './components/DestinationVisual';
import { DestinationModal } from './components/DestinationModal';

type ProvinceFilter = 'all' | 'hills' | 'plains';
type SeasonFilter = 'all' | 'winter' | 'spring' | 'monsoon' | 'autumn';

const HILLS_PROVINCES = new Set(['koshi', 'gandaki', 'karnali', 'sudurpashchim']);
const PLAINS_VALLEYS_PROVINCES = new Set(['madhesh', 'bagmati', 'lumbini']);

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [provinceFilter, setProvinceFilter] = useState<ProvinceFilter>('all');
  const [seasonFilter, setSeasonFilter] = useState<SeasonFilter>('all');
  const [heroError, setHeroError] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const featuredDestinations = useMemo(
    () => DESTINATIONS.filter((item) => item.featured),
    [],
  );

  const destinationMap = useMemo(() => {
    const map = new Map<string, Destination>();
    for (const dest of DESTINATIONS) {
      map.set(dest.id, dest);
    }
    return map;
  }, []);

  const filteredProvinces = useMemo(() => {
    if (provinceFilter === 'all') return PROVINCES;
    if (provinceFilter === 'hills') {
      return PROVINCES.filter((p) => HILLS_PROVINCES.has(p.id));
    }
    return PROVINCES.filter((p) => PLAINS_VALLEYS_PROVINCES.has(p.id));
  }, [provinceFilter]);

  const filteredMonths = useMemo(() => {
    if (seasonFilter === 'all') return MONTHS_GUIDE;
    return MONTHS_GUIDE.filter((m) => m.season === seasonFilter);
  }, [seasonFilter]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ne' : 'en'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const suitabilityText = (level: 'ideal' | 'good' | 'moderate' | 'caution') => {
    const map = {
      ideal: { en: 'Ideal', ne: 'उत्कृष्ट' },
      good: { en: 'Good', ne: 'राम्रो' },
      moderate: { en: 'Mixed', ne: 'मध्यम' },
      caution: { en: 'Rainy', ne: 'वर्षायाम' },
    };
    return map[level][language];
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1C221D]">
      {/* Sticky Top Navigation — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#D6CBB8]/90 bg-[#FAF8F3]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap font-serif text-xl font-semibold tracking-[0.06em] text-[#163828] sm:text-2xl"
          >
            {UI_COPY.brand}
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#3C453E] md:flex"
          >
            <a
              href="#explore"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#163828] hover:underline hover:underline-offset-4"
            >
              {UI_COPY.nav.explore[language]}
            </a>
            <a
              href="#provinces"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#163828] hover:underline hover:underline-offset-4"
            >
              {UI_COPY.nav.provinces[language]}
            </a>
            <a
              href="#food-culture"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#163828] hover:underline hover:underline-offset-4"
            >
              {UI_COPY.nav.food[language]}
            </a>
            <a
              href="#best-time"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#163828] hover:underline hover:underline-offset-4"
            >
              {UI_COPY.nav.seasons[language]}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action (Language Switch) + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#163828] bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium text-[#163828] transition-colors hover:bg-[#163828] hover:text-[#FAF8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163828]"
              aria-label="Switch language between English and Nepali"
            >
              <Globe className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{language === 'en' ? 'नेपाली' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center text-[#163828] md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#D6CBB8] bg-[#FAF8F3] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col space-y-3 text-base font-medium text-[#1C221D]">
              <a
                href="#explore"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#163828]"
              >
                {UI_COPY.nav.explore[language]}
              </a>
              <a
                href="#provinces"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#163828]"
              >
                {UI_COPY.nav.provinces[language]}
              </a>
              <a
                href="#food-culture"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#163828]"
              >
                {UI_COPY.nav.food[language]}
              </a>
              <a
                href="#best-time"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#163828]"
              >
                {UI_COPY.nav.seasons[language]}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative h-[78vh] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#163828]">
          {!heroError ? (
            <img
              src={HERO_IMAGE}
              alt="Panoramic sunrise over the Himalayan peaks and misty green foothills of Nepal"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#1E4A35] via-[#163828] to-[#0E2419]" />
          )}

          {/* Measured scrim for crisp WCAG AA contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F16]/85 via-[#0D1F16]/35 to-transparent" />

          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-12 sm:pb-16 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl text-[#FAF8F3]"
            >
              <p className="text-xs font-medium tracking-[0.18em] text-[#E6DDD0]">
                {UI_COPY.hero.eyebrow[language]}
              </p>
              <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
                {UI_COPY.hero.title[language]}
              </h1>
              <p className="mt-4 max-w-xl text-lg font-normal leading-relaxed text-[#F2ECE1] sm:text-xl">
                {UI_COPY.hero.tagline[language]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#provinces"
                  className="inline-flex shrink-0 items-center whitespace-nowrap bg-[#FAF8F3] px-6 py-3 text-sm font-medium text-[#163828] transition-colors hover:bg-[#E6DDD0]"
                >
                  {UI_COPY.hero.ctaPrimary[language]}
                </a>
                <a
                  href="#best-time"
                  className="inline-flex shrink-0 items-center whitespace-nowrap border border-[#FAF8F3]/70 px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3]/15"
                >
                  {UI_COPY.hero.ctaSecondary[language]}
                </a>
              </div>
            </motion.div>

            <p className="mt-8 hidden text-right font-serif text-xs italic text-[#E6DDD0]/80 sm:block">
              {UI_COPY.hero.caption[language]}
            </p>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="border-b border-[#D6CBB8] bg-[#FAF8F3]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.14em] text-[#555C54]">
                  {UI_COPY.intro.label[language]}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#163828] sm:text-4xl">
                  {UI_COPY.intro.heading[language]}
                </h2>
              </div>

              <div className="space-y-5 text-[15px] leading-[1.8] text-[#2C332D] lg:col-span-7">
                <p className="max-w-prose first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#163828]">
                  {UI_COPY.intro.paragraph1[language]}
                </p>
                <p className="max-w-prose text-[#4B534C]">
                  {UI_COPY.intro.paragraph2[language]}
                </p>

                {/* Minimal factual row */}
                <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#D6CBB8] pt-6">
                  {UI_COPY.intro.facts.map((fact) => (
                    <div key={fact.value}>
                      <p className="font-serif text-2xl font-semibold tabular-nums text-[#163828] sm:text-3xl">
                        {fact.value}
                      </p>
                      <p className="mt-1 text-xs text-[#555C54]">{fact.label[language]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Explore Nepal — Featured Destinations */}
        <section id="explore" className="border-b border-[#D6CBB8] bg-[#F2ECE1]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#555C54]">
                {UI_COPY.explore.label[language]}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#163828] sm:text-4xl">
                {UI_COPY.explore.heading[language]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B534C]">
                {UI_COPY.explore.subheading[language]}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {featuredDestinations.map((dest) => (
                <article
                  key={dest.id}
                  onClick={() => setSelectedDestination(dest)}
                  className="group flex cursor-pointer flex-col"
                >
                  <DestinationVisual destination={dest} language={language} aspectClass="aspect-[4/3]" />
                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center gap-2 text-xs text-[#555C54]">
                      <span>{dest.provinceName[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dest.elevation}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#163828] transition-colors group-hover:text-[#2D6247]">
                      {dest.name[language]}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B534C]">
                      {dest.shortTagline[language]}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDestination(dest);
                      }}
                      className="mt-4 inline-flex w-fit items-center gap-1.5 border-b border-[#163828] pb-0.5 text-sm font-medium text-[#163828] transition-opacity hover:opacity-75"
                    >
                      <span>{UI_COPY.explore.readMore[language]}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Seven Provinces Section */}
        <section id="provinces" className="border-b border-[#D6CBB8] bg-[#FAF8F3]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#555C54]">
                  {UI_COPY.provincesSection.label[language]}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#163828] sm:text-4xl">
                  {UI_COPY.provincesSection.heading[language]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4B534C]">
                  {UI_COPY.provincesSection.subheading[language]}
                </p>
              </div>

              {/* Clean Segmented Filter Buttons */}
              <div
                className="flex w-fit shrink-0 items-center gap-1 border border-[#D6CBB8] bg-[#F2ECE1] p-1"
                role="tablist"
                aria-label="Filter provinces by landscape"
              >
                {([
                  { key: 'all', label: UI_COPY.provincesSection.filterAll[language] },
                  { key: 'hills', label: UI_COPY.provincesSection.filterMountain[language] },
                  { key: 'plains', label: UI_COPY.provincesSection.filterTerai[language] },
                ] as const).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={provinceFilter === tab.key}
                    onClick={() => setProvinceFilter(tab.key)}
                    className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      provinceFilter === tab.key
                        ? 'bg-[#163828] text-[#FAF8F3]'
                        : 'text-[#3C453E] hover:text-[#163828]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 7 Province Cards — spacious editorial grid */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredProvinces.map((province) => {
                const highlight = destinationMap.get(province.mainHighlightId);
                if (!highlight) return null;

                return (
                  <article
                    key={province.id}
                    className="group flex flex-col border-b border-[#D6CBB8] pb-8"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedDestination(highlight)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#163828]"
                    >
                      <DestinationVisual
                        destination={highlight}
                        language={language}
                        aspectClass="aspect-[4/3]"
                        imageOverrideUrl={PROVINCE_IMAGES[province.id]}
                        imageOverrideAlt={PROVINCE_IMAGE_ALTS[province.id]?.[language]}
                      />
                    </button>

                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#555C54]">
                        <span className="tabular-nums">
                          {province.number}. {province.geographicZone[language]}
                        </span>
                        <span className="truncate">
                          {UI_COPY.provincesSection.capitalLabel[language]}: {province.capital[language]}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-medium text-[#163828]">
                        {province.name[language]}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#2C332D]">
                        {highlight.name[language]}
                      </p>
                      <p className="mt-1 text-xs text-[#555C54]">
                        {highlight.districtOrArea[language]}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B534C]">
                        {province.highlightSummary[language]}
                      </p>

                      {province.additionalPlaces.length > 0 && (
                        <p className="mt-3 text-xs leading-relaxed text-[#555C54]">
                          <span className="font-medium text-[#1C221D]">
                            {UI_COPY.provincesSection.alsoInProvince[language]}:
                          </span>{' '}
                          {province.additionalPlaces.map((p) => p[language]).join(' · ')}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedDestination(highlight)}
                        className="mt-5 inline-flex w-fit items-center gap-1.5 border border-[#163828] px-4 py-2 text-xs font-medium text-[#163828] transition-colors hover:bg-[#163828] hover:text-[#FAF8F3]"
                      >
                        <span>{UI_COPY.provincesSection.viewDetails[language]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Food & Culture Section */}
        <section id="food-culture" className="border-b border-[#D6CBB8] bg-[#163828] text-[#FAF8F3]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#D6CBB8]">
                {UI_COPY.foodSection.label[language]}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#FAF8F3] sm:text-4xl">
                {UI_COPY.foodSection.heading[language]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#E6DDD0]">
                {UI_COPY.foodSection.subheading[language]}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {FOODS.map((food) => (
                <article
                  key={food.id}
                  className="flex flex-col border-t border-[#FAF8F3]/25 pt-6"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#D6CBB8]">
                    <span>{food.category[language]}</span>
                    <span className="font-serif text-sm">{food.nepaliName}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAF8F3]">
                    {food.name[language]}
                  </h3>
                  <p className="mt-1 text-xs text-[#E6DDD0]/85">{food.region[language]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F2ECE1]/90">
                    {food.description[language]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#E6DDD0]/80">
                    {food.culturalNote[language]}
                  </p>
                  <p className="mt-auto pt-4 text-xs text-[#D6CBB8]">
                    <span className="font-medium text-[#FAF8F3]">
                      {UI_COPY.foodSection.ingredientsLabel[language]}:
                    </span>{' '}
                    {food.keyIngredients[language]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Best Time to Visit — 12-Month Seasonal Guide */}
        <section id="best-time" className="bg-[#FAF8F3]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#555C54]">
                  {UI_COPY.seasonsSection.label[language]}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#163828] sm:text-4xl">
                  {UI_COPY.seasonsSection.heading[language]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4B534C]">
                  {UI_COPY.seasonsSection.subheading[language]}
                </p>
              </div>

              {/* Season Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-1 border border-[#D6CBB8] bg-[#F2ECE1] p-1"
                role="tablist"
                aria-label="Filter months by season"
              >
                {([
                  { key: 'all', label: UI_COPY.seasonsSection.allSeasons[language] },
                  { key: 'spring', label: UI_COPY.seasonsSection.spring[language] },
                  { key: 'monsoon', label: UI_COPY.seasonsSection.monsoon[language] },
                  { key: 'autumn', label: UI_COPY.seasonsSection.autumn[language] },
                  { key: 'winter', label: UI_COPY.seasonsSection.winter[language] },
                ] as const).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={seasonFilter === tab.key}
                    onClick={() => setSeasonFilter(tab.key)}
                    className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium transition-colors ${
                      seasonFilter === tab.key
                        ? 'bg-[#163828] text-[#FAF8F3]'
                        : 'text-[#3C453E] hover:text-[#163828]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clean altitude note */}
            <p className="mt-6 border border-[#D6CBB8] bg-[#F2ECE1] px-5 py-3.5 text-sm leading-relaxed text-[#2C332D]">
              {UI_COPY.seasonsSection.disclaimer[language]}
            </p>

            {/* 12-Month Editorial Ledger */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredMonths.map((item) => (
                <div
                  key={item.monthIndex}
                  className="flex flex-col border-b border-[#D6CBB8] py-5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-xl font-medium text-[#163828]">
                      <span className="mr-2 font-sans text-xs tabular-nums text-[#555C54]">
                        {String(item.monthIndex).padStart(2, '0')}
                      </span>
                      {item.month[language]}
                    </h3>
                    <span className="shrink-0 whitespace-nowrap text-xs font-medium text-[#3A5A48]">
                      {item.seasonLabel[language]} · {suitabilityText(item.suitabilityLevel)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C332D]">
                    {item.conditions[language]}
                  </p>
                  <p className="mt-2.5 text-xs text-[#4B534C]">
                    <span className="font-medium text-[#1C221D]">
                      {UI_COPY.seasonsSection.recommendedLabel[language]}:
                    </span>{' '}
                    {item.recommendedPlaces[language]}
                  </p>
                  <p className="mt-1 text-xs italic text-[#555C54]">
                    {item.travelNote[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-[#D6CBB8] bg-[#F2ECE1]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-lg">
              <p className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#163828]">
                {UI_COPY.brand}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4B534C]">
                {UI_COPY.footer.note[language]}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#163828] pb-0.5 text-sm font-medium text-[#163828] transition-opacity hover:opacity-75"
            >
              <span>{UI_COPY.footer.backToTop[language]}</span>
              <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-8 border-t border-[#D6CBB8] pt-6 text-xs text-[#555C54]">
            {UI_COPY.footer.rights[language]}
          </div>
        </div>
      </footer>

      {/* Destination Guide Modal */}
      <DestinationModal
        destination={selectedDestination}
        language={language}
        onClose={() => setSelectedDestination(null)}
      />
    </div>
  );
}
