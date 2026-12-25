'use client';

import { useState, useRef, useEffect, useCallback, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';
import MobileMenu, { MenuButton } from '@/components/mobile/MobileMenu';

const links = [
  { href: '/work', label: 'Work' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/resume.pdf', label: 'Resume', external: true },
];

export default function Nav() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = pathname === '/';
  const activeIndex = links.findIndex(link => pathname.startsWith(link.href));

  const movePillTo = (index: number) => {
    const el = linkRefs.current[index];
    const container = containerRef.current;
    if (el && container) {
      const containerRect = container.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      setPillStyle({
        left: elRect.left - containerRect.left,
        width: elRect.width,
        opacity: 1,
      });
    }
  };

  const hidePill = () => {
    setPillStyle(prev => ({ ...prev, opacity: 0 }));
  };

  useEffect(() => {
    if (!isHome && activeIndex >= 0) {
      setTimeout(() => movePillTo(activeIndex), 50);
    } else {
      hidePill();
    }
  }, [pathname]);

  const handleMouseEnter = (index: number) => {
    movePillTo(index);
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    if (!isHome && activeIndex >= 0) {
      movePillTo(activeIndex);
    } else {
      hidePill();
    }
  };

  // The logo goes home; partway down Home itself, it scrolls back up
  const onLogoClick = (e: MouseEvent) => {
    closeMenu();
    if (!isHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || window.scrollY <= 0) return;
    e.preventDefault();
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Next frame, once the menu has let go of the page
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' }));
  };

  return (
    <nav className={`nav${menuOpen ? ' is-menu-open' : ''}${scrolled ? ' is-scrolled' : ''}`} style={{ viewTransitionName: 'site-nav' }}>
      {/* Inside the nav so it can slide over the toggle but under the logo and menu button */}
      <MobileMenu open={menuOpen} links={links} activeIndex={activeIndex} onClose={closeMenu} />
      <Link href="/" className="nav-logo" aria-label="Evelyn Swanson, home" onClick={onLogoClick}>
        <svg
          className="nav-logo-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 46.01 66.17"
          width="28"
          height="40"
          aria-hidden="true"
        >
          <rect className="logo-stroke" x=".75" y=".75" width="44.51" height="64.67" />
          <line className="logo-stroke" x1=".75" y1="33.08" x2="45.26" y2="33.08" />
          <polyline className="logo-stroke" points="45.26 65.42 .75 .75 23.01 65.42" />
          <polygon className="logo-stroke" points="23.01 65.42 23.01 33.08 45.26 .75 23.01 65.42" />
        </svg>
        <span
          className={`nav-logo-text${scrolled ? ' is-scrolled' : ''}`}
        >
          Evelyn Swanson{' '}
          <span className="nav-logo-divider">| Portfolio</span>
        </span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'contents' }} inert={menuOpen}><ThemeToggle /></div>
        <div
          className="nav-links-container"
          ref={containerRef}
          onMouseLeave={handleMouseLeave}
        >
        <div
          className="nav-pill-indicator"
          style={{
            left: pillStyle.left,
            width: pillStyle.width,
            opacity: pillStyle.opacity,
          }}
        />
        {links.map((link, i) => (
          link.external ? (
            <a
              key={link.href}
              href={link.href}
              ref={el => { linkRefs.current[i] = el; }}
              className={`nav-link${hoveredIndex === i ? ' is-hovered' : ''}`}
              onMouseEnter={() => handleMouseEnter(i)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              ref={el => { linkRefs.current[i] = el; }}
              className={`nav-link${!isHome && activeIndex === i ? ' is-active' : ''}${hoveredIndex === i ? ' is-hovered' : ''}`}
              onMouseEnter={() => handleMouseEnter(i)}
            >
              {link.label}
            </Link>
          )
        ))}
        </div>
        <MenuButton open={menuOpen} onClick={() => setMenuOpen(o => !o)} />
      </div>
    </nav>
  );
}
