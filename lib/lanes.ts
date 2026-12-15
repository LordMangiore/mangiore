// Services. Each one becomes its own page with a title, description, body
// copy, and a "what's included" list. Keep the copy plain and specific.

export type Lane = {
  slug: string;
  code: string; // short internal id
  title: string; // short nav/heading title
  metaTitle: string; // <title>
  metaDescription: string;
  summary: string; // one line, used on the homepage lane grid
  situation: string; // "where you are" mirror line on the /work page
  lead: string; // opening statement on the lane page
  body: string[]; // body paragraphs
  included: { label: string; detail: string }[]; // what's included spec list
  feature?: boolean; // spans the full row on the homepage grid
};

export const LANES: Lane[] = [
  {
    slug: 'product-design-and-build',
    code: 'A1',
    title: 'Product design & build',
    metaTitle: 'Product Design & Build | Mangiore',
    metaDescription:
      'Web, apps, and platforms taken from idea to shipped. Designed, engineered, and operated to a product standard by the studio that builds and runs its own software.',
    summary:
      'Web apps and platforms, from first sketch to launch and beyond. The same people design it, build it, and keep it running.',
    situation:
      'You have a product idea or an early version, and you need people who can design and build the whole thing.',
    lead: 'We take products from idea to launch, then help keep them running. The same small team designs the interface, writes the code, and sticks around after launch.',
    body: [
      'We run our own product, so we know what it is like to live with a system after the launch announcement. That makes us careful about the decisions that are cheap to make early and expensive to change later.',
      'Because design and engineering happen in the same place, ideas get checked against what is practical to build early on, and technical choices get checked against what people will actually see and use.',
    ],
    included: [
      { label: 'Discovery', detail: 'Product definition, scope, and the shape of the thing before code' },
      { label: 'Design', detail: 'Interface and interaction design, design system, prototypes' },
      { label: 'Engineering', detail: 'Frontend and backend development, built to be maintained' },
      { label: 'Operations', detail: 'Deployment, monitoring, and the work that keeps it alive after launch' },
    ],
  },
  {
    slug: 'systems-and-integrations',
    code: 'A2',
    title: 'Systems & integrations',
    metaTitle: 'Systems & Integrations | Mangiore',
    metaDescription:
      'CMS, CRM, ERP, and payments wired together so they actually behave. The integration work everything else quietly depends on, built and monitored to a product standard.',
    summary:
      'Connecting your CMS, CRM, ERP, and payments so data flows between them correctly and nobody has to re-key it.',
    situation:
      'Your tools almost talk to each other, and someone on the team spends hours copying data between them.',
    lead: 'We connect the systems your business already uses so information moves between them reliably.',
    body: [
      'Over time a business picks up a CMS, a CRM, an ERP, a payment processor, and a handful of smaller tools. Each one works fine on its own, but they rarely agree with each other. The result is duplicate records, manual re-entry, and reports that do not match.',
      'Integrations tend to fail quietly: a webhook that drops, a sync that stops overnight, a total that is off by a few cents. We build them with logging and alerts, so when something breaks you hear about it before a customer does.',
    ],
    included: [
      { label: 'Architecture', detail: 'Integration design across the systems you already run' },
      { label: 'Plumbing', detail: 'APIs, webhooks, and event flows with logging and alerts' },
      { label: 'Data', detail: 'Modeling, migration, and reconciliation so the numbers agree' },
      { label: 'Payments', detail: 'Billing and payment flows wired to behave under real load' },
    ],
  },
  {
    slug: 'digital-modernization',
    code: 'A3',
    title: 'Digital modernization',
    metaTitle: 'Digital Modernization | Mangiore',
    metaDescription:
      'For established businesses: found on search, fast on a phone, and built to convert. Modern without the agency theater, by a studio held to a product standard.',
    summary:
      'For established businesses whose website has fallen behind: faster pages, better search visibility, and a clearer path to getting in touch.',
    situation:
      'You have loyal customers and a good reputation, but your website looks and works like it is ten years old.',
    lead: 'We help established businesses bring their websites up to date: easier to find on search, fast on a phone, and clear about what to do next.',
    body: [
      'An established business has usually solved the hard part already. It has customers, a reputation, and something people want. The website is often what lags behind: slow to load, hard to find, and awkward on a phone, which is where most people will see it first.',
      'Fixing that is mostly practical work: rebuilding pages so they load quickly, structuring content so search engines understand what you sell, and making it obvious how to call, book, or buy. We keep the process simple and explain what we are doing in plain terms.',
    ],
    included: [
      { label: 'Rebuild', detail: 'A site that is fast by construction and reads clearly on a phone' },
      { label: 'Findability', detail: 'Technical SEO and structure so you rank for what you sell' },
      { label: 'Conversion', detail: 'A clear path from visit to customer, measured honestly' },
      { label: 'Foundation', detail: 'Performance, accessibility, and analytics that hold up over time' },
    ],
  },
  {
    slug: 'fractional-product-ownership',
    code: 'A4',
    title: 'Fractional product ownership',
    metaTitle: 'Fractional Product Ownership | Mangiore',
    metaDescription:
      'Senior product direction for teams that need the judgment, not another full-time hire. Strategy, prioritization, and standards held by an operator who ships.',
    summary:
      'Part-time senior product leadership for teams that need someone to set priorities but are not ready for a full-time hire.',
    situation:
      'You have a team and a roadmap, but nobody whose job is deciding what gets built next and why.',
    lead: 'We act as your product lead on a part-time basis, for teams that need senior direction but not a full-time hire.',
    body: [
      'Plenty of teams have good engineers, a roadmap, and a full backlog, and still end up building the wrong things. Often what is missing is one person who owns the priorities, makes the hard calls on scope, and keeps quality from slipping when deadlines get tight. That role does not always need to be full time.',
      'We join your team as product owner for as many hours as the work needs. We set direction, sort priorities, document the quality bar, and stay accountable for the results, the same way we run our own product.',
    ],
    included: [
      { label: 'Direction', detail: 'Product strategy and a roadmap tied to measurable goals' },
      { label: 'Prioritization', detail: 'Hard calls on what ships, what waits, and what gets cut' },
      { label: 'Standards', detail: 'A written bar for quality the team can hold without you in the room' },
      { label: 'Accountability', detail: 'A senior owner on the hook for the result, at a fraction of a hire' },
    ],
  },
  {
    slug: 'platform-transformation',
    code: 'A5',
    feature: true,
    title: 'Platform transformation',
    metaTitle: 'Platform Transformation | Mangiore',
    metaDescription:
      'Replacing the core platform a business runs on, without taking the business offline. Staged cutover, legacy retirement, compliance, and data migration, held to a product standard.',
    summary:
      'Replacing the core system a business runs on, in stages, so operations keep going while the old system is retired.',
    situation:
      'Your core system is older than most of your staff, everything depends on it, and nobody can see a safe way to replace it.',
    lead: 'We replace the platform a business runs on without taking the business offline. The old system is retired gradually, on a planned schedule.',
    body: [
      'The core system usually holds the orders, the money, the legal records, and years of workarounds people built around its limits. Replacing it is as much about planning the order of changes as it is about the new technology, because the business has to keep running the whole time.',
      'We run the old and new systems side by side, keep data in sync between them, and move work over piece by piece once the new system has proven itself. Along the way we handle the less visible parts: tracking every asset through the move, building compliance rules into the system instead of relying on memory, and making sure required paperwork is correct in every jurisdiction you operate in.',
    ],
    included: [
      { label: 'Sequencing', detail: 'A staged rollout that retires the legacy system without ever taking the business offline' },
      { label: 'Core systems', detail: 'ERP, CRM, and the system of record, rebuilt as one source of truth' },
      { label: 'Compliance', detail: 'Rules engines for the tax, title, and transfer obligations that differ by jurisdiction' },
      { label: 'Migration', detail: 'Data bridged, reconciled in both directions, and verified before anything is switched off' },
    ],
  },
];

export function getLane(slug: string): Lane | undefined {
  return LANES.find((l) => l.slug === slug);
}

export function otherLanes(slug: string): Lane[] {
  return LANES.filter((l) => l.slug !== slug);
}
