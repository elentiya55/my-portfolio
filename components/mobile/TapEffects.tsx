'use client';

import { useEffect } from 'react';
import { usesTap } from '@/lib/mobile';

const PRESS_MS = 200;
const BUTTONS = '.btn, .mobile-menu-link';

// Taps on phones, where nothing can hover:
// - any element with data-tap="1000" shows its hover look for that many ms
// - buttons fill in first, then do their job PRESS_MS later
export default function TapEffects() {
  useEffect(() => {
    const timers = new Map<Element, number>();
    const show = (el: HTMLElement, name: 'tapped' | 'pressed', ms: number) => {
      window.clearTimeout(timers.get(el));
      el.dataset[name] = '';
      timers.set(el, window.setTimeout(() => {
        delete el.dataset[name];
        timers.delete(el);
      }, ms));
    };

    const onTap = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-tap]');
      if (el && usesTap()) show(el, 'tapped', Number(el.dataset.tap));
    };

    let releasing = false;
    const onPress = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(BUTTONS);
      if (!el || releasing || !usesTap()) return;
      e.preventDefault();
      e.stopPropagation();
      if ('pressed' in el.dataset) return;
      // Stays filled a little past the click so it doesn't blink off before the page changes
      show(el, 'pressed', PRESS_MS + (el instanceof HTMLAnchorElement ? 600 : 100));
      window.setTimeout(() => {
        releasing = true;
        el.click();
        releasing = false;
      }, PRESS_MS);
    };

    window.addEventListener('click', onPress, true);
    document.addEventListener('click', onTap);
    return () => {
      window.removeEventListener('click', onPress, true);
      document.removeEventListener('click', onTap);
      timers.forEach(t => window.clearTimeout(t));
    };
  }, []);

  return null;
}
