import Image from 'next/image';

const IMG = '/case-studies/project-2';

/* ── A row of phones with arrows (flows) or without (comparisons) ── */
export type Pin = { n: number; left: string; top: string };
export type Phone = { src: string; alt: string; cap: string; pins?: Pin[] };

export function PhoneRow({ phones, arrows = false }: { phones: Phone[]; arrows?: boolean }) {
  return (
    <ol className={arrows ? 'sr-phones sr-phones--flow' : 'sr-phones'}>
      {phones.map((p, i) => (
          <li className="sr-phone" key={p.src}>
            <div className="ff-annotated">
              <Image
                src={`${IMG}/screens/${p.src}.png`}
                width={670}
                height={1400}
                sizes="(max-width: 600px) 45vw, 260px"
                alt={p.alt}
                className="sr-phone-img"
              />
              {arrows && i < phones.length - 1 && <span className="sr-phone-arrow" aria-hidden="true">→</span>}
              {p.pins?.map((pin) => (
                <span className="ff-pin" key={pin.n} style={{ left: pin.left, top: pin.top }}>{pin.n}</span>
              ))}
            </div>
            <p className="sr-phone-cap">{p.cap}</p>
          </li>
      ))}
    </ol>
  );
}

/* ── How it works: two lanes from one app ── */
const lanes = [
  {
    name: 'Student carpools',
    steps: [
      ['Driver', 'Posts a trip they’re already taking'],
      ['Rider', 'Reserves an open seat'],
      ['Driver', 'Earns Dining Dollars, Ex Libris credit, or a gas card'],
    ],
    needs: 'A student who owns a car',
  },
  {
    name: 'The SCADride bus',
    steps: [
      ['Rider', 'Requests a seat, one way at a time'],
      ['Driver', 'A trained student drives the VW bus as a SCAD job'],
      ['Rider', 'Rides a route designed by themselves and other students'],
    ],
    needs: 'A trained and vetted driver',
  },
];

export function HowItWorks() {
  return (
    <figure className="ff-figure ff-wide sr-how">
      <p className="sr-how-app">One App</p>
      <div className="sr-how-fork" aria-hidden="true" />
      <div className="sr-lanes">
        {lanes.map((l) => (
          <div className="sr-lane" key={l.name}>
            <h3 className="sr-lane-name">{l.name}</h3>
            <ol className="sr-steps">
              {l.steps.map(([who, what], i) => (
                <li key={what}>
                  <span className="sr-step-num">{i + 1}</span>
                  <span><strong>{who}</strong>{what}</span>
                </li>
              ))}
            </ol>
            <p className="ff-archetype-site"><span>What it depends on</span>{l.needs}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ── Supply insight: one dot per surveyed student ── */
const TOTAL = 17;
const supply = [
  { label: 'Have a car on campus', count: 5 },
  { label: 'Have a car and would drive for pay', count: 2 },
  { label: 'Would reserve a seat on the SCADride bus', count: 12 },
];

export function SupplyDots() {
  return (
    <figure className="ff-figure ff-text">
      <ul className="ff-bars">
        {supply.map((s) => (
          <li key={s.label}>
            <div className="ff-bar-text">
              <span className="ff-bar-label">{s.label}</span>
              <span className="ff-bar-value">{s.count} <span className="ff-bar-of">of {TOTAL}</span></span>
            </div>
            <div className="sr-dots" aria-hidden="true">
              {Array.from({ length: TOTAL }, (_, i) => (
                <span key={i} className={i < s.count ? 'is-on' : undefined} />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="cs-caption">Each dot is one of the 17 students I surveyed.</figcaption>
    </figure>
  );
}

/* ── License plates: before and after critique ── */
export function PlateCompare() {
  const card = (before: boolean) => (
    <div className="sr-plate">
      <Image
        src={`${IMG}/plate-card.png`}
        width={574}
        height={283}
        sizes="(max-width: 600px) 100vw, 460px"
        alt={before
          ? 'Ride card showing the driver, trip, car photo, and a partial license plate'
          : 'The same ride card with the license plate removed'}
        className="ff-img"
      />
      {before && <span className="sr-plate-text">Plate: ***3715</span>}
    </div>
  );
  return (
    <figure className="ff-figure ff-wide">
      <div className="ff-pair">
        <div>{card(true)}<p className="ff-iter-label">Before critique</p></div>
        <div>{card(false)}<p className="ff-iter-label">After critique</p></div>
      </div>
      <figcaption className="cs-caption">Even a partial plate can expose a driver. The “before” card is from my first hi-fi screens.</figcaption>
    </figure>
  );
}
