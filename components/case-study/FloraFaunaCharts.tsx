/* Code-built visuals for the Flora & Fauna case study. */

type Node = { label: string; partner?: boolean; children?: Node[] };
type Tree = { name: string; count: number; note: string; items: Node[] };

const partners = (): Node[] => [
  { label: 'Farm Bluffton', partner: true },
  { label: 'Common Thread', partner: true },
  { label: 'Strange Bird', partner: true },
  { label: 'Rootstock Community Foundation', partner: true },
];

const trees: Tree[] = [
  {
    name: 'Original site',
    count: 7,
    note: 'The restaurant partners get in the way of more important information.',
    items: [
      { label: 'Home', children: [{ label: 'Dinner reservations' }, { label: 'Order bakery pick-up' }] },
      { label: 'F&F Family', partner: true, children: partners() },
      { label: 'About', children: [{ label: 'F&F team' }, { label: 'Press' }] },
      { label: 'Gift cards' },
      { label: 'Dinner reservations' },
      {
        label: 'Menus',
        children: [
          { label: 'Daytime' },
          { label: 'Dinner' },
          { label: 'Beverage' },
          { label: 'Chef’s Sunday supper' },
          { label: 'New Year’s Eve 2025' },
        ],
      },
      { label: 'Catering / private events' },
    ],
  },
  {
    name: 'Our hypothesis',
    count: 6,
    note: 'Partners moved under About, but ways to order is still split three ways',
    items: [
      { label: 'Dinner reservations' },
      { label: 'Online ordering' },
      {
        label: 'Menus',
        children: [{ label: 'Drinks & pastries' }, { label: 'Lunch' }, { label: 'Dinner' }, { label: 'Wine list' }],
      },
      {
        label: 'About',
        children: [
          { label: 'Our story' },
          { label: 'Staff' },
          { label: 'Farm Hospitality Group', partner: true, children: partners() },
          { label: 'Press' },
        ],
      },
      { label: 'Gift cards' },
      { label: 'Catering / private events' },
    ],
  },
  {
    name: 'After the card sort',
    count: 4,
    note: 'Ordering, catering, and gift cards became “Ordering & More”',
    items: [
      { label: 'Reservations' },
      {
        label: 'Menus',
        children: [{ label: 'Drinks & pastries' }, { label: 'Lunch' }, { label: 'Dinner' }, { label: 'Wine list' }],
      },
      {
        label: 'About',
        children: [
          { label: 'Our story' },
          { label: 'Staff' },
          {
            label: 'Farm Hospitality Group',
            partner: true,
            children: [{ label: 'Our partners', partner: true, children: partners() }],
          },
          { label: 'Press' },
          { label: 'FAQ' },
        ],
      },
      {
        label: 'Ordering & More',
        children: [{ label: 'Online ordering' }, { label: 'Catering / private events' }, { label: 'Gift cards' }],
      },
    ],
  },
];

