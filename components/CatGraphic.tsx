'use client';

import { useState } from 'react';
import StillToGif, { useGif } from '@/components/StillToGif';

export default function CatGraphic() {
  const gif = useGif('/cat-animated.gif');
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    gif.play();
    setHovered(true);
  };

  return (
    <div
      style={{ width: 600, height: 680, cursor: 'default', transform: 'translateY(-100px)' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
    >
      <StillToGif
        still="/cat-static.png"
        gif={gif}
        alt="Hand-drawn black cat illustration"
        playing={hovered}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
