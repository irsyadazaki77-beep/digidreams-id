import { useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DrinkVisualPalette } from '../../data/menu';

interface CraftCupVisualizerProps {
  itemId?: string;
  size?: 'regular' | 'large';
  temp: 'iced' | 'hot';
  sugarLevel?: 'normal-sugar' | 'less-sugar' | 'no-sugar';
  iceCubeCount: number;
  hasEspresso: boolean;
  hasOat: boolean;
  hasFoam: boolean;
  hasDrizzle: boolean;
  brewStage: 'idle' | 'brewing' | 'ready';
  swirlTick: number;
  palette: DrinkVisualPalette;
}

type BeverageKind = 'milk-coffee' | 'clear-coffee' | 'matcha' | 'tea' | 'soda';

function getBeverageKind(itemId?: string): BeverageKind {
  switch (itemId) {
    case 'matcha-signature':
      return 'matcha';
    case 'peach-splash':
    case 'mango-splash':
      return 'soda';
    case 'ice-tea':
      return 'tea';
    case 'americano-reserve':
    case 'midnight-code-blend':
    case 'americano-fruit':
      return 'clear-coffee';
    default:
      return 'milk-coffee';
  }
}

const ICE_SHARDS = [
  { x: 52, y: 112, rot: -18, scale: 1.02, bright: 0.95 },
  { x: 102, y: 106, rot: 21, scale: 0.94, bright: 0.92 },
  { x: 78, y: 136, rot: 9, scale: 1.08, bright: 0.78 },
  { x: 56, y: 164, rot: -26, scale: 0.92, bright: 0.65 },
  { x: 104, y: 160, rot: 16, scale: 0.96, bright: 0.62 },
  { x: 80, y: 186, rot: -10, scale: 0.88, bright: 0.52 },
];

const CONDENSATION_DROPS = [
  { cx: 43, cy: 102, rx: 1.6, ry: 2.3 },
  { cx: 54, cy: 124, rx: 2.2, ry: 3.1 },
  { cx: 48, cy: 148, rx: 1.5, ry: 2.0 },
  { cx: 61, cy: 172, rx: 2.0, ry: 3.6 },
  { cx: 74, cy: 118, rx: 1.4, ry: 1.8 },
  { cx: 112, cy: 112, rx: 1.9, ry: 2.6 },
  { cx: 126, cy: 134, rx: 2.3, ry: 3.2 },
  { cx: 119, cy: 156, rx: 1.4, ry: 2.1 },
  { cx: 131, cy: 178, rx: 1.8, ry: 2.8 },
  { cx: 94, cy: 144, rx: 1.5, ry: 2.0 },
  { cx: 67, cy: 196, rx: 1.7, ry: 2.2 },
  { cx: 108, cy: 194, rx: 2.1, ry: 2.9 },
];

const SODA_BUBBLES = [
  { cx: 58, cy: 186, r: 1.8, dur: 2.1, delay: 0.1 },
  { cx: 72, cy: 170, r: 1.4, dur: 1.7, delay: 0.5 },
  { cx: 88, cy: 196, r: 2.1, dur: 2.4, delay: 0.3 },
  { cx: 105, cy: 176, r: 1.5, dur: 1.9, delay: 0.8 },
  { cx: 118, cy: 190, r: 1.7, dur: 2.2, delay: 0.2 },
  { cx: 64, cy: 142, r: 1.3, dur: 1.6, delay: 1.0 },
  { cx: 96, cy: 152, r: 1.6, dur: 2.0, delay: 0.6 },
  { cx: 112, cy: 130, r: 1.4, dur: 1.8, delay: 0.4 },
];