function NodeList({ nodes, depth }: { nodes: Node[]; depth: number }) {
  return (
    <ul className={depth === 0 ? 'ff-tree-top' : 'ff-tree-sub'}>
      {nodes.map((n, i) => (
        <li key={`${n.label}-${i}`}>
          <span className={`ff-node${depth === 0 ? ' ff-node--top' : ''}${n.partner ? ' ff-node--partner' : ''}`}>
            {n.label}
          </span>
          {n.children && <NodeList nodes={n.children} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

export function SitemapEvolution() {
  return (
    <figure className="ff-figure ff-wide">
      <div className="ff-sitemaps">
        {trees.map((t, i) => (
          <div className="ff-sitemap" key={t.name}>
            <div className="ff-sitemap-head">
              <span className="ff-sitemap-count">{t.count}</span>
              <span className="ff-sitemap-name">
                {t.name}
                <span className="ff-sitemap-sub">top-level items</span>
              </span>
              {i < trees.length - 1 && <span className="ff-sitemap-arrow" aria-hidden="true">→</span>}
            </div>
            <NodeList nodes={t.items} depth={0} />
            <p className="ff-sitemap-note">{t.note}</p>
          </div>
        ))}
      </div>
      <figcaption className="cs-caption">
        Follow the <span className="ff-key">highlighted</span> partner pages: they start at the top level and end
        two clicks deep under About, where they no longer compete with information most important to the user.
      </figcaption>
    </figure>
  );
}

const agreement = [
  { label: 'Grouped all four menus together.', value: 12, decided: 'Menus stays one top-level item.' },
  { label: 'Grouped Our Story, Staff, and Press.', value: 10, decided: 'About became one section with sub-pages.' },
  { label: 'Placed “Our partners” with About-type cards.', value: 7, decided: 'Partners became an About sub-page.' },
  { label: 'Grouped online ordering, gift cards, and catering', value: 6, decided: 'Became “Ordering & More”' },
];

export function AgreementBars() {
  return (
    <figure className="ff-figure ff-text">
      <ul className="ff-bars">
        {agreement.map((a) => (
          <li key={a.label} className="ff-bar-row">
            <div className="ff-bar-text">
              <span className="ff-bar-label">{a.label}</span>
              <span className="ff-bar-value">
                {a.value} <span className="ff-bar-of">of 12</span>
              </span>
            </div>
            <div
              className="ff-bar-track"
              role="img"
              aria-label={`${a.value} of 12 participants`}
            >
              <div className="ff-bar-fill" style={{ width: `${(a.value / 12) * 100}%` }} />
            </div>
            <span className="ff-bar-decided">→ {a.decided}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

type Swatch = { fg: string; bg: string; ratio: string; pass: boolean; label: string; tag: string };

const before: Swatch[] = [
  { fg: '#E5A495', bg: '#4D848A', ratio: '2.0', pass: false, label: 'Nav: salmon on teal', tag: 'Fails AA' },
  { fg: '#295A89', bg: '#4D848A', ratio: '1.7', pass: false, label: 'Active link: blue on teal', tag: 'Fails AA' },
  { fg: '#295A89', bg: '#EAC276', ratio: '4.3', pass: false, label: 'Button: blue on yellow', tag: 'Fails AA' },
];

const after: Swatch[] = [
  { fg: '#104569', bg: '#FAF9E7', ratio: '9.5', pass: true, label: 'Body: navy on cream', tag: 'Passes AAA' },
  { fg: '#5C3B35', bg: '#FAF9E7', ratio: '9.3', pass: true, label: 'Body: brown on cream', tag: 'Passes AAA' },
  { fg: '#FAF9E7', bg: '#194B55', ratio: '9.1', pass: true, label: 'Nav: cream on dark teal', tag: 'Passes AAA' },
  { fg: '#F0A192', bg: '#104569', ratio: '4.9', pass: true, label: 'Pink heading on navy', tag: 'Passes AA' },
  { fg: '#F0A192', bg: '#FAF9E7', ratio: '1.9', pass: false, label: 'Pink heading on cream', tag: 'Fails' },
];

function SwatchRow({ title, items }: { title: string; items: Swatch[] }) {
  return (
    <div className="ff-swatch-group">
      <p className="ff-swatch-title">{title}</p>
      <ul className="ff-swatches">
        {items.map((s) => (
          <li key={s.label} className="ff-swatch">
            <div className="ff-swatch-chip" style={{ background: s.bg, color: s.fg }}>
              <span className="ff-swatch-aa">Aa</span>
              <span className="ff-swatch-ratio">{s.ratio}:1</span>
            </div>
            <span className="ff-swatch-label">{s.label}</span>
            <span className={`ff-swatch-tag ${s.pass ? 'is-pass' : 'is-fail'}`}>{s.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContrastSwatches() {
  return (
    <figure className="ff-figure ff-wide">
      <SwatchRow title="Original site" items={before} />
      <SwatchRow title="Final design" items={after} />
    </figure>
  );
}
