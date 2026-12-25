'use client';

import { useId, useState } from 'react';

type Item = { title: string; lines: string[] };

const Lines = ({ lines }: { lines: string[] }) =>
  lines.map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>);

// Role, team, timeline and so on: a row on wide screens, a dropdown list on phones
export default function ProjectMeta({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <>
      <dl className="ff-meta desktop-only">
        {items.map(({ title, lines }) => (
          <div key={title}><dt>{title}</dt><dd><Lines lines={lines} /></dd></div>
        ))}
      </dl>

      <div className="m-meta mobile-only">
        {items.map(({ title, lines }, i) => {
          const isOpen = open === i;
          return (
            <div key={title} className={`m-meta-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="m-meta-title"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {title}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div id={`${id}-${i}`} className="m-meta-panel" inert={!isOpen}>
                <p><Lines lines={lines} /></p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
