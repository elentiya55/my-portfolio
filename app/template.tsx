'use client';

import { ViewTransition, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Footer from '@/components/Footer';

// React skips view transitions on the browser's back and forward buttons,
// so those pages get a plain fade-in instead.
let poppedAt = -Infinity;
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => { poppedAt = performance.now(); });
}

function Page({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (performance.now() - poppedAt > 1500) return;
    poppedAt = -Infinity;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current?.animate({ opacity: [0, 1] }, { duration: 500, easing: 'ease' });
  }, []);

  return (
    <div ref={ref}>
      {children}
      <Footer />
    </div>
  );
}

// On every navigation the page (and footer) fades out, then the next page fades
// up into place. Animations live in globals.css.
// Next.js only re-mounts this when the first part of the URL changes, so the key
// covers moves inside a section too, like /work to /work/project-1.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition key={usePathname()} enter="page-enter" exit="page-exit" default="none">
      <Page>{children}</Page>
    </ViewTransition>
  );
}
