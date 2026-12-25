'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import Image from 'next/image';

export const FOLDERS = [
  {
    tab: 'Case Study 1.0',
    title: 'Flora & Fauna: Reimagined',
    desc: 'A fresh new look to a local Savannah favorite.',
    skills: ['Figma', 'User Testing', 'Interactive Design'],
    image: '/case-studies/project-1/1.png',
    images: ['/work/project1-1.png', '/work/project1-2.png', '/work/project1-3.png'],
    href: '/work/project-1',
  },
  {
    tab: 'Case Study 2.0',
    title: 'SCADride',
    desc: 'Rides for students, by students, a safer way to travel.',
    skills: ['UI/UX', 'Figma', 'User Research'],
    image: '/case-studies/project-2/1.png',
    images: ['/work/project2-1.png', '/work/project2-2.png', '/work/project2-3.png'],
    href: '/work/project-2',
  },
];

export const WHIMSY_COLORS = ['#faeee6', '#ffe5e6'];
export const CORPORATE_COLORS = ['#e4e4e4', '#d1d1d1'];

export default function CaseStudyFolders({ isWhimsy }: { isWhimsy: boolean }) {
  const colors = isWhimsy ? WHIMSY_COLORS : CORPORATE_COLORS;

  return (
    <div className="folders-scene">
      {FOLDERS.map((folder, i) => (
        <Fragment key={i}>
          {i > 0 && <div className="folder-scroll-gap" />}
          <div className="folder-sticky-wrapper" style={{ zIndex: i + 1 }}>
            <div
              className="folder-tab-btn"
              style={{ left: `calc(${i} * 27.1%)`, backgroundColor: colors[i] }}
            >
              {folder.tab}
            </div>
            <Link
              href={folder.href}
              className={`folder-body folder-body-${i + 1} folder-body-link`}
              style={{ backgroundColor: colors[i] }}
            >
              <div className="folder-layout">
                <div className="folder-text-col">
                  <h3 className="folder-case-title">{folder.title}</h3>
                  <p className="folder-case-desc">{folder.desc}</p>
                  <div className="folder-tags">
                    {folder.skills.map((s, j) => (
                      <span key={j} className="folder-tag">{s}</span>
                    ))}
                  </div>
                </div>
                <div className={`folder-img${!isWhimsy ? ' folder-img--bw' : ''}`}>
                  <Image
                    src={folder.image}
                    width={1600}
                    height={1060}
                    sizes="(max-width: 768px) 100vw, 432px"
                    alt={folder.title}
                    className="folder-img-actual"
                    draggable={false}
                  />
                </div>
              </div>
            </Link>
          </div>
        </Fragment>
      ))}
      <div className="folder-scroll-trail" />
    </div>
  );
}
