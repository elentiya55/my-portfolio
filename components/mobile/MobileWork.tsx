'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CORPORATE_COLORS, FOLDERS, WHIMSY_COLORS } from '@/components/CaseStudyFolders';
import { ICONS, SkillIcon } from '@/components/SkillsCarousel';
import { useIsMobile } from '@/lib/mobile';

/* The phone version of "What I've Built": one screen stays pinned while the
   scroll position plays everything on it. Times are in steps of STEP_VH.

   Folder rests -> its images pop up -> they drop as the next folder rises
   ... -> "Like what you see?" fades in as the tools bar rises -> page unlocks.
   The tools drift by themselves (m-tools-drift in globals.css) */
const STEP_VH = 80;
const FOLDER_STEP = 1.5;
const LAST_REST = (FOLDERS.length - 1) * FOLDER_STEP;
const TOOLS_RISE = LAST_REST + 0.8;
const TOOLS_IN = TOOLS_RISE + 0.6;
const TOTAL = TOOLS_IN + 0.1;
const DROP = 60; // px the folders sit low until the tools bar rises

const linear = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));
const eased = (p: number, from: number, to: number) => {
  const t = linear(p, from, to);
  return t * t * (3 - 2 * t);
};

export default function MobileWork({ isWhimsy }: { isWhimsy: boolean }) {
  const isMobile = useIsMobile();
  const sceneRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const colors = isWhimsy ? WHIMSY_COLORS : CORPORATE_COLORS;

  // Home scrolls one section per swipe; the rules are under "section-by-section scroll" in globals.css.
  // A layout effect, so it lets go before the next page appears and can't hold on to the footer.
  useLayoutEffect(() => {
    if (!isMobile) return;
    const root = document.documentElement;
    root.toggleAttribute('data-home-snap', true);
    return () => root.removeAttribute('data-home-snap');
  }, [isMobile]);

  useEffect(() => {
    const scene = sceneRef.current;
    const pin = pinRef.current;
    const cta = ctaRef.current;
    const bar = barRef.current;
    if (!isMobile || !scene || !pin || !cta || !bar) return;

    const folders = Array.from(pin.querySelectorAll<HTMLElement>('.m-folder'));
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { top, height } = scene.getBoundingClientRect();
      const screen = pin.offsetHeight;

      const p = linear(-top, 0, height - screen) * TOTAL;

      folders.forEach((folder, i) => {
        const rest = i * FOLDER_STEP;
        const rise = i === 0 ? 1 : eased(p, rest - 0.7, rest);
        const pop = eased(p, rest + 0.05, rest + 0.5) - eased(p, rest + 0.8, rest + 1.2);
        folder.style.transform = `translateY(${(1 - rise) * screen}px)`;
        folder.style.setProperty('--pop', pop.toFixed(4));
      });

      const ctaIn = eased(p, TOOLS_RISE, TOOLS_IN);
      pin.style.setProperty('--drop', `${((1 - ctaIn) * DROP).toFixed(2)}px`);
      cta.style.opacity = String(ctaIn);
      cta.style.visibility = ctaIn > 0 ? 'visible' : 'hidden';

      bar.style.transform = `translateY(${(1 - ctaIn) * 260}px)`;
    };

    // Coming back up from the next section, stop on the finished scene instead of its
    // start. The stop is let go once the page settles there, so the scene scrolls freely.
    let settle = 0;
    let touching = false;
    const onSettled = () => {
      const { top, bottom } = scene.getBoundingClientRect();
      const past = window.innerHeight - bottom;
      // A very hard flick can slip by the stop and rest inside the scene: bring it back
      if (past < -2 && top <= 2) window.scrollBy({ top: -past, behavior: 'instant' });
      if (past <= 2) scene.removeAttribute('data-hold-end');
    };
    const holdEnd = () => {
      window.clearTimeout(settle);
      const past = window.innerHeight - scene.getBoundingClientRect().bottom; // px beyond the end
      if (past > window.innerHeight / 2) scene.toggleAttribute('data-hold-end', true);
      else if (!touching && scene.hasAttribute('data-hold-end')) settle = window.setTimeout(onSettled, 150);
    };
    const onTouch = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      holdEnd();
    };

    const onScroll = () => {
      holdEnd();
      if (!frame) frame = requestAnimationFrame(draw);
    };
    holdEnd();
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const touches = ['touchstart', 'touchend', 'touchcancel'] as const;
    touches.forEach(type => window.addEventListener(type, onTouch, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      touches.forEach(type => window.removeEventListener(type, onTouch));
    };
  }, [isMobile]);

  return (
    <section
      ref={sceneRef}
      className="m-work mobile-only"
      style={{ height: `calc(100svh + ${TOTAL * STEP_VH}svh)` }}
    >
      <div className="m-work-end" aria-hidden="true" />
      <div className="m-work-pin" ref={pinRef}>
        <h2 className="m-work-heading">What I’ve built</h2>

        {FOLDERS.map((folder, i) => (
          <div className="m-folder" key={folder.href} style={{ zIndex: i + 1 }}>
            <div className="m-folder-images" aria-hidden="true">
              {folder.images.map(src => (
                <div className="m-folder-image" key={src}>
                  <Image src={src} width={1600} height={1060} sizes="260px" alt="" loading="eager" />
                </div>
              ))}
            </div>
            <Link href={folder.href} className="m-folder-link">
              <span className="m-folder-tab" style={{ left: `${i * 40}%`, backgroundColor: colors[i] }}>
                {folder.tab}
              </span>
              <div
                className="m-folder-body"
                style={{ backgroundColor: colors[i], borderTopLeftRadius: i === 0 ? 0 : undefined }}
              >
                <h3 className="folder-case-title">{folder.title}</h3>
                <p className="folder-case-desc">{folder.desc}</p>
              </div>
            </Link>
          </div>
        ))}

        <div className="more-cta m-cta" ref={ctaRef}>
          <span className="more-cta-text">Like what you see?</span>
          <Link href="/work" className="btn more-cta-btn">more</Link>
        </div>

        <div className="m-tools" ref={barRef}>
          <div className="m-tools-track">
            {[...ICONS, ...ICONS].map((icon, i) => <SkillIcon key={i} icon={icon} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
