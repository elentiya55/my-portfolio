import { useEffect } from 'react';

const GLIDE_MS = 750; // how long a swipe takes to settle on the next section
const COAST_MS = 400; // how far a flick carries inside the projects scene

/* Phones snap between sections at a speed the browser picks, which feels sudden.
   Here the page follows the finger, then glides to the next section at our own pace.

   Every section is a range of scroll positions: most are a single spot, while the
   projects scene is long and scrolls freely from its start to its end. A swipe that
   begins at the edge of a range moves to the next one; any other stays inside it.

   The scroll-snap rules in globals.css remain as the fallback for everything that
   isn't a one-finger swipe. */
export function useSectionGlide(enabled: boolean, screenRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    const snap = (on: boolean) => root.toggleAttribute('data-home-snap', on);
    const jump = (y: number) => window.scrollTo({ top: y, behavior: 'instant' });

    type Swipe = {
      startY: number;
      from: number; // scroll position when the finger took hold
      limits: [number, number] | null; // null until the swipe has a direction
      crossing: boolean; // moving between sections, rather than inside one
      dir: number;
      trail: { t: number; y: number }[];
    };
    let swipe: Swipe | null = null;
    let glide: { to: number; limits: [number, number]; crossing: boolean; dir: number } | null = null;
    let frame = 0;

    const ranges = (): [number, number][] => {
      const screen = screenRef.current?.offsetHeight || window.innerHeight;
      const bottom = root.scrollHeight - window.innerHeight;
      const sections = document.querySelectorAll<HTMLElement>(
        '.hero-section, .m-work, .home-page .about-section-new, .home-page .clock-section',
      );
      return [
        ...Array.from(sections, (el): [number, number] => {
          const { top, height } = el.getBoundingClientRect();
          const start = top + window.scrollY;
          return [start, Math.max(start, start + height - screen)];
        }),
        [bottom, bottom],
      ];
    };

    // Where a swipe in this direction may go
    const plan = (y: number, dir: number) => {
      const all = ranges();
      let i = all.findIndex(([, end]) => y <= end + 2);
      if (i < 0) i = all.length - 1;
      const [start, end] = all[i];
      if (dir > 0 && y >= end - 2 && all[i + 1]) return { limits: [y, all[i + 1][0]] as [number, number], crossing: true };
      if (dir < 0 && y <= start + 2 && all[i - 1]) return { limits: [all[i - 1][1], y] as [number, number], crossing: true };
      return { limits: [Math.min(start, y), end] as [number, number], crossing: false };
    };

    // Picks up at the finger's speed (px per ms) and always lands softly
    const glideTo = (to: number, speed: number, ms: number, next: Omit<NonNullable<typeof glide>, 'to'>) => {
      cancelAnimationFrame(frame);
      const from = window.scrollY;
      const distance = to - from;
      if (Math.abs(distance) < 1) { jump(to); glide = null; snap(true); return; }
      glide = { to, ...next };
      const push = Math.min(3, Math.max(0, (speed * ms) / distance));
      const begin = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin) / ms));
        jump(from + distance * (push * (t ** 3 - 2 * t ** 2 + t) + 3 * t ** 2 - 2 * t ** 3));
        if (t < 1) { frame = requestAnimationFrame(step); return; }
        glide = null;
        snap(true);
      };
      frame = requestAnimationFrame(step);
    };

    const onStart = (e: TouchEvent) => {
      // A second finger means pinching, and the open menu holds the page still
      if (e.touches.length > 1 || root.style.overflow === 'hidden') { swipe = null; return; }
      // Touching a coasting scene stops it, as usual
      if (glide && !glide.crossing) { cancelAnimationFrame(frame); glide = null; snap(true); }
      const startY = e.touches[0].clientY;
      swipe = { startY, from: window.scrollY, limits: null, crossing: false, dir: 0, trail: [{ t: e.timeStamp, y: startY }] };
    };

    const onMove = (e: TouchEvent) => {
      if (!swipe) return;
      const y = e.touches[0].clientY;
      if (!swipe.limits) {
        const moved = swipe.startY - y;
        if (Math.abs(moved) < 3) return; // still a tap
        // Leave pull-to-refresh alone, and any scroll the browser has already started
        if (!e.cancelable || (moved < 0 && window.scrollY <= 0)) { swipe = null; return; }
        swipe.dir = Math.sign(moved);
        // Catching the page mid-glide keeps it between the same two sections
        Object.assign(swipe, glide?.crossing ? { limits: glide.limits, crossing: true, dir: glide.dir } : plan(window.scrollY, swipe.dir));
        cancelAnimationFrame(frame);
        glide = null;
        snap(false);
        swipe.from = window.scrollY;
        swipe.startY = y;
      }
      if (e.cancelable) e.preventDefault();
      swipe.trail.push({ t: e.timeStamp, y });
      const [min, max] = swipe.limits!;
      jump(Math.min(max, Math.max(min, swipe.from + swipe.startY - y)));
    };

    const onEnd = (e: TouchEvent) => {
      if (!swipe?.limits) { swipe = null; return; }
      const { limits, crossing, dir, trail } = swipe;
      swipe = null;
      const last = trail[trail.length - 1];
      const first = trail.find(p => last.t - p.t <= 100)!;
      const held = e.timeStamp - last.t > 80; // the finger stopped before letting go
      const speed = held || last.t === first.t ? 0 : (first.y - last.y) / (last.t - first.t);
      const [min, max] = limits;
      const y = window.scrollY;

      if (crossing) {
        const moved = dir > 0 ? y - min : max - y;
        const onward = Math.abs(speed) > 0.2 ? Math.sign(speed) === dir : moved > 60;
        glideTo((dir > 0) === onward ? max : min, speed, GLIDE_MS, { limits, crossing, dir });
      } else {
        const to = Math.min(max, Math.max(min, y + speed * COAST_MS));
        const ms = speed ? Math.max(250, (3 * Math.abs(to - y)) / Math.abs(speed)) : 1;
        glideTo(to, speed, ms, { limits, crossing, dir });
      }
    };

    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);
    window.addEventListener('touchcancel', onEnd);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('touchcancel', onEnd);
    };
  }, [enabled, screenRef]);
}
