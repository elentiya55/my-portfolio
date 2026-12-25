import Image from 'next/image';
import Link from 'next/link';
import StickyBackArrow from '@/components/StickyBackArrow';
import ProgressNav from '@/components/case-study/ProgressNav';
import ProjectMeta from '@/components/case-study/ProjectMeta';
import { HowItWorks, PhoneRow, PlateCompare, SupplyDots, type Phone } from '@/components/case-study/ScadRideCharts';

const IMG = '/case-studies/project-2';
const PROTOTYPE_URL =
  'https://www.figma.com/proto/905SPN5tltkiU2ke9fyWM9/Mobile-App?node-id=235-410&p=f&viewport=207%2C162%2C0.1&t=AMgaxggeYhBQHKPs-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=235%3A410&page-id=2%3A2';

const meta = [
  { title: 'Role', lines: ['Project Manager', 'UX/UI Designer'] },
  { title: 'Team', lines: ['4 students'] },
  { title: 'Timeline', lines: ['2 Weeks'] },
  { title: 'Tools', lines: ['Figma', 'Google Forms'] },
  { title: 'Methods', lines: ['Survey', 'SCAMPER', 'Peer critique'] },
];

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'ideas', label: 'Five Ideas' },
  { id: 'concept', label: 'Concept' },
  { id: 'trust', label: 'Decisions' },
  { id: 'final', label: 'Final Design' },
  { id: 'reflection', label: 'Reflection' },
];

const stats = [
  { n: 9, label: 'weren’t satisfied with their current transportation options. Only 2 were.' },
  { n: 12, label: 'had no car on campus.' },
  { n: 13, label: 'wanted a different or more reliable option. No one said no.' },
];

const ideas = [
  { name: 'Car rental', note: 'Getting around without a car affects classes, events, and supply runs.', chosen: true },
  { name: 'Free art-supply cabinet' },
  { name: 'Dorm mail drop-off' },
  { name: 'Parking reservations' },
  { name: 'Fixing the Passio GO! bus app' },
];

const rolePhones: Phone[] = [
  { src: '02-role', cap: 'Pick a role', alt: 'SCADride start screen with two buttons: Driver and Passenger' },
  { src: '03-rider-home', cap: 'Riders browse and reserve', alt: 'Passenger home: a search bar and a list of available rides from student drivers' },
  { src: '11-driver-rides', cap: 'Drivers post and manage', alt: 'Driver My Rides screen: a list of posted trips and a plus button to add another' },
];

const trustPhones: Phone[] = [
  { src: '01-terms', cap: 'First screen', alt: 'Welcome screen asking the user to read and accept the terms and conditions', pins: [{ n: 1, left: '0%', top: '57.5%' }] },
  { src: '10-rider-profile', cap: 'Rider profile', alt: 'Rider profile showing 15 rides taken, 0 rider infractions, and a 5 out of 5 rating', pins: [{ n: 2, left: '100%', top: '26%' }] },
  { src: '17-driver-profile', cap: 'Driver profile', alt: 'Driver profile showing 20 rides given, a 4.8 out of 5 rating, and the car’s make and color', pins: [{ n: 3, left: '100%', top: '32.5%' }] },
];

