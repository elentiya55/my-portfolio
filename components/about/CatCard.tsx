'use client';

import { useState } from 'react';
import StillToGif, { useGif } from '@/components/StillToGif';

export default function CatCard() {
  const gif = useGif('/cat2.gif');
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="about-cat"
      onMouseEnter={() => { gif.play(); setHovered(true); }}
      onMouseLeave={() => setHovered(false)}
    >
      <StillToGif
        still="/cat2-still.png"
        gif={gif}
        alt="Cat"
        playing={hovered}
        className="about-cat-img-wrap"
      />
    </div>
  );
}
