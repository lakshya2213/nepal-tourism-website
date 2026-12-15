import { useState } from 'react';
import { Mountain } from 'lucide-react';
import type { Destination, Language } from '../data/nepalData';

interface DestinationVisualProps {
  destination: Destination;
  language: Language;
  aspectClass?: string;
  className?: string;
  imageOverrideUrl?: string;
  imageOverrideAlt?: string;
}

function LumbiniArchivalPlate({ language }: { language: Language }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#ECE5D8] text-[#163828]">
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lumbiniSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5F0E6" />
            <stop offset="65%" stopColor="#E9E0D1" />
            <stop offset="100%" stopColor="#DDD2BE" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#lumbiniSky)" />

        {/* Subtle geometric sun halo behind the sacred site */}
        <circle cx="400" cy="240" r="155" fill="#163828" fillOpacity="0.04" />
        <circle cx="400" cy="240" r="115" fill="none" stroke="#163828" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="400" cy="240" r="78" fill="none" stroke="#163828" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 6" />

        {/* Distant Terai horizon */}
        <line x1="60" y1="408" x2="740" y2="408" stroke="#163828" strokeOpacity="0.28" strokeWidth="1" />

        {/* Maya Devi Temple silhouette — clean architectural elevation */}
        <g stroke="#163828" fill="none" strokeWidth="1.5">
          <rect x="265" y="328" width="270" height="80" fill="#FAF7F0" fillOpacity="0.85" />
          <rect x="285" y="314" width="230" height="14" fill="#E3D9C7" />
          <rect x="335" y="294" width="130" height="20" fill="#FAF7F0" />
          <path d="M362 294 L400 248 L438 294 Z" fill="#163828" fillOpacity="0.9" />
          <line x1="400" y1="224" x2="400" y2="248" strokeWidth="1.5" />
          <circle cx="400" cy="220" r="4" fill="#163828" />
          {/* Temple entrance arches */}
          <path d="M312 408 V360 Q312 346 326 346 Q340 346 340 360 V408" />
          <path d="M380 408 V352 Q380 338 400 338 Q420 338 420 352 V408" fill="#163828" fillOpacity="0.08" />
          <path d="M460 408 V360 Q460 346 474 346 Q488 346 488 360 V408" />
        </g>

        {/* Historic Ashoka Pillar (249 BCE) */}
        <g stroke="#163828" fill="#EFE8DB" strokeWidth="1.4">
          <rect x="195" y="242" width="18" height="166" />
          <rect x="188" y="394" width="32" height="14" fill="#DFD5C2" />
          <path d="M192 242 H216 L212 232 H196 Z" fill="#163828" fillOpacity="0.82" />
        </g>

        {/* Delicate Bodhi leaves framing upper right */}
        <g stroke="#163828" strokeOpacity="0.22" fill="#163828" fillOpacity="0.06" strokeWidth="1">
          <path d="M645 120 C675 135 685 165 655 190 C625 165 620 138 645 120 Z" />
          <path d="M685 165 C715 170 725 200 695 220 C672 200 668 175 685 165 Z" />
          <path d="M605 155 C625 172 628 198 602 214 C582 195 582 170 605 155 Z" />
          <path d="M645 190 Q645 235 645 280" fill="none" strokeOpacity="0.18" />
        </g>

        {/* Puskarini Sacred Pond reflections */}
        <g stroke="#163828" strokeOpacity="0.2" fill="none" strokeWidth="1">
          <line x1="210" y1="440" x2="590" y2="440" />
          <line x1="255" y1="462" x2="545" y2="462" />
          <line x1="305" y1="484" x2="495" y2="484" />
          <line x1="345" y1="506" x2="455" y2="506" />
        </g>

        {/* Minimalist archival framing */}
        <rect x="28" y="28" width="744" height="544" fill="none" stroke="#163828" strokeOpacity="0.18" strokeWidth="1" />
        <text x="56" y="64" fontFamily="DM Sans, sans-serif" fontSize="13" letterSpacing="2.5" fill="#163828" fillOpacity="0.72">
          {language === 'en' ? '27.4698° N · 83.2757° E' : '२७.४६९८° उ · ८३.२७५७° पू'}
        </text>
        <text x="56" y="544" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontSize="20" fill="#163828" fillOpacity="0.82">
          {language === 'en'
            ? 'Maya Devi Temple & Ashoka Pillar — Rupandehi District'
            : 'मायादेवी मन्दिर र अशोक स्तम्भ — रूपन्देही जिल्ला'}
        </text>
      </svg>
    </div>
  );
}