const flows: { title: string; sub: string; phones: Phone[] }[] = [
  {
    title: 'Reserve a carpool seat',
    sub: 'Two taps from a ride card to a confirmed seat.',
    phones: [
      { src: '03-rider-home', cap: 'Browse open rides', alt: 'Passenger home with available rides listed by driver, place, time, and open seats' },
      { src: '04-ride-details', cap: 'Check the driver and car', alt: 'Ride details: driver Victoria, 5 out of 5 rating, black Hyundai Kona, place, date, time, and a Reserve a seat button' },
      { src: '05-reserved', cap: 'Seat confirmed', alt: 'Successfully reserved message with a View now button' },
      { src: '06-rider-rides', cap: 'Saved in My Rides', alt: 'My Rides screen listing the rider’s two reserved rides' },
    ],
  },
  {
    title: 'Request a bus seat',
    sub: 'Seats are requested one way at a time, so the return trip is its own booking.',
    phones: [
      { src: '07-bus-form', cap: 'Open the SCAD tab', alt: 'SCAD tab with an empty form to schedule a bus ride and one pending ride' },
      { src: '08-bus-filled', cap: 'Set the trip', alt: 'The form filled in: River, from Lucas Theatre, April, Saturday 11, 8:00' },
      { src: '09-bus-pending', cap: 'Request pending', alt: 'The new River trip added to the list of pending rides' },
    ],
  },
  {
    title: 'Post and manage a ride',
    sub: 'Cancelling notifies every passenger automatically.',
    phones: [
      { src: '11-driver-rides', cap: 'See posted rides', alt: 'Driver My Rides screen with a plus button' },
      { src: '12-add-ride', cap: 'Add a ride', alt: 'Add Ride form with a place, date, time, and number of available seats' },
      { src: '14-driver-details', cap: 'View or cancel', alt: 'Ride details for the driver with View passengers and Cancel trip buttons' },
      { src: '15-cancelled', cap: 'Passengers notified', alt: 'Trip successfully cancelled: a notification has been sent to your passengers' },
    ],
  },
];

