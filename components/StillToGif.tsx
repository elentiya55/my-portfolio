'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// Downloads the GIF once, then hands out a fresh blob URL on every play() so it
// restarts from frame 1 instantly — no re-download, no resuming mid-loop.
export function useGif(gif: string) {
  const blob = useRef<Blob | null>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(gif)
      .then(r => r.blob())
      .then(b => { if (!cancelled) blob.current = b; })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [gif]);

  useEffect(() => () => {
    if (src?.startsWith('blob:')) URL.revokeObjectURL(src);
  }, [src]);

  const play = useCallback(() => {
    setReady(false);
    setSrc(blob.current ? URL.createObjectURL(blob.current) : `${gif}?k=${Date.now()}`);
  }, [gif]);

  const onLoad = useCallback(() => setReady(true), []);

  return { src, ready, play, onLoad };
}

// Still and GIF stacked on top of each other; crossfades between them
export default function StillToGif({
  still,
  gif,
  alt,
  playing,
  className,
  style,
}: {
  still: string;
  gif: ReturnType<typeof useGif>;
  alt: string;
  playing: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const showGif = playing && gif.ready;

  return (
    <div className={`still-gif${className ? ` ${className}` : ''}`} style={style}>
      <img
        src={still}
        alt={alt}
        className="still-gif-layer"
        style={{ opacity: showGif ? 0 : 1 }}
        draggable={false}
      />
      {gif.src && (
        <img
          src={gif.src}
          alt=""
          aria-hidden
          className="still-gif-layer"
          style={{ opacity: showGif ? 1 : 0 }}
          onLoad={gif.onLoad}
          draggable={false}
        />
      )}
    </div>
  );
}
