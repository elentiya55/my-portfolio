'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import StillToGif, { useGif } from '@/components/StillToGif';
import Image from 'next/image';

function OrchidGraphic() {
  const gif = useGif('/orchid-animated.gif');
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    gif.play();
    setPlaying(true);
    timerRef.current = setTimeout(() => setPlaying(false), 2100);
  };

  return (
    <div className="about-orchid" onMouseEnter={handleEnter}>
      <StillToGif
        still="/orchid-static.png"
        gif={gif}
        alt="Illustrated orchid flower"
        playing={playing}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

export default function AboutSection({ isWhimsy }: { isWhimsy: boolean }) {
  return (
    <section className="about-section-new">
      {/* Left */}
      {isWhimsy ? (
        <OrchidGraphic />
      ) : (
        <div className="about-corp-photo-wrap about-corp-photo-wrap--golf">
          <Image
            src="/about-baby.png"
            width={1135}
            height={2000}
            sizes="300px"
            alt="Evelyn mid-swing at a driving range"
            className="about-corp-img"
            data-tap="1000"
          />
        </div>
      )}

      {/* Center */}
      <div className="about-center">
        <h2 className="about-name">Evelyn Swanson</h2>
        <p className="about-tagline">Designer, Artist, and Amateur Golfer</p>
        <Link href="/about" className="btn">more</Link>
      </div>

      {/* Right */}
      {isWhimsy ? (
        <div className="about-photos-stack">
          <Image
            src="/about-baby.png"
            width={1135}
            height={2000}
            sizes="300px"
            alt="Evelyn mid-swing at a driving range"
            className="about-stack-back"
            data-tap="1000"
          />
          <Image
            src="/about-grownup.png"
            width={950}
            height={1334}
            sizes="300px"
            alt="Evelyn sitting in a leather chair"
            className="about-stack-front"
            data-tap="1000"
          />
        </div>
      ) : (
        <div className="about-corp-photo-wrap about-corp-photo-wrap--chair">
          <Image
            src="/about-grownup.png"
            width={950}
            height={1334}
            sizes="300px"
            alt="Evelyn sitting in a leather chair"
            className="about-corp-img"
            data-tap="1000"
          />
        </div>
      )}
    </section>
  );
}