export default function Project2Page() {
  return (
    <main className="page-content cs-page ff-page">
      <StickyBackArrow />
      <ProgressNav sections={sections} />

      <div className="cs-inner ff-inner">

        {/* ── 0 · Hero ── */}
        <header id="overview" className="ff-section ff-hero">
          <h1 className="cs-title">SCADride</h1>
          <p className="ff-outcome">
            A carpool and bus-booking app that helps SCAD students without cars get where they need to go, safely. Designed in two weeks.
          </p>
          <Image
            src={`${IMG}/1.png`}
            width={2020}
            height={1012}
            sizes="(max-width: 1100px) 100vw, 1100px"
            loading="eager"
            alt="Three SCADride screens on phones: role select, available rides, and My Rides"
            className="cs-hero-img ff-hero-img"
          />
          <ProjectMeta items={meta} />

          {/* ── 1 · At a glance ── */}
          <div className="ff-glance">
            <div className="ff-glance-card">
              <p className="cs-label">Problem</p>
              <p className="cs-body">
                12 of the 17 students I surveyed had no car on campus, and 10 of 17 weren’t satisfied with SCAD buses. Students were often late to many classes or events, sometimes missing them entirely.
              </p>
            </div>
            <div className="ff-glance-card">
              <p className="cs-label">My role</p>
              <p className="cs-body">
                I managed our 4-person team:<br />I wrote the survey, designed every flow and screen from lo-fi to a clickable hi-fi prototype, and ran our team’s deadlines.
              </p>
            </div>
            <div className="ff-glance-card">
              <p className="cs-label">Outcome</p>
              <p className="cs-body">
                A concept with two ways to ride, student carpools and a student-driven bus line. More importantly, we built it with safety rules for riders and drivers.
              </p>
            </div>
          </div>
        </header>

        {/* ── 2 · Problem ── */}
        <section id="problem" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">The problem</p>
            <h2 className="ff-heading">Most students don’t have a car, and they don’t trust the bus.</h2>
            <p className="cs-body">
              SCAD runs a bus system, but students told us it’s unreliable and doesn’t have stops where they need to go. I built a 15-question survey and got 17 responses from students across years and residence halls.
            </p>
          </div>
          <ul className="ff-stats sr-stats">
            {stats.map((s) => (
              <li key={s.n}>
                <span className="ff-stat-num">{s.n}<small>of 17</small></span>
                <span className="ff-stat-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── 3 · Five ideas ── */}
        <section id="ideas" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">From five ideas to one</p>
            <h2 className="ff-heading">We picked the problem with the widest reach.</h2>
            <p className="cs-body">
              The brief was open: “There must be a better way!” We brainstormed five campus frustrations, then pushed them through SCAMPER and 20 sketches. Transportation won because it affects more of our college experience than we realize.
            </p>
          </div>
          <ul className="sr-ideas">
            {ideas.map((d) => (
              <li key={d.name} className={d.chosen ? 'is-chosen' : undefined}>
                <span className="sr-idea-name">{d.name}</span>
                {d.note && <span className="sr-idea-note">{d.note}</span>}
                {d.chosen && <span className="sr-idea-tag">Became SCADride</span>}
              </li>
            ))}
          </ul>
          <figure className="ff-figure ff-text">
            <Image
              src={`${IMG}/sketches-crop.png`}
              width={882}
              height={606}
              sizes="(max-width: 768px) 100vw, 680px"
              alt="Pencil sketches of five SCADride app screens with notes and arrows between them"
              className="ff-img"
            />
            <figcaption className="cs-caption">Part of my 20 sketches: the rough draft of the app’s screens and their flows.</figcaption>
          </figure>
        </section>

        {/* ── 4 · Concept ── */}
        <section id="concept" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">The concept</p>
            <h2 className="ff-heading">Two ways to ride, one app.</h2>
            <p className="cs-body">
              Carpooling is an obvious answer that students rarely use, because there’s no safe, organized way to arrange rides. SCADride puts two options in one place.
            </p>
          </div>
          <HowItWorks />
          <div className="ff-text sr-gap">
            <p className="cs-body">
              <strong>The survey showed why the SCADride bus option matters.</strong> Only 5 of 17 students had a car, and only 2 of those 5 would be willing to drive for compensation. A carpool network alone would have far more riders than drivers.
            </p>
            <p className="cs-body">
              The bus line eases that demand because it doesn’t depend on who owns a car. Of the 12 students without a car, 9 would want to reserve a bus seat and none were against the introduction of SCADride buses.
            </p>
          </div>
          <SupplyDots />
        </section>

        {/* ── 5 · Trust ── */}
        <section id="trust" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Designing for trust</p>
            <h2 className="ff-heading">Safety was a design input, not a disclaimer.</h2>
            <p className="cs-body">
              Before designing screens, we named three risks: student safety, program abuse, and accountability. These decisions answer them.
            </p>
          </div>

          <article className="ff-decision">
            <div className="ff-text">
              <h3 className="ff-decision-title"><span className="cs-num">01</span>Verify before you get in.</h3>
              <dl className="ff-det">
                <div><dt>Decision</dt><dd>The application login requires students to use their SCAD SSO, so people outside of SCAD can’t get in. Before reserving, riders see the driver’s photo, first name, and rating, plus the car’s photo, make, model, and color.</dd></div>
                <div><dt>Why</dt><dd>All students need to know that they’re utilizing rides from other students. The driver information provided allows riders to confirm it’s the right person and the right car at pickup.</dd></div>
                <div><dt>Critique</dt><dd>My first hi-fi showed partial license plates. Peer critique pointed out that even part of a plate could let a stranger track down a student’s car, so I removed plates entirely.</dd></div>
              </dl>
            </div>
            <PlateCompare />
          </article>

          <article className="ff-decision">
            <div className="ff-text">
              <h3 className="ff-decision-title"><span className="cs-num">02</span>Rules with consequences, agreed to up front.</h3>
              <dl className="ff-det">
                <div><dt>Decision</dt><dd>No one rides before accepting the terms, and every rider profile shows an infraction count next to the rating.</dd></div>
                <div><dt>Why</dt><dd>Our risk mapping flagged no-shows and misconduct, and students were open to rules: 16 of 17 agreed to a liability waiver, and 15 of 17 accepted fines for breaking a driver’s rules. And because of the infraction information available, drivers can remove you from their car, further incentivizing riders to follow the policies.</dd></div>
                <div><dt>Tradeoff</dt><dd>More steps before your first ride, in exchange for trust in every ride after that.</dd></div>
              </dl>
            </div>
            <figure className="ff-figure ff-wide">
              <PhoneRow phones={trustPhones} />
              <ol className="ff-pin-key">
                <li><span className="ff-pin-num">1</span>Accept the terms before going any further.</li>
                <li><span className="ff-pin-num">2</span>Infractions are visible, so behavior has a record.</li>
                <li><span className="ff-pin-num">3</span>Riders rate drivers, so trust goes both ways.</li>
              </ol>
            </figure>
            <div className="sr-policies">
              <div className="ff-glance-card">
                <p className="cs-label">Main Rider policies</p>
                <ul className="ff-reflect">
                  <li>Three infractions mean a two-month suspension.</li>
                  <li>Cancelling once the driver is within 5 minutes carries a cost.</li>
                  <li>Enough misconduct would put your profile under review, and you could be removed from the program.</li>
                </ul>
              </div>
              <div className="ff-glance-card">
                <p className="cs-label">Main Driver policies</p>
                <ul className="ff-reflect">
                  <li>Every driver must have a valid driver’s license and pass a Georgia driving test to be verified as a driver.</li>
                  <li>Every car must have an up-to-date inspection.</li>
                </ul>
              </div>
            </div>
          </article>

          <article className="ff-decision">
            <div className="ff-text">
              <h3 className="ff-decision-title"><span className="cs-num">03</span>Pick a role first.</h3>
              <dl className="ff-det">
                <div><dt>Decision</dt><dd>During onboarding, the app opens with “Driver” or “Passenger.” From there, students use their SCAD SSO to sign in, and once their accounts are verified they can use the application. Each role gets its own screens, and drivers control a lot more of the experience than riders.</dd></div>
                <div><dt>Why</dt><dd>Riders can browse and reserve. Drivers can post trips, see their passengers, and cancel.</dd></div>
              </dl>
            </div>
            <figure className="ff-figure ff-wide"><PhoneRow phones={rolePhones} /></figure>
          </article>

          <article className="ff-decision">
            <div className="ff-text">
              <h3 className="ff-decision-title"><span className="cs-num">04</span>Drivers are compensated inside SCAD.</h3>
              <dl className="ff-det">
                <div><dt>Decision</dt><dd>Drivers have a choice of earning Dining Dollars, Ex Libris credit, or having a fraction of a dollar based on trip money put on a gas-money-only card.</dd></div>
                <div><dt>Why</dt><dd>It keeps the service inside systems the school already runs. Without money that’s accessible outside of the school, drivers aren’t able to abuse the program.</dd></div>
                <div><dt>Drawback</dt><dd>Only 2 of the 5 car owners we were able to survey agreed to drive for this compensation. Our driver incentive would need more work.</dd></div>
              </dl>
            </div>
          </article>
        </section>

        {/* ── 6 · Final design ── */}
        <section id="final" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Final design</p>
            <h2 className="ff-heading">Three flows, from first tap to confirmed.</h2>
          </div>
          {flows.map((f) => (
            <figure className="sr-flow" key={f.title}>
              <figcaption className="ff-text">
                <h3 className="sr-flow-title">{f.title}</h3>
                <p className="cs-body">{f.sub}</p>
              </figcaption>
              <PhoneRow phones={f.phones} arrows />
            </figure>
          ))}
          <div className="ff-cta">
            <a href={PROTOTYPE_URL} className="btn" target="_blank" rel="noopener noreferrer">prototype</a>
          </div>
        </section>

        {/* ── 7 · Reflection ── */}
        <section id="reflection" className="ff-section">
          <div className="ff-text">
            <p className="cs-label">Reflection</p>
            <h2 className="ff-heading">We didn’t usability test, but here’s what I’d rework first.</h2>
            <p className="cs-body">
              This was a two-week project in a foundations course, so our feedback came from peer critique, not task-based testing. Critique raised a couple of issues. I fixed the largest concern for student safety by removing license plates, but there’s still more to refine.
            </p>
            <ul className="ff-reflect sr-reflect">
              <li><strong>Test the booking flow.</strong> Can 5 students without cars find and reserve a ride to a set place and time?</li>
              <li><strong>Add search filters.</strong> Critique asked for a way to filter searches by destination, time, and open seats, rather than scrolling through a “bulletin board”.</li>
              <li><strong>Work out the legal side.</strong> A real launch depends on insurance, liability, and how SCAD would vet drivers. More research would need to be completed regarding the program feasibility before reaching a point of presentation.</li>
              <li><strong>Find a real driver incentive.</strong> Our own data says it’s the weakest link. Currently, it lacks draw amongst students. Conducting further surveys and interviews with a wider pool of students with cars would help find a solution.</li>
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
