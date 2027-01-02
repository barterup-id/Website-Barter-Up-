'use client';

import {useEffect, useRef, useState, ReactNode, MouseEvent} from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
} from 'motion/react';
import {ChevronDown, ArrowUpRight} from 'lucide-react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FadeInUp({
  children,
  delay = 0,
  y = 14,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{opacity: 0, y}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.18}}
      transition={{duration: 0.38, delay, ease: EASE_OUT}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  to,
  suffix = '',
  duration = 0.85,
  className = '',
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, amount: 0.4});
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(to);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const totalMs = duration * 1000;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / totalMs, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(Math.round(eased * to));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function AnimatedBar({
  percent,
  trackClass,
  fillClass,
}: {
  percent: number;
  trackClass: string;
  fillClass: string;
}) {
  return (
    <div className={`w-full h-2 rounded-full overflow-hidden ${trackClass}`}>
      <motion.div
        initial={{scaleX: 0}}
        whileInView={{scaleX: 1}}
        viewport={{once: true, amount: 0.5}}
        transition={{duration: 0.72, delay: 0.12, ease: EASE_OUT}}
        style={{width: `${percent}%`, transformOrigin: 'left'}}
        className={`h-full rounded-full ${fillClass}`}
      />
    </div>
  );
}

export function AnimatedRatioDots({
  filled,
  total,
  filledClass,
  emptyClass,
  label,
  labelClass,
}: {
  filled: number;
  total: number;
  filledClass: string;
  emptyClass: string;
  label: string;
  labelClass: string;
}) {
  return (
    <div className="flex items-center gap-2.5" aria-hidden="true">
      {Array.from({length: total}).map((_, idx) => (
        <motion.span
          key={idx}
          initial={{scale: 0.5, opacity: 0}}
          whileInView={{scale: 1, opacity: 1}}
          viewport={{once: true, amount: 0.6}}
          transition={{duration: 0.28, delay: 0.12 + idx * 0.09, ease: EASE_OUT}}
          className={`w-6 h-6 rounded-full ${idx < filled ? filledClass : emptyClass}`}
        />
      ))}
      <span className={`text-xs font-bold ml-1 ${labelClass}`}>{label}</span>
    </div>
  );
}

export function AnimatedFaqItem({
  question,
  answer,
  defaultOpen = false,
}: {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl bg-white border border-[#6695fc]/25 shadow-sm overflow-hidden transition-colors hover:border-[#6695fc]/50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full p-5 flex items-center justify-between gap-4 text-left text-base md:text-lg font-bold text-[#0c48a4] cursor-pointer active:scale-[0.995] transition-transform"
      >
        <span>{question}</span>
        <motion.span
          animate={{rotate: open ? 180 : 0}}
          transition={{duration: 0.22, ease: EASE_OUT}}
          className="shrink-0 text-[#6695fc]"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{height: 0, opacity: 0}}
            animate={{height: 'auto', opacity: 1}}
            exit={{height: 0, opacity: 0}}
            transition={{duration: 0.24, ease: EASE_OUT}}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5">
              <p className="text-sm text-[#0c48a4]/80 pt-3 border-t border-[#6695fc]/15 leading-relaxed whitespace-pre-line">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{scaleX, transformOrigin: 'left'}}
      className="h-[2.5px] w-full bg-gradient-to-r from-[#6695fc] via-[#0c48a4] to-[#ff25af] pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function TiltPhotoCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, {stiffness: 240, damping: 24});
  const rotateY = useSpring(ry, {stiffness: 240, damping: 24});

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 7);
    rx.set(-py * 7);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        perspective: 900,
        rotateX: reduced ? 0 : rotateX,
        rotateY: reduced ? 0 : rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(102, 149, 252, 0.16)',
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const [pos, setPos] = useState({x: 0, y: 0, active: false});
  const reduced = useReducedMotion();

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({x: e.clientX - rect.left, y: e.clientY - rect.top, active: true});
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({...p, active: false}))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 72%)`,
        }}
      />
      <div className="relative z-10 flex flex-col justify-between h-full">{children}</div>
    </div>
  );
}

export function MagneticWrap({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, {stiffness: 320, damping: 22});
  const y = useSpring(my, {stiffness: 320, damping: 22});

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    mx.set(Math.max(-8, Math.min(8, dx)));
    my.set(Math.max(-6, Math.min(6, dy)));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{x: reduced ? 0 : x, y: reduced ? 0 : y}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CtaParallaxBanner({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const yPink = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const yYellow = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{y: reduced ? 0 : yPink}}
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#ff25af]/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        style={{y: reduced ? 0 : yYellow}}
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#f9fe8f]/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

export function CircleStampButton({
  href,
  label = 'Join the circle',
  imageSrc = '/images/cta-circle-event.jpg',
}: {
  href: string;
  label?: string;
  imageSrc?: string;
}) {
  const [origin, setOrigin] = useState({x: 50, y: 50});
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const reduced = useReducedMotion();

  const updateOrigin = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const handleEnter = (e: MouseEvent<HTMLAnchorElement>) => {
    updateOrigin(e);
    setHovered(true);
  };

  const handleLeave = (e: MouseEvent<HTMLAnchorElement>) => {
    updateOrigin(e);
    setHovered(false);
  };

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    updateOrigin(e);
    setClicked(true);
    setTimeout(() => setClicked(false), 650);
  };

  return (
    <div className="relative flex items-center justify-center shrink-0">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={handleClick}
        className="relative inline-flex items-center justify-center min-w-[260px] h-[76px] px-10 rounded-full bg-white text-[#0c48a4] border-2 border-white shadow-2xl overflow-hidden select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f9fe8f]"
      >
        {/* Idle Layer: White Background + Royal Blue Text */}
        <span className="relative z-10 inline-flex items-center gap-2.5 font-black text-sm uppercase tracking-widest text-[#0c48a4]">
          <span>{label}</span>
          <ArrowUpRight className="w-4 h-4" />
        </span>

        {/* Hover Reveal Layer: Event Photo + White Text clipped by Cursor-Origin Circle */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-full overflow-hidden"
          style={{
            clipPath: hovered || clicked
              ? `circle(155% at ${origin.x}px ${origin.y}px)`
              : `circle(0% at ${origin.x}px ${origin.y}px)`,
            transition: reduced
              ? 'none'
              : 'clip-path 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out"
            style={{
              objectPosition: 'center 55%',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
            }}
          />
          <span className="absolute inset-0 bg-[#0c48a4]/55" />
          <span className="relative z-10 inline-flex items-center gap-2.5 font-black text-sm uppercase tracking-widest text-white drop-shadow-sm">
            <span>{label}</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </span>
      </a>

      {/* Click Unclipped Radial Flood Ring */}
      <AnimatePresence>
        {clicked && !reduced && (
          <motion.span
            key="click-flood"
            aria-hidden="true"
            initial={{scale: 0.4, opacity: 0.85}}
            animate={{scale: 4.5, opacity: 0}}
            exit={{opacity: 0}}
            transition={{duration: 0.55, ease: EASE_OUT}}
            className="pointer-events-none absolute w-40 h-40 rounded-full bg-[#f9fe8f]/70 z-0"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
