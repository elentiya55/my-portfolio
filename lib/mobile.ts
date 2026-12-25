import { useSyncExternalStore } from 'react';

// Keep in step with the phone breakpoint in globals.css
export const MOBILE_QUERY = '(max-width: 768px)';

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

export const useIsMobile = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(MOBILE_QUERY).matches, () => false);

// Phones and touch screens get tap effects in place of hover ones
export const usesTap = () => window.matchMedia(`(hover: none), ${MOBILE_QUERY}`).matches;
