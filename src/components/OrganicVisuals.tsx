import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import type { ThemeMode } from '../utils/portfolioLogic';

interface HeroSculptureProps {
  theme: ThemeMode;
}

export function HeroSculpture({ theme }: HeroSculptureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });

  const translateY = useTransform(smoothProgress, [0, 1], [0, 48]);
  const rotate = useTransform(smoothProgress, [0, 1], [0, 6]);
  const innerShiftY = useTransform(smoothProgress, [0, 1], [0, -24]);

  const isDark = theme === 'dark';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full aspect-[5/4] max-w-[540px] mx-auto lg:ml-auto lg:mr-0 select-none pointer-events-none"
    >
      <motion.div
        style={{ y: translateY, rotate }}
        className="w-full h-full will-change-transform animate-organic-float"
      >
        <svg
          viewBox="0 0 600 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          <defs>
            {/* Alabaster Light Glass Gradients */}
            <radialGradient id="alabasterGlow" cx="46%" cy="44%" r="54%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#DCE6F5" stopOpacity="0.72" />
              <stop offset="82%" stopColor="#B8CAE3" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#8CA7CE" stopOpacity="0.16" />
            </radialGradient>

            <linearGradient id="alabasterRim" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#9DB5D6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.28" />
            </linearGradient>

            <linearGradient id="alabasterContour" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#5D7496" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.08" />
            </linearGradient>

            {/* Obsidian Dark Draped Silk Gradients */}
            <linearGradient id="obsidianSilkPrimary" x1="6%" y1="84%" x2="94%" y2="16%">
              <stop offset="0%" stopColor="#0B0D10" stopOpacity="0" />
              <stop offset="18%" stopColor="#2A364B" stopOpacity="0.52" />
              <stop offset="48%" stopColor="#8CA7CE" stopOpacity="0.82" />
              <stop offset="68%" stopColor="#DCE8FA" stopOpacity="0.90" />
              <stop offset="86%" stopColor="#6685B6" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0B0D10" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="obsidianSilkVeil" x1="12%" y1="78%" x2="88%" y2="22%">
              <stop offset="0%" stopColor="#0B0D10" stopOpacity="0" />
              <stop offset="28%" stopColor="#7DA8E8" stopOpacity="0.30" />
              <stop offset="62%" stopColor="#EDF3FC" stopOpacity="0.58" />
              <stop offset="88%" stopColor="#2A3954" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0B0D10" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="obsidianContour" x1="4%" y1="90%" x2="96%" y2="10%">
              <stop offset="0%" stopColor="#7DA8E8" stopOpacity="0" />
              <stop offset="24%" stopColor="#9ABCEB" stopOpacity="0.28" />
              <stop offset="56%" stopColor="#E6F0FF" stopOpacity="0.50" />
              <stop offset="82%" stopColor="#7DA8E8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7DA8E8" stopOpacity="0" />
            </linearGradient>

            <filter id="softOrganicBlur" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="24" />
            </filter>

            <filter id="delicateDrop" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow
                dx="0"
                dy="18"
                stdDeviation="22"
                floodColor={isDark ? '#7DA8E8' : '#3B5784'}
                floodOpacity={isDark ? '0.12' : '0.14'}
              />
            </filter>
          </defs>

          {/* Ambient Organic Wash */}
          <ellipse
            cx="320"
            cy="250"
            rx="210"
            ry="150"
            fill={isDark ? '#1D2D48' : '#D9E4F4'}
            fillOpacity={isDark ? '0.32' : '0.52'}
            filter="url(#softOrganicBlur)"
          />

          {/* Light Mode: Alabaster Sculptural Topographic Glass Form */}
          <g
            className="transition-opacity duration-700 ease-out"
            style={{ opacity: isDark ? 0 : 1 }}
          >
            <path
              d="M148 148C186 78 260 112 316 118C378 125 430 56 492 92C554 128 564 218 522 288C480 358 432 426 356 408C294 393 266 336 206 338C136 340 82 292 84 226C86 184 114 210 148 148Z"
              fill="url(#alabasterGlow)"
              stroke="url(#alabasterRim)"
              strokeWidth="1.4"
              filter="url(#delicateDrop)"
            />

            {/* Soft inner glass sheen */}
            <path
              d="M178 164C210 112 270 138 320 144C372 150 418 96 468 124C518 152 524 224 490 278C456 332 416 382 354 368C302 356 276 308 224 310C166 312 124 274 126 222C128 188 152 206 178 164Z"
              fill="#FFFFFF"
              fillOpacity="0.28"
            />

            {/* Topographic contour rings */}
            <motion.g
              style={{ y: innerShiftY }}
              stroke="url(#alabasterContour)"
              strokeWidth="1.05"
              fill="none"
            >
              <path d="M168 158C202 100 268 130 318 136C374 142 422 82 478 114C532 146 538 222 500 282C462 342 420 398 354 382C298 368 272 318 218 320C156 322 108 280 110 224C112 186 138 208 168 158Z" />
              <path d="M192 174C222 126 278 150 322 155C370 160 412 110 460 138C506 164 510 228 478 278C446 328 410 370 354 356C306 344 282 302 236 304C184 306 144 272 146 226C148 196 168 212 192 174Z" />
              <path d="M218 190C244 152 290 170 326 174C366 178 400 138 440 160C478 182 480 234 454 274C428 314 398 346 352 334C312 324 292 290 254 292C210 294 178 266 180 230C182 206 198 218 218 190Z" />
              <path d="M248 208C268 178 304 192 332 195C362 198 388 168 418 186C446 202 448 240 428 270C408 300 384 322 350 314C320 306 304 280 274 282C240 284 216 262 218 234C220 218 232 228 248 208Z" />
              <path d="M278 226C292 206 318 216 338 218C358 220 376 200 396 212C414 222 416 248 402 266C388 284 372 298 348 292C328 286 316 270 296 272C272 274 256 258 258 240C260 228 268 236 278 226Z" />
            </motion.g>
          </g>

          {/* Dark Mode: Obsidian Draped Liquid Silk Ribbon (smoothly tapered & dissolved) */}
          <g
            className="transition-opacity duration-700 ease-out"
            style={{ opacity: isDark ? 1 : 0 }}
          >
            <path
              d="M52 388C114 310 184 272 256 238C324 206 364 148 424 92C466 52 518 48 552 80C584 110 568 166 524 206C468 258 430 320 364 366C296 414 214 434 128 426C86 422 36 408 52 388Z"
              fill="url(#obsidianSilkPrimary)"
              filter="url(#delicateDrop)"
            />

            <path
              d="M104 388C166 322 232 284 300 250C362 218 402 162 456 112C488 82 526 84 540 108C556 134 534 176 496 212C446 260 408 318 344 358C280 398 206 412 132 406C106 404 90 402 104 388Z"
              fill="url(#obsidianSilkVeil)"
            />

            <motion.g
              style={{ y: innerShiftY }}
              stroke="url(#obsidianContour)"
              strokeWidth="1.15"
              fill="none"
            >
              <path d="M68 386C136 312 204 274 276 240C342 208 384 152 442 98C478 66 518 66 544 88" />
              <path d="M110 396C178 330 244 292 312 258C374 226 416 172 470 120C500 92 532 94 548 118" />
              <path d="M158 404C224 348 286 312 348 276C404 244 446 196 494 148C518 124 540 124 550 144" />
              <path d="M214 406C274 362 330 330 384 296C434 264 472 222 514 178" />
            </motion.g>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}

