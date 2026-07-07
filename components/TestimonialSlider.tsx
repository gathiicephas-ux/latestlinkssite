'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const AUTOPLAY_MS = 5500;

export default function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const step = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const gap = parseFloat(getComputedStyle(track).gap) || 20;
    const firstCard = track.firstElementChild as HTMLElement | null;
    return (firstCard?.getBoundingClientRect().width || 0) + gap;
  }, []);

  const maxIndex = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return 0;
    const s = step();
    const visible = s > 0 ? Math.max(1, Math.round(viewport.clientWidth / s)) : 1;
    return Math.max(0, testimonials.length - visible);
  }, [testimonials.length, step]);

  const goTo = useCallback((i: number) => setIndex(Math.max(0, Math.min(i, maxIndex()))), [maxIndex]);

  const restart = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i >= maxIndex() ? 0 : i + 1));
    }, AUTOPLAY_MS);
  }, [maxIndex]);

  useEffect(() => {
    restart();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [restart]);

  const next = () => { goTo(index >= maxIndex() ? 0 : index + 1); restart(); };
  const prev = () => { goTo(index - 1); restart(); };

  return (
    <div
      className="testi-slider"
      onMouseEnter={() => { if (timerRef.current) clearInterval(timerRef.current); }}
      onMouseLeave={restart}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
        if (timerRef.current) clearInterval(timerRef.current);
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        touchStartX.current = null;
        restart();
      }}
    >
      <div className="testi-slider__viewport" ref={viewportRef}>
        <div className="testi-slider__track" ref={trackRef} style={{ transform: `translateX(-${index * step()}px)` }}>
          {testimonials.map((t, i) => (
            <div className="testi-card" key={i}>
              <div className="testi-card__quote">&ldquo;</div>
              <p>{t.quote}</p>
              <cite><b>{t.name}</b>{t.role}</cite>
            </div>
          ))}
        </div>
      </div>
      <button className="testi-slider__arrow testi-slider__arrow--prev" type="button" aria-label="Previous testimonials" onClick={prev}>
        ‹
      </button>
      <button className="testi-slider__arrow testi-slider__arrow--next" type="button" aria-label="Next testimonials" onClick={next}>
        ›
      </button>
    </div>
  );
}
