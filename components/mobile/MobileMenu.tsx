'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { MOBILE_QUERY } from '@/lib/mobile';

type NavLink = { href: string; label: string; external?: boolean };

export function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`menu-btn${open ? ' is-open' : ''}`}
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
    >
      <span /><span /><span />
    </button>
  );
}

export default function MobileMenu({
  open,
  links,
  activeIndex,
  onClose,
}: {
  open: boolean;
  links: NavLink[];
  activeIndex: number;
  onClose: () => void;
}) {
  // While open: hold the page still, and close on Escape or if the screen grows past phone size
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const mq = window.matchMedia(MOBILE_QUERY);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onClose);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onClose);
    };
  }, [open, onClose]);

  return (
    <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} inert={!open}>
      {links.map((link, i) => {
        const className = `mobile-menu-link${i === activeIndex ? ' is-active' : ''}`;
        return link.external ? (
          <a key={link.href} href={link.href} className={className} onClick={onClose} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ) : (
          <Link key={link.href} href={link.href} className={className} onClick={onClose}>
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
