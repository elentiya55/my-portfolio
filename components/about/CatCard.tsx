'use client';

import { useRef, useState } from 'react';
import StillToGif, { useGif } from '@/components/StillToGif';
import { usesTap } from '@/lib/mobile';

const TAP_MS = 1000;

export default function CatCard() {
  const gif = useGif('/cat2.gif');
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const start = () => { gif.play(); setPlaying(true); };

  const onTap = () => {
    clearTimeout(timer.current);
    start();
    timer.current = setTimeout(() => setPlaying(false), TAP_MS);
  };

  return (
    <div
      className="about-cat"
      onMouseEnter={() => { if (!usesTap()) start(); }}
      onMouseLeave={() => { if (!usesTap()) setPlaying(false); }}
      onClick={() => { if (usesTap()) onTap(); }}
    >
      <StillToGif
        still="/cat2-still.png"
        gif={gif}
        alt="Cat"
        playing={playing}
        className="about-cat-img-wrap desktop-only"
      />
      {/* On phones it loops by itself, like the hero cat */}
      <div className="about-cat-loop mobile-only" role="img" aria-label="Cat" />
    </div>
  );
}