function KhaptadArchivalPlate({ language }: { language: Language }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1D3E2E] text-[#FAF8F3]">
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="khaptadSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#163225" />
            <stop offset="55%" stopColor="#234B38" />
            <stop offset="100%" stopColor="#2F5D46" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#khaptadSky)" />

        {/* Subtle topographic contour lines */}
        <g fill="none" stroke="#FAF8F3" strokeOpacity="0.1" strokeWidth="1">
          <path d="M-20 190 Q180 120 390 175 T820 155" />
          <path d="M-20 225 Q210 155 420 210 T820 185" />
          <path d="M-20 265 Q230 195 450 245 T820 220" />
        </g>

        {/* Distant far-western Himalayan ridge silhouette */}
        <path
          d="M0 315 L95 250 L175 282 L285 215 L370 262 L475 228 L575 274 L675 218 L800 290 L800 600 L0 600 Z"
          fill="#EAE3D5"
          fillOpacity="0.12"
        />

        {/* Rolling Khaptad Patan (alpine grassland meadows) */}
        <path
          d="M0 365 Q190 315 390 355 T800 330 L800 600 L0 600 Z"
          fill="#35664C"
          fillOpacity="0.65"
        />
        <path
          d="M0 410 Q240 355 490 405 T800 385 L800 600 L0 600 Z"
          fill="#244B37"
        />
        <path
          d="M0 465 Q280 415 560 460 T800 445 L800 600 L0 600 Z"
          fill="#183627"
        />

        {/* Winding meadow path */}
        <path
          d="M360 600 C375 530 430 500 415 445 C405 408 465 385 495 362"
          fill="none"
          stroke="#EBE2D2"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeDasharray="4 6"
        />

        {/* Conifer pine silhouettes along left ridge */}
        <g fill="#122B1E" fillOpacity="0.88">
          <polygon points="105,342 88,395 122,395" />
          <polygon points="105,322 92,368 118,368" />
          <polygon points="145,358 130,404 160,404" />
          <polygon points="145,340 134,378 156,378" />
          <polygon points="650,335 634,388 666,388" />
          <polygon points="688,348 674,394 702,394" />
        </g>

        {/* Minimalist archival framing */}
        <rect x="28" y="28" width="744" height="544" fill="none" stroke="#FAF8F3" strokeOpacity="0.22" strokeWidth="1" />
        <text x="56" y="64" fontFamily="DM Sans, sans-serif" fontSize="13" letterSpacing="2.5" fill="#EBE2D2" fillOpacity="0.85">
          {language === 'en' ? 'BAJHANG · BAJURA · ACHHAM · DOTI' : 'बझाङ · बाजुरा · अछाम · डोटी'}
        </text>
        <text x="56" y="544" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontSize="20" fill="#FAF8F3" fillOpacity="0.9">
          {language === 'en'
            ? 'Rolling Grasslands & Forests — 1,400 to 3,300 m'
            : 'पाटन र वनक्षेत्र — १,४०० देखि ३,३०० मिटर'}
        </text>
      </svg>
    </div>
  );
}

export function DestinationVisual({
  destination,
  language,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imageOverrideUrl,
  imageOverrideAlt,
}: DestinationVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageOverrideUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#E6DDD0] ${aspectClass} ${className}`}>
        <img
          src={imageOverrideUrl}
          alt={imageOverrideAlt ?? destination.imageAlt[language]}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (destination.plateType === 'lumbini') {
    return (
      <div className={`relative overflow-hidden bg-[#ECE5D8] ${aspectClass} ${className}`}>
        <LumbiniArchivalPlate language={language} />
      </div>
    );
  }

  if (destination.plateType === 'khaptad') {
    return (
      <div className={`relative overflow-hidden bg-[#1D3E2E] ${aspectClass} ${className}`}>
        <KhaptadArchivalPlate language={language} />
      </div>
    );
  }

  if (!destination.imageUrl || imgError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#234937] to-[#163828] p-6 text-center text-[#FAF8F3] ${aspectClass} ${className}`}
      >
        <Mountain className="mb-3 h-8 w-8 opacity-75" strokeWidth={1.4} />
        <p className="font-serif text-xl">{destination.name[language]}</p>
        <p className="mt-1 text-xs text-[#E6DDD0]/80">{destination.districtOrArea[language]}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E6DDD0] ${aspectClass} ${className}`}>
      <img
        src={destination.imageUrl}
        alt={destination.imageAlt[language]}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
