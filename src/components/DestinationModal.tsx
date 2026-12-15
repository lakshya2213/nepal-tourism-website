import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, MapPin, Calendar, Mountain } from 'lucide-react';
import {
  UI_COPY,
  GUIDE_IMAGES,
  GUIDE_IMAGE_ALTS,
  type Destination,
  type Language,
} from '../data/nepalData';
import { DestinationVisual } from './DestinationVisual';

interface DestinationModalProps {
  destination: Destination | null;
  language: Language;
  onClose: () => void;
}

export function DestinationModal({ destination, language, onClose }: DestinationModalProps) {
  useEffect(() => {
    if (!destination) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [destination, onClose]);

  return (
    <AnimatePresence>
      {destination && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="destination-modal-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label={UI_COPY.detail.back[language]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[#11241A]/65 backdrop-blur-[2px]"
          />

          {/* Monograph Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden bg-[#FAF8F3] shadow-2xl"
          >
            {/* Top close bar */}
            <div className="flex items-center justify-between border-b border-[#D6CBB8] px-6 py-4 sm:px-8">
              <div className="flex items-center gap-2 text-xs text-[#555C54]">
                <span>{destination.provinceName[language]}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{destination.regionLabel[language]}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#1C221D] transition-colors hover:bg-[#E6DDD0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163828]"
                aria-label={UI_COPY.detail.back[language]}
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
                {/* Media column */}
                <div className="md:col-span-6">
                  <DestinationVisual
                    destination={destination}
                    language={language}
                    aspectClass="aspect-[4/3]"
                    imageOverrideUrl={GUIDE_IMAGES[destination.id]}
                    imageOverrideAlt={GUIDE_IMAGE_ALTS[destination.id]?.[language]}
                  />
                  <p className="mt-2.5 font-serif text-sm italic text-[#555C54]">
                    {destination.figureCaption[language]}
                  </p>
                </div>

                {/* Essential metadata column */}
                <div className="md:col-span-6">
                  <h2
                    id="destination-modal-title"
                    className="font-serif text-3xl font-medium tracking-tight text-[#163828] sm:text-4xl"
                  >
                    {destination.name[language]}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#555C54]">
                    {destination.shortTagline[language]}
                  </p>

                  <dl className="mt-6 divide-y divide-[#D6CBB8] border-y border-[#D6CBB8] text-sm">
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="flex items-center gap-2 text-[#555C54]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#163828]" strokeWidth={1.5} />
                        <span>{UI_COPY.detail.district[language]}</span>
                      </dt>
                      <dd className="text-right font-medium text-[#1C221D]">
                        {destination.districtOrArea[language]}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="flex items-center gap-2 text-[#555C54]">
                        <Calendar className="h-4 w-4 shrink-0 text-[#163828]" strokeWidth={1.5} />
                        <span>{UI_COPY.detail.bestTime[language]}</span>
                      </dt>
                      <dd className="text-right font-medium text-[#1C221D]">
                        {destination.bestTime[language]}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="flex items-center gap-2 text-[#555C54]">
                        <Mountain className="h-4 w-4 shrink-0 text-[#163828]" strokeWidth={1.5} />
                        <span>{UI_COPY.detail.elevation[language]}</span>
                      </dt>
                      <dd className="text-right font-medium tabular-nums text-[#1C221D]">
                        {destination.elevation}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Narrative sections */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#D6CBB8] pt-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h3 className="font-serif text-xl font-medium text-[#163828]">
                    {UI_COPY.detail.overview[language]}
                  </h3>
                  <p className="mt-2.5 max-w-prose text-[15px] leading-relaxed text-[#2C332D]">
                    {destination.description[language]}
                  </p>
                </div>
                <div className="space-y-6 md:col-span-5">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#163828]">
                      {UI_COPY.detail.food[language]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2C332D]">
                      {destination.localFood[language]}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#163828]">
                      {UI_COPY.detail.culture[language]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2C332D]">
                      {destination.culturalExperience[language]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CBB8] pt-6">
                <a
                  href={destination.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-[#163828] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#1E4A35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163828]"
                >
                  <span>{UI_COPY.detail.openMap[language]}</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={1.6} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="whitespace-nowrap border border-[#D6CBB8] px-5 py-2.5 text-sm font-medium text-[#1C221D] transition-colors hover:bg-[#F2ECE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163828]"
                >
                  {UI_COPY.detail.closeButton[language]}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
