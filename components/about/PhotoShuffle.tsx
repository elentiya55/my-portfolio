'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import Image from 'next/image';

const PHOTOS = [1, 2, 3, 4, 5];

interface Props {
  onPhotoChange?: (index: number) => void;
}

export default function PhotoShuffle({ onPhotoChange }: Props) {
  const [current, setCurrent] = useState(0);
  const [shuffling, setShuffling] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const currentRef = useRef(0);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToNext = () => {
    const next = document.querySelector('.about-cv') as HTMLElement | null;
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const shuffle = useCallback(() => {
    if (shuffling) return;
    setShuffling(true);

    const target = (currentRef.current + 1) % PHOTOS.length;
    let cycles = 0;
    const totalCycles = 8;
    const interval = setInterval(() => {
      cycles++;
      const isLast = cycles >= totalCycles;
      const next = isLast
        ? target
        : (currentRef.current + 1) % PHOTOS.length;
      currentRef.current = next;
      setCurrent(next);
      onPhotoChange?.(next);
      if (isLast) {
        clearInterval(interval);
        setShuffling(false);
      }
    }, 120);
  }, [shuffling, onPhotoChange]);

  return (
    <div className="photo-shuffle">
      <div className="photo-shuffle-frame-wrap">
        <div className="photo-shuffle-frame">
          {PHOTOS.map((n, i) => (
            <div
              key={n}
              className={`photo-shuffle-slide${i === current ? ' photo-shuffle-slide--active' : ''}`}
            >
              <Image
                src={`/about/${n}.jpg`}
                width={3024}
                height={4032}
                sizes="(max-width: 768px) 100vw, 500px"
                loading={i === 0 ? 'eager' : 'lazy'}
                alt={`Photo ${n}`}
                className="photo-shuffle-img"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="photo-shuffle-btn-wrap">
        <button
          className={`photo-shuffle-scroll-hint${atTop ? '' : ' photo-shuffle-scroll-hint--hidden'}`}
          onClick={scrollToNext}
          aria-label="Scroll to more content"
        >
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="19.25" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M13 17.5L20 24.5L27 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          className="btn photo-shuffle-btn"
          onClick={shuffle}
          disabled={shuffling}
          style={shuffling ? { opacity: 0.6, cursor: 'default' } : undefined}
        >
          shuffle
        </button>
      </div>
    </div>
  );
}