interface OrganicWaveDividerProps {
  variant?: 'gentle' | 'flowing' | 'reverse';
  className?: string;
}

export function OrganicWaveDivider({
  variant = 'gentle',
  className = '',
}: OrganicWaveDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const shiftX = useTransform(
    scrollYProgress,
    [0, 1],
    variant === 'reverse' ? [26, -26] : [-26, 26]
  );

  const paths: Record<'gentle' | 'flowing' | 'reverse', { main: string; echo: string }> = {
    gentle: {
      main: 'M-60 44 C 240 6, 520 78, 840 42 C 1120 10, 1320 62, 1520 26',
      echo: 'M-60 52 C 260 20, 540 84, 860 48 C 1140 18, 1340 68, 1520 34',
    },
    flowing: {
      main: 'M-60 28 C 280 74, 600 4, 940 46 C 1180 74, 1360 18, 1520 40',
      echo: 'M-60 36 C 300 82, 620 14, 960 54 C 1200 82, 1380 26, 1520 48',
    },
    reverse: {
      main: 'M-60 56 C 260 14, 560 72, 900 30 C 1160 0, 1340 58, 1520 32',
      echo: 'M-60 64 C 280 22, 580 78, 920 38 C 1180 8, 1360 64, 1520 40',
    },
  };

  const selected = paths[variant];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`w-full overflow-hidden py-4 select-none pointer-events-none ${className}`}
    >
      <motion.svg
        style={{ x: shiftX }}
        viewBox="0 0 1440 88"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[106%] -ml-[3%] h-14 sm:h-20 will-change-transform"
      >
        <path
          d={selected.main}
          className="stroke-[#11151C]/14 dark:stroke-[#F3F5F8]/14"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={selected.echo}
          className="stroke-[#1E40AF]/14 dark:stroke-[#7DA8E8]/18"
          strokeWidth="0.75"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
    </div>
  );
}

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50 bg-[#1E40AF]/65 dark:bg-[#7DA8E8]/75 pointer-events-none"
    />
  );
}
