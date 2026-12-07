'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';

/* Soft blue light that follows the mouse across the whole page */
export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
        el.style.opacity = '1';
      });
    };
    const leave = () => (el.style.opacity = '0');
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

/* Fade + slide in when scrolled into view */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/* Number that counts up once it is on screen */
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className="counter">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* Card that tilts toward the cursor with a spotlight under it */
export function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}

/* Before/after bars that grow when scrolled into view */
export function CompareBars({ before, after, unit, indexed, good }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const max = Math.max(before, after) * 1.08;
  const fmt = (v) => (indexed ? v : `${v}${unit}`);
  const rows = [
    { label: 'Before', v: before, cls: 'bar before' },
    { label: 'After', v: after, cls: `bar after ${good}` },
  ];
  return (
    <div className="bars" ref={ref}>
      {rows.map((r, i) => (
        <div className="bar-row" key={r.label}>
          <span className="bar-label">{r.label}</span>
          <div className="bar-track">
            <motion.div
              className={r.cls}
              initial={{ width: 0 }}
              animate={{ width: inView ? `${(r.v / max) * 100}%` : 0 }}
              transition={{ duration: 1.2, delay: 0.15 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="bar-val">{fmt(r.v)}</span>
        </div>
      ))}
      {indexed && <p className="bar-note">Indexed: starting level = 100</p>}
    </div>
  );
}

/* Tiny sparkline that draws itself; shape is the before→after trend, not real daily data */
export function TrendLine({ good }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const up = good === 'up';
  const d = up ? 'M2 34 C 30 33, 46 28, 64 22 S 100 8, 118 4' : 'M2 6 C 30 7, 46 12, 64 18 S 100 28, 118 30';
  return (
    <svg ref={ref} className="trend" viewBox="0 0 120 38" aria-hidden="true">
      <defs>
        <linearGradient id={`tg-${good}`} x1="0" x2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <motion.path
        d={d}
        fill="none"
        stroke={`url(#tg-${good})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: inView ? 1 : 0 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/* Header that gains a glass background after scrolling */
export function Nav({ links, email }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="brand" aria-label="Back to top">
        <span className="brand-mark">PS</span>
        <span className="brand-name">Pratham Singh</span>
      </a>
      <button className="menu-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
        <span />
        <span />
      </button>
      <nav className={open ? 'open' : ''}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-sm" href={`mailto:${email}`} onClick={() => setOpen(false)}>
          Hire me
        </a>
      </nav>
    </header>
  );
}

/* Copy-to-clipboard button for the email address */
export function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button className="btn btn-ghost" onClick={copy}>
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  );
}
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';

/* Soft blue light that follows the mouse across the whole page */
export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
        el.style.opacity = '1';
      });
    };
    const leave = () => (el.style.opacity = '0');
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

/* Fade + slide in when scrolled into view */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/* Number that counts up once it is on screen */
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className="counter">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* Card that tilts toward the cursor with a spotlight under it */
export function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}

/* Before/after bars that grow when scrolled into view */
export function CompareBars({ before, after, unit, indexed, good }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const max = Math.max(before, after) * 1.08;
  const fmt = (v) => (indexed ? v : `${v}${unit}`);
  const rows = [
    { label: 'Before', v: before, cls: 'bar before' },
    { label: 'After', v: after, cls: `bar after ${good}` },
  ];
  return (
    <div className="bars" ref={ref}>
      {rows.map((r, i) => (
        <div className="bar-row" key={r.label}>
          <span className="bar-label">{r.label}</span>
          <div className="bar-track">
            <motion.div
              className={r.cls}
              initial={{ width: 0 }}
              animate={{ width: inView ? `${(r.v / max) * 100}%` : 0 }}
              transition={{ duration: 1.2, delay: 0.15 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="bar-val">{fmt(r.v)}</span>
        </div>
      ))}
      {indexed && <p className="bar-note">Indexed: starting level = 100</p>}
    </div>
  );
}

/* Tiny sparkline that draws itself; shape is the before→after trend, not real daily data */
export function TrendLine({ good }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const up = good === 'up';
  const d = up ? 'M2 34 C 30 33, 46 28, 64 22 S 100 8, 118 4' : 'M2 6 C 30 7, 46 12, 64 18 S 100 28, 118 30';
  return (
    <svg ref={ref} className="trend" viewBox="0 0 120 38" aria-hidden="true">
      <defs>
        <linearGradient id={`tg-${good}`} x1="0" x2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <motion.path
        d={d}
        fill="none"
        stroke={`url(#tg-${good})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: inView ? 1 : 0 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/* Header that gains a glass background after scrolling */
export function Nav({ links, email }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="brand" aria-label="Back to top">
        <span className="brand-mark">PS</span>
        <span className="brand-name">Pratham Singh</span>
      </a>
      <button className="menu-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
        <span />
        <span />
      </button>
      <nav className={open ? 'open' : ''}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-sm" href={`mailto:${email}`} onClick={() => setOpen(false)}>
          Hire me
        </a>
      </nav>
    </header>
  );
}

/* Copy-to-clipboard button for the email address */
export function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button className="btn btn-ghost" onClick={copy}>
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  );
}
