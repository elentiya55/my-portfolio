import Image from 'next/image';
import Link from 'next/link';
import StickyBackArrow from '@/components/StickyBackArrow';
import ProgressNav from '@/components/case-study/ProgressNav';
import ProjectMeta from '@/components/case-study/ProjectMeta';
import { AgreementBars, ContrastSwatches, SitemapEvolution } from '@/components/case-study/FloraFaunaCharts';

const IMG = '/case-studies/project-1';
const PROTOTYPE_URL =
  'https://www.figma.com/proto/iWNRgJQ0G6Mgxk5R1uVrhV/ATEEE-that.-Design-File--Copy-?node-id=492-406&viewport=740%2C427%2C0.09&t=nPfJCCyFNvqPeIhA-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=492%3A406&page-id=0%3A1';

const meta = [
  { title: 'Role', lines: ['Project Manager', 'Interaction Designer'] },
  { title: 'Team', lines: ['5 designers'] },
  { title: 'Timeline', lines: ['10 Weeks'] },
  { title: 'Tools', lines: ['Figma'] },
  { title: 'Methods', lines: ['Field studies', 'Card sorting', 'Peer critique'] },
];

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'card-sort', label: 'Card Sort' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'iteration', label: 'Iteration' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'final', label: 'Final Design' },
  { id: 'reflection', label: 'Reflection' },
];

const archetypes = [
  {
    name: 'Connection Seekers',
    who: 'Meet friends or family, stay a long time, and dine in.',
    needs: ['Nice seating', 'Quality menu', 'A social atmosphere'],
    site: 'Reserve Table sits first on the homepage, beside photos of the space.',
  },
  {
    name: 'Study Bunch',
    who: 'Bring a laptop, order a drink, and settle in at a quiet table.',
    needs: ['Calm and quiet', 'Brain food', 'Room to stay'],
    site: 'The Cafe & Pastry menu is one tab away, with daytime hours in the footer.',
  },
  {
    name: 'Busy Bees',
    who: 'Know what they want, order ahead, and leave quickly.',
    needs: ['Quick to-go drinks', 'Pastries', 'Fast, quality service'],
    site: 'Order Ahead sits in the hero, next to Reserve Table.',
  },
];

const decisions = [
  {
    title: 'A call to action first.',
    decision:
      '“Reserve Table” and “Order Ahead” now sit side by side, directly under the hero and right when you open the site.',
    evidence:
      'Connection Seekers and Study Bunch dine in, and Busy Bees order ahead. These options need to be readily accessible for whoever needs it, whenever they need it.',
    tradeoff: "There isn’t a strong hook into the site which could potentially deter further scrolling.",
    clip: { src: `${IMG}/cta-hover.mp4`, w: 2164, h: 376, label: 'Final homepage buttons, Reserve Table and Order Ahead, side by side with their hover states' },
  },
  {
    title: 'One menu page, four menus at your fingertips.',
    decision: 'Cafe & Pastry, Daytime, Dinner, and Beverages live on one page as tabs.',
    evidence:
      'All 12 card sort participants ended up grouping the menus together. Online reviews also mentioned confusion about the menus being separate.',
    tradeoff: 'A single, information dense page instead of four separate ones. We chose fewer clicks.',
    pair: [
      { src: `${IMG}/decision-menu-day.jpg`, w: 1512, h: 1300, alt: 'Menus page with the Cafe & Pastry tab open, light cream background' },
      { src: `${IMG}/decision-menu-dinner.jpg`, w: 1512, h: 1300, alt: 'Menus page with the Dinner tab open, dark teal background' },
    ],
  },
  {
    title: 'Put the people back on the site.',
    decision: 'We added a more in-depth “Our Story” page as well as stayed true to the original site by preserving the entire staff page.',
    evidence: 'Reviews consistently praised the staff so they deserved to be highlighted. All the competitor sites we reviewed also had some form of this section.',
    tradeoff: 'It’s content the cafe has to keep up to date.',
    media: { src: `${IMG}/decision-family.jpg`, w: 1512, h: 1600, alt: 'Our Family page: the executive chef and manager with bios, then a grid of staff portraits' },
  },
  {
    title: 'Feedback before the click',
    decision:
      'I helped build the hover states: buttons change color and photos enlarge. Guests now know what’s clickable and have a better idea of what they’re about to open.',
    evidence: 'On the original site, links to outside businesses looked identical to internal pages.',
    tradeoff: 'More states to design and maintain for every interactive element.',
    video: { src: `${IMG}/hover-states.mp4`, label: 'Hover states in the prototype: menu tabs change color under the cursor' },
  },
];

