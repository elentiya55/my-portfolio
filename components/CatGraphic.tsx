'use client';

import { useState } from 'react';
import StillToGif, { useGif } from '@/components/StillToGif';

export default function CatGraphic() {
  const gif = useGif('/cat-animated.gif');
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="hero-cat"
      onMouseEnter={() => { gif.play(); setHovered(true); }}
      onMouseLeave={() => setHovered(false)}
    >
      <StillToGif
        still="/cat-static.png"
        gif={gif}
        alt="Hand-drawn black cat illustration"
        playing={hovered}
        className="desktop-only"
        style={{ width: '100%', height: '100%' }}
      />
      {/* Phones have no hover, so the cat loops there. Its frames sit side by side in
          one image (cat-frames.png), so nothing is swapped or reloaded between runs. */}
      <div className="hero-cat-loop mobile-only" role="img" aria-label="Hand-drawn black cat illustration" />
    </div>
  );
}