export function CraftCupVisualizer({
  itemId = 'butterscotch-legit',
  size = 'regular',
  temp,
  sugarLevel = 'normal-sugar',
  iceCubeCount,
  hasEspresso,
  hasOat,
  hasFoam,
  hasDrizzle,
  brewStage,
  swirlTick,
  palette,
}: CraftCupVisualizerProps) {
  const uid = useId().replace(/:/g, '');
  const isIced = temp === 'iced';
  const kind = getBeverageKind(itemId);
  const liquidTopY = hasEspresso ? 72 : 82;

  const syrupStrength =
    sugarLevel === 'no-sugar' ? 0 : sugarLevel === 'less-sugar' ? 0.45 : 0.92;

  const milkHighlight = hasOat ? '#F2E3C9' : '#FAF3EA';
  const milkShadow = hasOat ? '#D6B991' : '#DFC9AE';

  return (
    <div className="relative h-52 sm:h-64 w-full flex flex-col items-center justify-end pb-2 select-none">
      {/* Studio Overhead Key-Light + Seamless Full-Width Radial Pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 50% 18%, rgba(255, 234, 200, 0.20) 0%, rgba(59, 130, 255, 0.08) 46%, transparent 78%)',
        }}
      />

      {/* Active Espresso Pouring Stream during Brewing State */}
      <AnimatePresence>
        {brewStage === 'brewing' && (
          <motion.div
            key="active-brew-stream"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-24 rounded-full bg-gradient-to-b from-[#C77D44] via-[#4A220E] to-transparent z-30 shadow-[0_0_12px_rgba(199,125,68,0.45)]"
          >
            <div className="w-0.5 h-full mx-auto bg-white/40 rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Vessel Stage (Coaster & Cup share unified perspective) */}
      <motion.div
        key={`vessel-${temp}-${itemId}`}
        initial={{ opacity: 0.45, scale: 0.94, y: 6 }}
        animate={
          brewStage === 'brewing'
            ? { opacity: 1, scale: 1, rotate: [-1.4, 1.4, -1, 1, 0], y: [0, -2, 0] }
            : swirlTick > 0
              ? { opacity: 1, scale: [1, 1.02, 1], rotate: [-1, 0.8, 0], y: 0 }
              : { opacity: 1, scale: 1, rotate: 0, y: 0 }
        }
        transition={
          brewStage === 'brewing'
            ? { repeat: Infinity, duration: 0.42 }
            : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
        }
        className={`relative z-20 flex items-center justify-center origin-bottom transition-transform duration-300 ${
          size === 'large' ? 'scale-[0.95] sm:scale-[1.06]' : 'scale-[0.87] sm:scale-100'
        }`}
      >
        {isIced ? (
          <svg
            viewBox="0 0 180 248"
            className="w-[174px] h-[238px] overflow-visible drop-shadow-[0_24px_30px_rgba(0,0,0,0.62)]"
            role="img"
            aria-label="Ilustrasi gelas minuman dingin"
          >
            <defs>
              {/* Tapered Specialty Iced Cup Mask with Rounded Thick Floor */}
              <clipPath id={`${uid}-iced-clip`}>
                <path d="M 33 48 L 147 48 L 130 212 Q 128 225 90 226 Q 52 225 50 212 Z" />
              </clipPath>

              {/* Clip strictly below liquid meniscus for straw refraction */}
              <clipPath id={`${uid}-submerged-clip`}>
                <rect x="25" y={liquidTopY} width="130" height="170" />
              </clipPath>

              {/* Walnut Coaster + Warm Glass Caustic Glow */}
              <linearGradient id={`${uid}-coaster`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6D472B" />
                <stop offset="55%" stopColor="#4A2D18" />
                <stop offset="100%" stopColor="#26150A" />
              </linearGradient>
              <radialGradient id={`${uid}-caustic`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={palette.topColor} stopOpacity="0.48" />
                <stop offset="55%" stopColor={palette.baseColor} stopOpacity="0.22" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>

              {/* Studio Glass Wall Cylindrical Shading */}
              <linearGradient id={`${uid}-glass-body`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                <stop offset="16%" stopColor="rgba(255,255,255,0.06)" />
                <stop offset="78%" stopColor="rgba(255,255,255,0.02)" />
                <stop offset="93%" stopColor="rgba(255,255,255,0.16)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
              </linearGradient>
              <linearGradient id={`${uid}-glass-sheen`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
                <stop offset="65%" stopColor="rgba(255,255,255,0.12)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
              </linearGradient>

              {/* Beverage Gradients (3D Radial/Horizontal + Depth) */}
              <linearGradient id={`${uid}-clear-brew`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#140905" />
                <stop offset="30%" stopColor={palette.baseColor} />
                <stop offset="52%" stopColor={palette.topColor} />
                <stop offset="76%" stopColor={palette.baseColor} />
                <stop offset="100%" stopColor="#0E0603" />
              </linearGradient>
              <linearGradient id={`${uid}-milk-cyl`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={milkShadow} />
                <stop offset="35%" stopColor={milkHighlight} />
                <stop offset="72%" stopColor={milkHighlight} />
                <stop offset="100%" stopColor={milkShadow} />
              </linearGradient>
              <linearGradient id={`${uid}-espresso-top`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#261006" />
                <stop offset="48%" stopColor={palette.baseColor} />
                <stop offset="100%" stopColor={palette.topColor} stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-matcha-top`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B5E20" />
                <stop offset="52%" stopColor="#43A047" />
                <stop offset="100%" stopColor="#81C784" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-syrup-pool`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C26A27" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#5C2409" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id={`${uid}-foam-grad`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="62%" stopColor="#F8EFE3" />
                <stop offset="100%" stopColor="#EAD8C0" />
              </linearGradient>
              <linearGradient id={`${uid}-straw-3d`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="38%" stopColor="#3B82FF" />
                <stop offset="62%" stopColor="#93C5FD" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id={`${uid}-ice-face`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.68)" />
                <stop offset="45%" stopColor="rgba(224,242,254,0.28)" />
                <stop offset="100%" stopColor="rgba(186,230,253,0.08)" />
              </linearGradient>

              {/* Soft organic marbling turbulence filter */}
              <filter id={`${uid}-marble-blur`} x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="2.6" />
              </filter>
            </defs>

            {/* 1. Walnut Wood Coaster Integrated Directly Under Cup Base */}
            <g transform="translate(90, 229)">
              <ellipse cx="0" cy="4" rx="58" ry="8.5" fill="rgba(0,0,0,0.52)" />
              <path
                d="M -56 0 A 56 8 0 0 0 56 0 L 56 5 A 56 8 0 0 1 -56 5 Z"
                fill="#29170B"
              />
              <ellipse
                cx="0"
                cy="0"
                rx="56"
                ry="8"
                fill={`url(#${uid}-coaster)`}
                stroke="rgba(220,175,130,0.34)"
                strokeWidth="1"
              />
              {/* Caustic light transmitted through beverage onto wood coaster */}
              <ellipse cx="0" cy="0" rx="44" ry="5.5" fill={`url(#${uid}-caustic)`} />
              {/* Cup base contact ambient occlusion shadow */}
              <ellipse cx="0" cy="-0.5" rx="37" ry="4.5" fill="rgba(0,0,0,0.55)" />
            </g>

            {/* 2. Straw Back Section (Above Cup Rim & Entering Top Aperture) */}
            <g clipPath={`url(#${uid}-iced-clip)`}>
              {/* Back wall cup interior frost */}
              <path
                d="M 33 48 L 147 48 L 130 212 Q 128 225 90 226 Q 52 225 50 212 Z"
                fill={`url(#${uid}-glass-body)`}
              />

              {/* Subtle back rim shadow */}
              <ellipse
                cx="90"
                cy="48"
                rx="57"
                ry="7"
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
            </g>

            {/* Upper Straw (Vivid above liquid meniscus) */}
            <motion.g
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <line
                x1="127"
                y1="9"
                x2="108"
                y2={liquidTopY + 3}
                stroke={`url(#${uid}-straw-3d)`}
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <line
                x1="126.2"
                y1="10"
                x2="108"
                y2={liquidTopY + 1}
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* 3. Beverage Strata, Swirling Marbling & Ice Inside Tapered Cup */}
            <g clipPath={`url(#${uid}-iced-clip)`}>
              {/* Base Beverage Rendering by Real Chemistry */}
              {kind === 'milk-coffee' || kind === 'matcha' ? (
                <>
                  {/* Silky Milk Lower-Mid Cushion */}
                  <motion.rect
                    x="24"
                    width="132"
                    fill={`url(#${uid}-milk-cyl)`}
                    animate={{ y: liquidTopY, height: 235 - liquidTopY }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  />

                  {/* Golden Syrup / Butterscotch / Gula Aren Pool at Curved Bottom (milk-coffee only) */}
                  {kind === 'milk-coffee' && syrupStrength > 0 && (
                    <motion.path
                      d="M 40 198 Q 68 206 90 199 T 140 196 L 140 232 L 40 232 Z"
                      fill={`url(#${uid}-syrup-pool)`}
                      animate={{ opacity: syrupStrength }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  {kind === 'matcha' && syrupStrength > 0 && (
                    <motion.path
                      d="M 40 202 Q 68 208 90 203 T 140 201 L 140 232 L 40 232 Z"
                      fill="#DCE7D5"
                      animate={{ opacity: syrupStrength * 0.55 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}

                  {/* Organic Espresso/Matcha Marbling Plumes Cascading into Milk */}
                  <motion.g
                    filter={`url(#${uid}-marble-blur)`}
                    animate={
                      swirlTick > 0
                        ? { y: [0, 3, 0], opacity: [0.85, 1, 0.88] }
                        : { y: 0, opacity: 0.88 }
                    }
                    transition={{ duration: 0.5 }}
                  >
                    <path
                      d={`M 28 ${liquidTopY - 2} H 152 V ${liquidTopY + 58} C 132 ${liquidTopY + 95}, 122 ${liquidTopY + 62}, 102 ${liquidTopY + 86} C 84 ${liquidTopY + 110}, 70 ${liquidTopY + 66}, 48 ${liquidTopY + 92} C 38 ${liquidTopY + 102}, 30 ${liquidTopY + 72}, 28 ${liquidTopY + 58} Z`}
                      fill={
                        kind === 'matcha'
                          ? `url(#${uid}-matcha-top)`
                          : `url(#${uid}-espresso-top)`
                      }
                    />
                    {/* Mid floating flavor swirl tendrils */}
                    <path
                      d={`M 48 ${liquidTopY + 42} Q 68 ${liquidTopY + 84} 84 ${liquidTopY + 64} T 118 ${liquidTopY + 88}`}
                      fill="none"
                      stroke={kind === 'matcha' ? '#2E7D32' : palette.baseColor}
                      strokeWidth={hasEspresso ? '11' : '8'}
                      strokeLinecap="round"
                      opacity="0.46"
                    />
                  </motion.g>

                  {/* Deep Roasted Crown when +Extra Espresso Shot */}
                  <AnimatePresence>
                    {hasEspresso && (
                      <motion.rect
                        key="extra-espresso-crown"
                        x="24"
                        y={liquidTopY}
                        width="132"
                        fill="#1D0B04"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 28, opacity: 0.78 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <>
                  {/* Translucent Optical Brew / Tea / Soda Core */}
                  <motion.rect
                    x="24"
                    width="132"
                    fill={`url(#${uid}-clear-brew)`}
                    animate={{ y: liquidTopY, height: 235 - liquidTopY }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Sunlit translucent inner amber radiance */}
                  <ellipse
                    cx="90"
                    cy={liquidTopY + 68}
                    rx="32"
                    ry="54"
                    fill={palette.topColor}
                    opacity={kind === 'soda' ? 0.45 : 0.28}
                    filter={`url(#${uid}-marble-blur)`}
                  />
                  {/* Oat cream swirl if added to tea/americano */}
                  <AnimatePresence>
                    {hasOat && (
                      <motion.path
                        key="oat-cloud"
                        d={`M 26 ${liquidTopY + 2} H 154 V ${liquidTopY + 62} Q 108 ${liquidTopY + 86} 76 ${liquidTopY + 68} T 26 ${liquidTopY + 64} Z`}
                        fill={`url(#${uid}-milk-cyl)`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        exit={{ opacity: 0 }}
                        filter={`url(#${uid}-marble-blur)`}
                      />
                    )}
                  </AnimatePresence>
                </>
              )}

              {/* Fizzy Rising Micro-Bubbles for Fruit Soda */}
              {kind === 'soda' &&
                SODA_BUBBLES.map((b, idx) => (
                  <motion.circle
                    key={`fizz-${idx}`}
                    cx={b.cx}
                    r={b.r}
                    fill="rgba(255,255,255,0.65)"
                    initial={{ cy: b.cy, opacity: 0.2 }}
                    animate={{ cy: [b.cy, liquidTopY + 12], opacity: [0.2, 0.78, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: b.dur,
                      delay: b.delay,
                      ease: 'easeOut',
                    }}
                  />
                ))}

              {/* Submerged Straw Half (Refracted & Visually Submerged Inside Drink) */}
              <g clipPath={`url(#${uid}-submerged-clip)`} opacity="0.34">
                <line
                  x1="110.5"
                  y1={liquidTopY - 2}
                  x2="96.5"
                  y2="168"
                  stroke={`url(#${uid}-straw-3d)`}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Liquid Surface 3D Elliptical Meniscus Ring */}
              <motion.ellipse
                cx="90"
                rx="54"
                ry="6"
                fill={
                  kind === 'matcha'
                    ? '#4CAF50'
                    : kind === 'soda'
                      ? palette.topColor
                      : '#4E2611'
                }
                fillOpacity="0.65"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="0.9"
                animate={{ cy: liquidTopY }}
                transition={{ duration: 0.36 }}
              />

              {/* Multi-Faceted Refracted Ice Prisms */}
              <AnimatePresence>
                {ICE_SHARDS.slice(0, iceCubeCount).map((cube, idx) => (
                  <motion.g
                    key={`ice-prism-${idx}`}
                    initial={{ y: -55, opacity: 0, scale: 0.75 }}
                    animate={{
                      y: [0, -2.5, 0],
                      rotate: [0, idx % 2 === 0 ? 1.5 : -1.5, 0],
                      opacity: cube.bright,
                      scale: 1,
                    }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{
                      y: { repeat: Infinity, duration: 2.6 + idx * 0.3, ease: 'easeInOut' },
                      rotate: { repeat: Infinity, duration: 3.2 + idx * 0.2, ease: 'easeInOut' },
                      opacity: { duration: 0.25 },
                    }}
                  >
                    <g
                      transform={`translate(${cube.x}, ${cube.y}) rotate(${cube.rot}) scale(${cube.scale})`}
                    >
                      {/* Main Translucent Frozen Cube Body */}
                      <path
                        d="M -11 -8 Q -11 -12 -6 -12 L 8 -11 Q 12 -11 12 -6 L 11 8 Q 11 12 6 12 L -7 11 Q -12 11 -12 6 Z"
                        fill={`url(#${uid}-ice-face)`}
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="0.85"
                      />
                      {/* Top Beveled Ice Facet */}
                      <path
                        d="M -9 -8 Q -7 -11 0 -10 L 9 -8 L 4 -3 L -8 -4 Z"
                        fill="rgba(255,255,255,0.42)"
                      />
                      {/* Inner Crystalline Fracture Glint */}
                      <path
                        d="M -6 -2 L 3 -1 M -5 4 L 0 7"
                        stroke="rgba(255,255,255,0.36)"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                      />
                    </g>
                  </motion.g>
                ))}
              </AnimatePresence>

              {/* Velvety Sea Salt Cream Foam Cap + Organic Drip Tongues */}
              <AnimatePresence>
                {hasFoam && (
                  <motion.g
                    key="velvet-foam-cap"
                    initial={{ y: -16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <path
                      d={`M 26 ${liquidTopY - 14} Q 90 ${liquidTopY - 21} 154 ${liquidTopY - 14} L 154 ${liquidTopY + 5} C 138 ${liquidTopY + 11}, 128 ${liquidTopY + 3}, 116 ${liquidTopY + 14} C 107 ${liquidTopY + 22}, 98 ${liquidTopY + 5}, 82 ${liquidTopY + 9} C 68 ${liquidTopY + 13}, 58 ${liquidTopY + 20}, 49 ${liquidTopY + 8} C 40 ${liquidTopY + 2}, 32 ${liquidTopY + 9}, 26 ${liquidTopY + 5} Z`}
                      fill={`url(#${uid}-foam-grad)`}
                    />
                    {/* Top Creamy Dome Highlight */}
                    <ellipse
                      cx="90"
                      cy={liquidTopY - 14}
                      rx="55"
                      ry="6.5"
                      fill="#FFFFFF"
                      fillOpacity="0.92"
                    />
                    {/* Subtle Sea Salt Crystal Flakes */}
                    <circle cx="68" cy={liquidTopY - 12} r="0.9" fill="#93C5FD" opacity="0.7" />
                    <circle cx="96" cy={liquidTopY - 15} r="1.1" fill="#E2E8F0" />
                    <circle cx="114" cy={liquidTopY - 11} r="0.85" fill="#93C5FD" opacity="0.65" />
                  </motion.g>
                )}
              </AnimatePresence>

              {/* Glossy Caramel / Gula Aren Wall Drips & Surface Lattice */}
              <AnimatePresence>
                {hasDrizzle && (
                  <motion.g
                    key="caramel-drizzle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {/* Surface criss-cross caramel ribbon */}
                    <motion.path
                      d={
                        hasFoam
                          ? `M 42 ${liquidTopY - 14} Q 60 ${liquidTopY - 6} 76 ${liquidTopY - 15} T 110 ${liquidTopY - 11} T 136 ${liquidTopY - 14}`
                          : `M 44 ${liquidTopY + 2} Q 62 ${liquidTopY + 11} 80 ${liquidTopY + 1} T 116 ${liquidTopY + 7} T 134 ${liquidTopY + 2}`
                      }
                      fill="none"
                      stroke="#92400E"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45 }}
                    />
                    {/* Viscous inner cup wall caramel drips */}
                    <motion.path
                      d={`M 42 ${liquidTopY + 2} C 43 ${liquidTopY + 28}, 49 ${liquidTopY + 34}, 47 ${liquidTopY + 52} M 136 ${liquidTopY + 4} C 134 ${liquidTopY + 26}, 129 ${liquidTopY + 38}, 130 ${liquidTopY + 48}`}
                      fill="none"
                      stroke="#B45309"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.92 }}
                      transition={{ duration: 0.55 }}
                    />
                  </motion.g>
                )}
              </AnimatePresence>

              {/* Active Pour Ripple Ring */}
              {brewStage === 'brewing' && (
                <motion.ellipse
                  cx="90"
                  cy={hasFoam ? liquidTopY - 13 : liquidTopY}
                  fill="none"
                  stroke="rgba(255,255,255,0.6)"
                  strokeWidth="1.4"
                  initial={{ rx: 6, ry: 1.5, opacity: 0.9 }}
                  animate={{ rx: [6, 32], ry: [1.5, 4.5], opacity: [0.9, 0] }}
                  transition={{ repeat: Infinity, duration: 0.55 }}
                />
              )}

              {/* Curvilinear Studio Specular Highlights & Thick Glass Bottom Refraction */}
              <path
                d="M 41 53 L 56 213 L 66 214 L 53 53 Z"
                fill={`url(#${uid}-glass-sheen)`}
              />
              <path
                d="M 135 53 L 122 213"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Thick solid clear glass foot catching beverage light */}
              <path
                d="M 52 214 Q 90 222 128 214 L 126 221 Q 90 229 54 221 Z"
                fill="rgba(255,255,255,0.22)"
              />
            </g>

            {/* 4. High-Contrast Silkscreen Roastery Cup Crest */}
            <g transform="translate(90, 174)" opacity="0.9">
              <text
                textAnchor="middle"
                fill={kind === 'milk-coffee' || kind === 'matcha' ? '#0B172E' : '#FFFFFF'}
                fontSize="8.5"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.6"
              >
                DIGIDREAMS
              </text>
              <text
                textAnchor="middle"
                y="9.5"
                fill={
                  kind === 'milk-coffee' || kind === 'matcha'
                    ? 'rgba(11, 23, 46, 0.72)'
                    : 'rgba(226, 236, 255, 0.78)'
                }
                fontSize="5.8"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.2"
              >
                {size === 'large' ? '16 OZ SPECIALTY' : '12 OZ SPECIALTY'}
              </text>
            </g>

            {/* 5. Outer Crisp Cup Silhouette & Double-Wall Rim Ellipse */}
            <path
              d="M 33 48 L 147 48 L 130 212 Q 128 225 90 226 Q 52 225 50 212 Z"
              fill="none"
              stroke="rgba(255,255,255,0.48)"
              strokeWidth="1.9"
            />
            <ellipse
              cx="90"
              cy="48"
              rx="57"
              ry="7"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="2"
            />

            {/* 6. Tactile 3D Exterior Dew Condensation Droplets */}
            <g aria-hidden="true">
              {CONDENSATION_DROPS.map((drop, i) => (
                <g key={`dew-${i}`}>
                  <ellipse
                    cx={drop.cx + 0.5}
                    cy={drop.cy + 0.7}
                    rx={drop.rx}
                    ry={drop.ry}
                    fill="rgba(6, 14, 30, 0.35)"
                  />
                  <ellipse
                    cx={drop.cx}
                    cy={drop.cy}
                    rx={drop.rx}
                    ry={drop.ry}
                    fill="rgba(255,255,255,0.28)"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="0.45"
                  />
                  <circle
                    cx={drop.cx - drop.rx * 0.32}
                    cy={drop.cy - drop.ry * 0.32}
                    r={Math.max(0.45, drop.rx * 0.35)}
                    fill="#FFFFFF"
                  />
                </g>
              ))}
            </g>

            {/* 7. Snap-Fit Clear Dome Lid on Order Confirm */}
            <AnimatePresence>
              {brewStage === 'ready' && (
                <motion.g
                  key="iced-lid-snap"
                  initial={{ y: -28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <path
                    d="M 30 47 C 35 16, 145 16, 150 47 Z"
                    fill="rgba(255,255,255,0.16)"
                    stroke="rgba(255,255,255,0.68)"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 48 42 Q 70 21 90 21"
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <ellipse
                    cx="90"
                    cy="21"
                    rx="11"
                    ry="2.5"
                    fill="rgba(255,255,255,0.2)"
                    stroke="rgba(255,255,255,0.65)"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="27"
                    y="44"
                    width="126"
                    height="6.5"
                    rx="3.2"
                    fill="rgba(22, 100, 254, 0.55)"
                    stroke="rgba(255,255,255,0.8)"
                    strokeWidth="1.3"
                  />
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
        ) : (
          /* Artisanal 3D Ceramic Latte Mug, Saucer, Crema Rosetta & Soft Blurred Steam */
          <svg
            viewBox="0 0 180 236"
            className="w-[174px] h-[228px] overflow-visible drop-shadow-[0_24px_30px_rgba(0,0,0,0.62)]"
            role="img"
            aria-label="Ilustrasi cangkir minuman hangat"
          >
            <defs>
              <linearGradient id={`${uid}-hot-porcelain`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1E3A6E" />
                <stop offset="28%" stopColor="#32599E" />
                <stop offset="68%" stopColor="#162B52" />
                <stop offset="100%" stopColor="#091429" />
              </linearGradient>
              <radialGradient id={`${uid}-hot-beverage`} cx="48%" cy="46%" r="54%">
                <stop offset="0%" stopColor={hasFoam ? '#FFFDF9' : palette.topColor} />
                <stop
                  offset="65%"
                  stopColor={kind === 'matcha' ? '#2E7D32' : palette.baseColor}
                />
                <stop offset="100%" stopColor="#1E0C04" />
              </radialGradient>
              <linearGradient id={`${uid}-saucer`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1B325E" />
                <stop offset="35%" stopColor="#2A4B88" />
                <stop offset="100%" stopColor="#0A152B" />
              </linearGradient>
              <filter id={`${uid}-steam-blur`} x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.6" />
              </filter>
            </defs>

            {/* Curling Wispy Steam Ribbons */}
            <g filter={`url(#${uid}-steam-blur)`}>
              {[66, 90, 114].map((cx, i) => (
                <motion.path
                  key={cx}
                  d={`M ${cx} 68 Q ${cx - 10} 46 ${cx + 4} 28 T ${cx - 2} 4`}
                  fill="none"
                  stroke="rgba(255,255,255,0.48)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  animate={{ y: [0, -12], opacity: [0.08, 0.72, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.3,
                    delay: i * 0.5,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </g>

            {/* Ceramic Saucer & Base Shadow */}
            <ellipse cx="90" cy="218" rx="68" ry="11" fill="rgba(0,0,0,0.48)" />
            <ellipse
              cx="90"
              cy="212"
              rx="66"
              ry="11"
              fill={`url(#${uid}-saucer)`}
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.4"
            />
            <ellipse
              cx="90"
              cy="211"
              rx="45"
              ry="6.5"
              fill="rgba(0,0,0,0.35)"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.8"
            />

            {/* Sculpted Ceramic Handle with Inner Glaze Shadow */}
            <path
              d="M 134 100 C 168 98 168 168 128 168"
              fill="none"
              stroke="#0F1F3E"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 134 100 C 168 98 168 168 128 168"
              fill="none"
              stroke="#2C4F8D"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <path
              d="M 140 101 C 161 102 162 150 136 164"
              fill="none"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Artisanal Tulip-Tapered Porcelain Cup Body */}
            <path
              d="M 38 82 L 142 82 C 141 158 130 212 90 212 C 50 212 39 158 38 82 Z"
              fill={`url(#${uid}-hot-porcelain)`}
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.8"
            />
            {/* Porcelain Specular Glaze Reflection */}
            <path
              d="M 48 92 C 49 148 54 186 72 204"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Double-Rim Top Porcelain Cup */}
            <ellipse
              cx="90"
              cy="82"
              rx="52"
              ry="13.5"
              fill="#F8FAFC"
              fillOpacity="0.18"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="2.2"
            />
            <ellipse cx="90" cy="83.5" rx="46.5" ry="10.5" fill={`url(#${uid}-hot-beverage)`} />

            {/* Intricate Latte Art Tulip / Rosetta Crown */}
            {(hasFoam || hasOat || kind === 'milk-coffee' || kind === 'matcha') && (
              <g opacity="0.95">
                <path
                  d="M 72 82.5 Q 90 76.5 108 82.5 Q 90 89 72 82.5 Z"
                  fill={hasFoam ? '#FFFDF9' : '#F6ECE0'}
                />
                <path
                  d="M 78 85.5 Q 90 81 102 85.5 Q 90 91.5 78 85.5 Z"
                  fill={hasFoam ? '#FFFDF9' : '#EFE1CE'}
                />
                <path
                  d="M 90 77.5 L 90 91"
                  stroke={kind === 'matcha' ? '#1E5E2F' : '#6D3413'}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Hot Drink Caramel Drizzle Lattice */}
            {hasDrizzle && (
              <path
                d="M 60 82 Q 70 79 80 83 T 100 81 T 120 83"
                fill="none"
                stroke="#92400E"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.88"
              />
            )}

            {/* Cup Front Embossed Monogram */}
            <g transform="translate(90, 152)" opacity="0.88">
              <text
                textAnchor="middle"
                fill="#E2ECFF"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.6"
              >
                DIGIDREAMS
              </text>
              <text
                textAnchor="middle"
                y="9.5"
                fill="#9FB3D4"
                fontSize="5.8"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.2"
              >
                {size === 'large' ? '16 OZ PORCELAIN' : '12 OZ PORCELAIN'}
              </text>
            </g>
          </svg>
        )}
      </motion.div>
    </div>
  );
}
