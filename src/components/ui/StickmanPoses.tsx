/**
 * Consistent Digidreams Stickman mascot poses across the landing page
 * (same white head, Electric Blue knit beanie + pom-pom, blue scarf, and crisp stroke).
 */

export function StickmanBarista({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-hidden="true">
      {/* Body */}
      <line x1="48" y1="54" x2="48" y2="92" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M48 90 L38 104 M48 90 L58 104" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      {/* Arms holding coffee tray */}
      <path d="M48 64 L70 66 L80 60" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 64 L32 72" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      {/* Mini Iced Coffee Cup */}
      <path d="M74 44 L88 44 L85 60 L77 60 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="81" y1="36" x2="81" y2="44" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      {/* Scarf */}
      <path d="M39 52 C46 56 54 56 58 51 C54 58 43 59 37 55 Z" fill="#1664FE" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Head + Blue Beanie */}
      <circle cx="48" cy="36" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
      <path d="M33 33 C33 22 40 16 49 17 C57 18 62 24 62 31 C53 29 42 30 33 33 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="47" cy="14" r="4" fill="#1664FE" stroke="#0F172A" strokeWidth="2.2" />
      {/* Eyes + Smile */}
      <circle cx="45" cy="36" r="1.8" fill="#0F172A" />
      <circle cx="53" cy="36" r="1.8" fill="#0F172A" />
      <path d="M45 42 Q49 46 54 42" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StickmanConfused({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden="true">
      {/* Ground line */}
      <line x1="16" y1="100" x2="104" y2="100" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" opacity="0.25" />
      {/* Body + Legs */}
      <line x1="56" y1="54" x2="56" y2="82" stroke="#0F172A" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M56 80 L45 99 M56 80 L67 99" fill="none" stroke="#0F172A" strokeWidth="3.4" strokeLinecap="round" />
      {/* Left arm scratching head */}
      <path d="M56 62 L36 52 L42 34" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Right arm holding empty cup */}
      <path d="M56 62 L76 70" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M74 62 L88 62 L85 77 L77 77 Z" fill="#EAF1FF" stroke="#0F172A" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Question mark */}
      <text x="80" y="34" fill="#1664FE" fontSize="22" fontWeight="800" fontFamily="sans-serif">?</text>
      {/* Scarf */}
      <path d="M46 52 C53 56 62 56 66 51 C62 58 50 59 44 55 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2" />
      {/* Head + Beanie */}
      <circle cx="56" cy="36" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <path d="M41 33 C41 22 48 16 57 17 C65 18 70 24 70 31 C61 29 50 30 41 33 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="55" cy="14" r="4" fill="#1664FE" stroke="#0F172A" strokeWidth="2.4" />
      {/* Confused expression */}
      <circle cx="52" cy="36" r="1.8" fill="#0F172A" />
      <circle cx="61" cy="36" r="1.8" fill="#0F172A" />
      <path d="M52 44 Q56 41 61 44" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StickmanPeek({ className = 'h-12 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      {/* Peeking Head + Beanie */}
      <g className="stickman-bob">
        <circle cx="60" cy="40" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.2" />
        <path d="M42 36 C42 23 51 16 61 17 C71 18 77 25 78 34 C66 31 53 32 42 36 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M40 35 C52 30 67 29 79 34 C80 37 78 39 75 39 C64 36 52 36 43 40 C40 40 39 38 40 35 Z" fill="#1664FE" stroke="#0F172A" strokeWidth="2.4" />
        <circle cx="59" cy="13" r="4.6" fill="#1664FE" stroke="#0F172A" strokeWidth="2.6" />
        {/* Eyes looking down at table details */}
        <circle cx="54" cy="42" r="2.1" fill="#0F172A" />
        <circle cx="66" cy="42" r="2.1" fill="#0F172A" />
        <path d="M56 48 Q60 51 64 48" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Two little hands gripping the top border of the panel */}
      <circle cx="30" cy="54" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
      <circle cx="90" cy="54" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
    </svg>
  );
}

export function StickmanVip({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-hidden="true">
      {/* Body */}
      <line x1="54" y1="54" x2="54" y2="90" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M54 88 L43 103 M54 88 L65 103" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      {/* Right arm thumbs up / holding VIP badge */}
      <g className="stickman-wave-arm">
        <path d="M54 64 L78 54 L84 42" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="78" y="28" width="18" height="13" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
        <line x1="82" y1="34.5" x2="92" y2="34.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Left arm on hip */}
      <path d="M54 64 L36 72 L42 82" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Scarf */}
      <path d="M44 52 C51 56 60 56 64 51 C60 58 48 59 42 55 Z" fill="#1664FE" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Head + Beanie */}
      <circle cx="54" cy="36" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />
      <path d="M39 32 C39 21 46 15 55 16 C63 17 68 23 68 30 C59 28 48 29 39 32 Z" fill="#1664FE" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="53" cy="13" r="4" fill="#1664FE" stroke="#FFFFFF" strokeWidth="1.8" />
      {/* Cool Volt Sunglasses */}
      <rect x="43" y="32" width="9" height="6" rx="1.8" fill="#0A0F1E" stroke="#FACC15" strokeWidth="1.8" />
      <rect x="55" y="32" width="9" height="6" rx="1.8" fill="#0A0F1E" stroke="#FACC15" strokeWidth="1.8" />
      <line x1="52" y1="35" x2="55" y2="35" stroke="#FACC15" strokeWidth="1.8" />
      <path d="M49 43 Q54 47 59 43" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StickmanWave({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-hidden="true">
      {/* Body */}
      <line x1="52" y1="54" x2="52" y2="90" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M52 88 L41 103 M52 88 L63 103" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      {/* Waving Arm (Mailchimp high-five energy) */}
      <g className="stickman-wave-arm">
        <path d="M52 64 L74 48 L84 32" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Motion lines */}
        <path d="M90 26 C94 30 94 36 90 40" fill="none" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Other arm holding mini coffee */}
      <path d="M52 64 L32 72" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M22 64 L34 64 L32 77 L24 77 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Scarf */}
      <path d="M42 52 C49 56 58 56 62 51 C58 58 46 59 40 55 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
      {/* Head + Beanie */}
      <circle cx="52" cy="36" r="15" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
      <path d="M37 32 C37 21 44 15 53 16 C61 17 66 23 66 30 C57 28 46 29 37 32 Z" fill="#0A0F1E" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="51" cy="13" r="4" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
      {/* Happy Eyes + Big Smile */}
      <circle cx="48" cy="36" r="1.9" fill="#0F172A" />
      <circle cx="57" cy="36" r="1.9" fill="#0F172A" />
      <path d="M47 42 Q52.5 47 58 42" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
