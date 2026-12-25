'use client';

import { useTheme } from '@/components/ThemeProvider';
import CaseStudyFolders from '@/components/CaseStudyFolders';
import MobileWork from '@/components/mobile/MobileWork';
import SkillsCarousel from '@/components/SkillsCarousel';
import CatGraphic from '@/components/CatGraphic';
import IdCard from '@/components/IdCard';
import AboutSection from '@/components/AboutSection';
import Link from 'next/link';
import SplashFade from '@/components/SplashFade';
import LoadScreen from '@/components/LoadScreen';
import Image from 'next/image';

export default function Home() {
  const { theme } = useTheme();
  const isWhimsy = theme === 'whimsy';

  return (
    <main className="page-content home-page">
      <SplashFade />
      <LoadScreen />

      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-text">
          <p className="hero-greeting">Hello I’m Evelyn -</p>
          <h1 className="hero-headline">
            An architect of <br className="mobile-br" />the{' '}
            <span className="hero-nowrap">human experience.</span>
          </h1>
        </div>

        <div className="hero-graphic">
          {isWhimsy ? <CatGraphic /> : <IdCard />}
        </div>
      </section>

      {/* ── Work / Highlighted Projects ── */}
      <MobileWork isWhimsy={isWhimsy} />
      <section className="work-section desktop-only">
        <h2 className="t-h2 section-heading" style={{ textAlign: 'center' }}>What I’ve Built</h2>
        <CaseStudyFolders isWhimsy={isWhimsy} />
        <div className="more-cta">
          <span className="more-cta-text">Like what you see?</span>
          <Link href="/work" className="btn more-cta-btn">more</Link>
        </div>
      </section>

      {/* ── Skills / Certifications Carousel ── */}
      <SkillsCarousel />

      {/* ── About ── */}
      <AboutSection isWhimsy={isWhimsy} />

      {/* ── Off the Clock ── */}
      <section className="clock-section">
        {isWhimsy ? (
          <div className="art-scattered">
            <Image src="/art-manta-ray.png" width={1379} height={726} sizes="300px" alt="Manta Ray artwork" data-tap="1000" className="art-piece art-piece-1" draggable={false} />
            <Image src="/art-mantis.jpg" width={2160} height={1536} sizes="300px" alt="Mantis artwork" data-tap="1000" className="art-piece art-piece-2" draggable={false} />
            <Image src="/art-elysian.jpg" width={2921} height={3955} sizes="300px" alt="Elysian artwork" data-tap="1000" className="art-piece art-piece-3" draggable={false} />
            <Image src="/gallery/ruby.jpg" width={2048} height={2048} sizes="300px" alt="Ruby artwork" data-tap="1000" className="art-piece art-piece-4" draggable={false} />
          </div>
        ) : (
          <div className="art-grid">
            <Image src="/art-manta-ray.png" width={1379} height={726} sizes="(max-width: 768px) 100vw, 40vw" alt="Manta Ray artwork" data-tap="1000" className="art-grid-piece art-grid-manta-ray" draggable={false} />
            <Image src="/art-mantis.jpg" width={2160} height={1536} sizes="(max-width: 768px) 100vw, 40vw" alt="Mantis artwork" data-tap="1000" className="art-grid-piece art-grid-mantis" draggable={false} />
            <Image src="/art-elysian.jpg" width={2921} height={3955} sizes="(max-width: 768px) 100vw, 40vw" alt="Elysian artwork" data-tap="1000" className="art-grid-piece art-grid-elysian" draggable={false} />
            <Image src="/gallery/ruby.jpg" width={2048} height={2048} sizes="(max-width: 768px) 100vw, 40vw" alt="Ruby artwork" data-tap="1000" className="art-grid-piece art-grid-wildflower" draggable={false} />
          </div>
        )}

        <div className="clock-text">
          <h2 className="clock-heading">Off the clock</h2>
          <p className="clock-subtext">Want to see what I do outside of work?</p>
          <Link href="/gallery" className="btn">more</Link>
        </div>
      </section>

    </main>
  );
}
