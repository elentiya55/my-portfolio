'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/lib/mobile';

// On phones every page change starts at the top, including the back button.
// (Next.js keeps the old scroll position when the new page is already in view.)
export default function StartAtTop() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (!isMobile) return;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = 'auto'; };
  }, [isMobile]);

  useLayoutEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (!isMobile || window.location.hash) return;
    const toTop = () => window.scrollTo({ top: 0, behavior: 'instant' });
    toTop();
    const frame = requestAnimationFrame(toTop); // after Next.js has done its own scrolling
    return () => cancelAnimationFrame(frame);
  }, [pathname, isMobile]);

  return null;
}
