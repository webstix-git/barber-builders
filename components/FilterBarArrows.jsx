'use client';

import { useEffect, useRef } from 'react';

export default function FilterBarArrows({ children }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const bar = wrap?.querySelector('.filter-bar');
    const prev = wrap?.querySelector('.filter-bar-arrow--prev');
    const next = wrap?.querySelector('.filter-bar-arrow--next');
    if (!bar || !prev || !next) return undefined;

    const update = () => {
      const max = Math.max(0, bar.scrollWidth - bar.clientWidth);
      prev.disabled = bar.scrollLeft <= 1;
      next.disabled = bar.scrollLeft >= max - 1;
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollByDir = (dir) => {
      bar.scrollBy({
        left: dir * Math.max(160, Math.round(bar.clientWidth * 0.65)),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    };

    const onPrev = () => scrollByDir(-1);
    const onNext = () => scrollByDir(1);

    prev.addEventListener('click', onPrev);
    next.addEventListener('click', onNext);
    bar.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      prev.removeEventListener('click', onPrev);
      next.removeEventListener('click', onNext);
      bar.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="filter-bar-wrap" ref={wrapRef}>
      <button className="filter-bar-arrow filter-bar-arrow--prev" type="button" aria-label="Previous categories">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      {children}
      <button className="filter-bar-arrow filter-bar-arrow--next" type="button" aria-label="Next categories">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </div>
  );
}