export default function Project1Page() {
  return (
    <main className="page-content cs-page ff-page">
      <StickyBackArrow />
      <ProgressNav sections={sections} />

      <div className="cs-inner ff-inner">

        {/* ── 0 · Hero ── */}
        <header id="overview" className="ff-section ff-hero">
          <h1 className="cs-title">Flora &amp; Fauna: Reimagined</h1>
          <p className="ff-outcome">
            Redesigning a Savannah cafe’s website so guests can reach the menu, a table, or a pastry order in one click.
          </p>
          <Image
            src={`${IMG}/hero-crop.png`}
            width={1920}
            height={962}
            sizes="(max-width: 1100px) 100vw, 1100px"
            loading="eager"
            alt="The redesigned Flora & Fauna homepage shown on a laptop"
            className="cs-hero-img ff-hero-img"
          />
          <ProjectMeta items={meta} />

          {/* ── 1 · At a glance ── */}
          <div className="ff-glance">
            <div className="ff-glance-card">
              <p className="cs-label">Problem</p>
              <p className="cs-body">
                The cafe’s site labels didn’t explain
                themselves, and its nav text failed contrast checks, so first-time guests couldn’t find the basics.
              </p>
            </div>
            <div className="ff-glance-card">
              <p className="cs-label">My role</p>
              <p className="cs-body">
                I managed our 5-person team: set tasks and deadlines, designed most of the wireframes, helped build interactions, and led every presentation.
              </p>
            </div>
            <div className="ff-glance-card">
              <p className="cs-label">Result</p>
              <p className="cs-body">
                The navigation went from 7 items to 4, shaped by a 12-person card sort. Body text now passes WCAG AAA, and peer critique confirmed the new structure was easier to follow.
              </p>
            </div>
          </div>
        </header>

        {/* ── 2 · Problem ── */}
        <section id="problem" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">The problem</p>
            <h2 className="ff-heading">The site was built around a template, not the guests.</h2>
            <p className="cs-body">
              Flora &amp; Fauna is a bakery, cafe and supper club in Savannah’s Starland district. It occupies the space where the beloved Back in the Day Bakery used to be, and it honors its predecessor well. In person it’s a local favorite, with 4.7 stars on
              Google. Online, its navigation and experience just didn’t hold up.
            </p>
            <p className="cs-body">
              Links to outside sites weren’t clear and looked like internal pages. The salmon nav text on teal measured 2.0:1 contrast, less than half the 4.5:1 that WCAG AA requires. For a flourishing restaurant, a confusing website can cost a first
              visit.
            </p>
          </div>
          <figure className="ff-figure ff-wide">
            <div className="ff-annotated">
              <Image
                src={`${IMG}/2.png`}
                width={2704}
                height={1442}
                sizes="(max-width: 1100px) 100vw, 1100px"
                alt="The original Flora & Fauna homepage: a large logo in the center of a teal screen, seven nav links split around it, and one Order Bakery Pick-up button"
                className="ff-img"
              />
              <span className="ff-pin" style={{ left: '75%', top: '23%' }}>1</span>
              <span className="ff-pin" style={{ left: '22.7%', top: '23%' }}>2</span>
              <span className="ff-pin" style={{ left: '61.5%', top: '13%' }}>3</span>
            </div>
            <ol className="ff-pin-key">
              <li><span className="ff-pin-num">1</span>Salmon nav text on teal, a very low 2.0:1 contrast.</li>
              <li><span className="ff-pin-num">2</span>A page of partner businesses gets the same weight as the menu.</li>
              <li><span className="ff-pin-num">3</span>The logo fills the first screen. No reservations easily accessible.</li>
            </ol>
          </figure>
        </section>

        {/* ── 3 · Research ── */}
        <section id="research" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Research</p>
            <h2 className="ff-heading">Regulars come to stay and the site wasn’t built for them.</h2>
            <p className="cs-body">
              We looked at 5 review platforms, 4 competitor sites, and local press. Then we spent 6.5 hours on site across 3 field studies in January 2026. These involved observing guests, staff, and the overall environment of the cafe. We then synthesized our notes in an affinity map.
            </p>
          </div>

          <ol className="ff-insights ff-text">
            <li>
              <span className="cs-num">01</span>
              <p className="cs-body">
                <strong>Most guests stay.</strong> People came in groups to catch up or with laptops to work, often for 1–2 hours. Almost no one was in a rush. The site needs to sell the experience and the menu, not a connectionless experience.
              </p>
            </li>
            <li>
              <span className="cs-num">02</span>
              <p className="cs-body">
                <strong>Commuters and frequent guests were in and out.</strong> Some guests simply grabbed a coffee or pastry and left. But they still needed to wait in the long line. Ordering ahead needs to sit front and center.
              </p>
            </li>
            <li>
              <span className="cs-num">03</span>
              <p className="cs-body">
                <strong>Competitors tell their story, Flora &amp; Fauna didn’t.</strong> Each of the 4 competitor
                sites had something F&amp;F lacked: an origin story, team bios, or purposeful photography. F&amp;F’s own history really only showed up in press coverage. This only further added to disinterest in the site.
              </p>
            </li>
          </ol>

          <figure className="ff-figure ff-text">
            <Image
              src={`${IMG}/affinity-crop.jpg`}
              width={2402}
              height={2776}
              sizes="(max-width: 768px) 100vw, 680px"
              alt="Affinity map clusters: dine-in, customer use of space, what people are ordering, and notes for design"
              className="ff-img"
            />
          </figure>

          <div className="ff-text">
            <p className="cs-body">
              We turned these findings into three customer archetypes that guided every screen.
            </p>
          </div>
          <div className="ff-archetypes ff-wide">
            {archetypes.map((a, i) => (
              <article className="ff-archetype" key={a.name}>
                <p className="cs-label">Archetype {i + 1}</p>
                <h3 className="ff-archetype-name">{a.name}</h3>
                <p className="cs-body">{a.who}</p>
                <ul className="ff-archetype-needs">
                  {a.needs.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <p className="ff-archetype-site">
                  <span>What it means for the site</span>
                  {a.site}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ── 4 · Card sort ── */}
        <section id="card-sort" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">The card sort</p>
            <h2 className="ff-heading">Twelve people showed us our navigation was still too crowded.</h2>
            <p className="cs-body">
              Our first redesign of the sitemap trimmed the nav to six items. However, we kept F &amp; F’s five partner names (Strange Bird,
              Farm Bluffton, Common Thread, Farm Hospitality Group and Rootstock Community Foundation) in the About drop down. We
              suspected guests wouldn’t know what those were, so we ran an open card sort with 12 participants in
              person, sorting 17 cards.
            </p>
            <p className="cs-body">
              The confusion of the extra restaurants pushed us to figure out where they really fit best. Only half of our participants put them in one group. Those who did gave it names as varied as “community,” “locations,” “friends” and “companies.” People could tell the partners were
              related, but not what they were.
            </p>
          </div>

          <AgreementBars />

          <div className="ff-text">
            <p className="cs-body">
              So the partners left the top nav and moved under About › Our Partners. The final navigation was reduced to four items: <strong>Reservations, Menus, About, Ordering &amp; More</strong>.
            </p>
          </div>

          <SitemapEvolution />

          <figure className="ff-figure ff-text">
            <div className="ff-annotated">
              <Image
                src={`${IMG}/p8-board.jpg`}
                width={3423}
                height={2425}
                sizes="(max-width: 768px) 100vw, 680px"
                alt="Participant 8’s card sort board with groups named Menu, about us, ordering and more, and our family"
                className="ff-img"
              />
              <span className="ff-circle" style={{ left: '41.3%', top: '1.8%', width: '17.5%', height: '14.8%' }} aria-hidden="true" />
            </div>
            <figcaption className="cs-caption">
              The card sort board that brought us the “Ordering &amp; More” nav option.
            </figcaption>
          </figure>
        </section>

        {/* ── 5 · Decisions ── */}
        <section id="decisions" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Design decisions</p>
            <h2 className="ff-heading">Every decision on screen traced back to a guest or a finding.</h2>
          </div>

          {decisions.map((d, i) => (
            <article className="ff-decision" key={d.title}>
              <div className="ff-text">
                <h3 className="ff-decision-title">
                  <span className="cs-num">0{i + 1}</span>
                  {d.title}
                </h3>
                <dl className="ff-det">
                  <div><dt>Decision</dt><dd>{d.decision}</dd></div>
                  <div><dt>Evidence</dt><dd>{d.evidence}</dd></div>
                  <div><dt>Tradeoff</dt><dd>{d.tradeoff}</dd></div>
                </dl>
              </div>
              {d.media && (
                <figure className="ff-figure ff-text">
                  <Image src={d.media.src} width={d.media.w} height={d.media.h} sizes="(max-width: 768px) 100vw, 680px" alt={d.media.alt} className="ff-img" />
                </figure>
              )}
              {d.clip && (
                <figure className="ff-figure ff-text">
                  <div className="ff-img ff-video ff-video--cta">
                    <video src={d.clip.src} width={d.clip.w} height={d.clip.h} autoPlay muted loop playsInline aria-label={d.clip.label} />
                  </div>
                </figure>
              )}
              {d.pair && (
                <figure className="ff-figure ff-wide">
                  <div className="ff-pair">
                    {d.pair.map((p) => (
                      <Image key={p.src} src={p.src} width={p.w} height={p.h} sizes="(max-width: 768px) 100vw, 540px" alt={p.alt} className="ff-img" />
                    ))}
                  </div>
                  <figcaption className="cs-caption">Fun interaction: the light daytime menu and the dark dinner menu show the cafe’s day/night aesthetic difference without a word.</figcaption>
                </figure>
              )}
              {d.video && (
                <figure className="ff-figure ff-wide">
                  <div className="ff-img ff-video">
                    <video src={d.video.src} autoPlay muted loop playsInline aria-label={d.video.label} />
                  </div>
                  <figcaption className="cs-caption">Interaction only reads as interaction when it moves. These are the states I built in the prototype.</figcaption>
                </figure>
              )}
            </article>
          ))}
        </section>

        {/* ── 6 · Iteration ── */}
        <section id="iteration" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Iteration</p>
            <h2 className="ff-heading">Critique gave us our final design.</h2>
            <p className="cs-body">
              We presented each design step to our class for peer critique. Every page shifted closer to its final design with every round.
            </p>
          </div>

          <div className="ff-iter ff-wide">
            {[
              { src: 'iter-wireframe.jpg', label: 'Wireframe', alt: 'Wireframe of the homepage: centered logo in a grey nav, Reserve a Table and Order Ahead halfway down beside image boxes' },
              { src: 'iter-v1.jpg', label: 'Version 1', alt: 'Version 1 homepage: centered logo, empty-chair photo, filled pink Reserve Table and Order Ahead buttons under the hero' },
              { src: 'iter-final.jpg', label: 'Final', alt: 'Final homepage: logo on the left of a dark teal nav, storefront photo, outlined Reserve Table and Order Ahead buttons under the hero' },
            ].map((s) => (
              <figure key={s.src} className="ff-iter-step">
                <Image src={`${IMG}/${s.src}`} width={1512} height={1900} sizes="(max-width: 768px) 100vw, 360px" alt={s.alt} className="ff-img" />
                <figcaption className="ff-iter-label">{s.label}</figcaption>
              </figure>
            ))}
          </div>

          <ul className="ff-callouts ff-text">
            <li>
              <strong>The call to action.</strong> In the wireframe, Reserve and Order Ahead sat halfway down the page. Critique pushed them front and center, directly under the hero.
            </li>
            <li>
              <strong>The nav logo shift.</strong> A centered logo split the nav links unevenly. The final version
              moves it to the left and keeps the four links together.
            </li>
            <li>
              <strong>The text colors and fonts settled.</strong> Critique flagged our font colors, so text was tested by our design team before being implemented. The decision to utilize fonts with better readability was also pushed for and benefited the design.
            </li>
            <li>
              <strong>The nav held.</strong> In critique, classmates agreed the new information
              architecture was significantly easier to follow than the original.
            </li>
          </ul>
        </section>

        {/* ── 7 · Accessibility ── */}
        <section id="accessibility" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Accessibility</p>
            <h2 className="ff-heading">Keeping the brand, fixing the contrast.</h2>
            <p className="cs-body">
              The original nav paired salmon and blue text with a mid-teal background, at 2.0:1 and 1.7:1. That’s
              unreadable for many guests and far below WCAG AA’s 4.5:1. We kept the brand’s hues but moved text onto a deeper teal and cream. Nav text now measures 9.1:1, and body text 9.5:1.
            </p>
          </div>

          <ContrastSwatches />

          <aside className="ff-note ff-text">
            <p className="cs-label">One I’d still fix</p>
            <p className="cs-body">
              My visual designers finalized our palette, and I trusted their call. Reviewing the work for this case
              study, I found that the pink display headings on cream measure 1.9:1, well short of the 3:1 WCAG asks for large text. Pink passes on our dark sections, so if I revisited it, I’d keep pink headings to dark backgrounds.
            </p>
          </aside>
        </section>

        {/* ── 8 · Final design ── */}
        <section id="final" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Final design</p>
            <h2 className="ff-heading">The finished site.</h2>
          </div>
          <Image
            src={`${IMG}/7.png`}
            width={2322}
            height={1340}
            sizes="(max-width: 1100px) 100vw, 1100px"
            alt="Final design screens"
            className="cs-full-img ff-final-img"
          />
          <div className="ff-cta">
            <a href={PROTOTYPE_URL} className="btn" target="_blank" rel="noopener noreferrer">prototype</a>
          </div>
        </section>

        {/* ── 9 · Reflection ── */}
        <section id="reflection" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Reflection</p>
            <h2 className="ff-heading">What I’d do beyond our brief.</h2>
            <ul className="ff-reflect">
              <li>
                <strong>Mobile is next.</strong> We designed for desktop only, but a cafe site often gets checked on a phone on the way there. That’s the first thing I’d design.
              </li>
              <li>
                <strong>Test with real guests and measure it.</strong> Our feedback came from peer critique. Next I’d run task-based usability tests with cafe guests, ensuring the next round of decisions
                has numbers behind it.
              </li>
            </ul>
          </div>
        </section>

        <div className="cs-return">
          <Link href="/work" className="btn">return</Link>
        </div>

      </div>
    </main>
  );
}
