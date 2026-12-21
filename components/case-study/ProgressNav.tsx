'use client';

import { useEffect, useState } from 'react';

type Section = { id: string; label: string };

/* Sticky side nav for long case studies: highlights the section in view. */
export default function ProgressNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      // The active section is the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = els[0]?.id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  return (
    <nav className="cs-progress" aria-label="Case study sections">
      <ol>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={s.id === active ? 'is-active' : undefined}
              aria-current={s.id === active ? 'true' : undefined}
            >
              <span className="cs-progress-dot" aria-hidden="true" />
              <span className="cs-progress-label">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
