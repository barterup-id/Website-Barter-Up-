'use client';

import {useEffect, useRef, useState, ReactNode} from 'react';
import {motion, AnimatePresence, useInView, useReducedMotion} from 'motion/react';
import {ChevronDown} from 'lucide-react';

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
              <p className="text-sm text-[#0c48a4]/80 pt-3 border-t border-[#6695fc]/15 leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
