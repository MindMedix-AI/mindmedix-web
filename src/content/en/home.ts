export const homeEn = {
  meta: {
    title: 'Hospital Workforce Intelligence for European Hospitals | MindMedix AI',
    description:
      'MindMedix AI connects hospital workforce data to predictive intelligence, operational planning and coordinated staffing workflows alongside existing systems.',
  },
  nav: {
    platform: 'Platform',
    problem: 'The Problem',
    how: 'How it works',
    product: 'Product',
    hospitals: 'Hospitals',
    agencies: 'Staffing agencies',
    integrations: 'Integrations',
    security: 'Security & AI',
    evidence: 'Research',
    founder: 'Founder',
    pilot: 'Pilot programme',
    faq: 'FAQ',
    contact: 'Contact',
    requestPilot: 'Request a Hospital Pilot',
    explorePlatform: 'Explore the Platform',
  },
  hero: {
    kicker: null as string | null,
    headline: 'Anticipate workforce pressure. Make better staffing decisions.',
    subheadline:
      'MindMedix connects hospital workforce data to predictive intelligence, operational planning and coordinated staffing workflows — alongside your existing systems.',
    ctas: [
      { label: 'Explore the Platform', href: '/platform' },
      { label: 'Request a Hospital Pilot', href: '/contact?interest=pilot' },
    ],
    assurance: 'Operational workforce intelligence for European hospitals — not a clinical decision system.',
    pillars: [
      { title: 'Predict', body: 'Forecast capacity before pressure becomes a shift.' },
      { title: 'Plan', body: 'Turn data into operational scenarios.' },
      { title: 'Coordinate', body: 'Align internal and approved staffing capacity.' },
      { title: 'Measure', body: 'Track outcomes, not intentions.' },
    ],
  },
  problem: {
    label: 'The Institutional Problem',
    title: 'Workforce strain builds quietly — until the shift is already understaffed.',
    copy: 'Hospital operations are reactive under pressure. Staffing decisions are made after the fact, from fragmented operational data, without a coordinated view of capacity. The result is predictable: pressure accumulates, standards drift, and the response falls behind the risk.',
    points: [
      {
        title: 'Reactive scheduling',
        body: 'Capacity decisions are made after the fact, once the strain is already visible in the schedule.',
      },
      {
        title: 'Fragmented operational data',
        body: 'Workforce, rostering, attendance and finance systems often speak different languages and stop at the boundary.',
      },
      {
        title: 'Capacity without coordination',
        body: 'Demand can be modelled without supply ever being coordinated — and the two are rarely held together.',
      },
      {
        title: 'Resilience without measurement',
        body: 'Burnout and capacity risk are monitored, but rarely measured as organisational performance.',
      },
    ],
  },
  platform: {
    label: 'The Platform',
    title: 'One operational layer, four capabilities.',
    subtitle: 'MindMedix operates as an intelligence layer alongside existing hospital HR, rostering and workforce management systems.',
    capabilities: [
      {
        id: 'predictive',
        index: '01',
        name: 'Predictive Workforce Intelligence',
        body: 'Forecast staffing pressure across wards and shifts before it materialises, from workforce data already present in operational systems.',
      },
      {
        id: 'resilience',
        index: '02',
        name: 'Workforce Resilience',
        body: 'Aggregate workforce resilience monitoring to see where a system is holding and where it is beginning to buckle.',
      },
      {
        id: 'optimization',
        index: '03',
        name: 'Workforce Scenario Optimisation',
        body: 'Run capacity scenarios — staffing mixes, shift patterns, overtime and agency dependency — against the same data.',
      },
      {
        id: 'coordination',
        index: '04',
        name: 'Staffing Coordination',
        body: 'Coordinate internal and approved staffing agency capacity within the operational workflow, with clear accountability.',
      },
    ],
  },
  howItWorks: {
    label: 'How MindMedix Works',
    title: 'From data to decision in six steps.',
    steps: [
      { key: 'Connect', name: 'Connect', body: 'Ingest anonymised operational workforce data from existing HR and rostering systems.' },
      { key: 'Analyse', name: 'Analyse', body: 'Assess organisational health and capacity across the operation.' },
      { key: 'Forecast', name: 'Forecast', body: 'Model future workforce pressure by ward, shift and scenario.' },
      { key: 'Evaluate', name: 'Evaluate', body: 'Compare scenarios against operational constraints and risk tolerance.' },
      { key: 'Coordinate', name: 'Coordinate', body: 'Plan staffing workflows across internal and approved agency capacity.' },
      { key: 'Measure', name: 'Measure', body: 'Track operational outcomes against the baseline.' },
    ],
  },
  product: {
    label: 'The Product Experience',
    title: 'A planning surface for decisions that are already due.',
    body: 'The experience is built around the moment of decision: a ward-level horizon, a scenario, a staffing plan, an outcome. Illustrative data is used in previews — the planning logic itself is not a mock.',
    blocks: [
      { id: 'horizon', name: 'Ward horizon', body: 'A forward-looking capacity view per ward and shift.' },
      { id: 'scenarios', name: 'Scenarios', body: 'What-if staffing configurations evaluated against operational constraints.' },
      { id: 'coordination', name: 'Coordination', body: 'Internal vs. approved agency capacity allocation.' },
      { id: 'outcomes', name: 'Outcomes', body: 'Measured impact on capacity, escalation and resilience.' },
    ],
  },
  hospitals: {
    label: 'Hospital Use Cases',
    title: 'Built for the wards and shifts that break first.',
    cases: [
      { id: 'emergency', name: 'Emergency departments', body: 'Capacity forecasting ahead of demand surges.' },
      { id: 'inpatient', name: 'Inpatient wards', body: 'Aggregate resilience monitoring across units.' },
      { id: 'surgical', name: 'Surgical programmes', body: 'Theatre capacity and staffing coordination.' },
      { id: 'maternity', name: 'Maternity & critical care', body: 'Risk-aware planning for high-acuity pathways.' },
    ],
  },
  agencies: {
    label: 'Staffing Agency Collaboration',
    title: 'Coordinate approved external capacity.',
    copy: 'MindMedix supports coordination of approved staffing agencies as part of the operational workflow — capacity offered, coverage mapped, accountability retained.',
    planned: [
      { name: 'Agency coverage matching', body: 'Planned capability to match agency offers to forecasted gaps.' },
      { name: 'Compliance-aware sourcing', body: 'Planned workflow for approved agency usage and oversight.' },
    ],
    note: 'Capabilities marked as planned are not available for deployment today.',
  },
  integration: {
    label: 'Integration Architecture',
    title: 'An intelligence layer, not a replacement system.',
    copy: 'MindMedix sits alongside existing hospital HR, rostering, attendance and finance systems. Workforce data is ingested as anonymised operational information; planning, coordination and measurement layers sit on top.',
    notes: [
      'No clinical data is used.',
      'Existing systems remain the source of record.',
      'Integration is data-first, not system-replacement.',
    ],
  },
  security: {
    label: 'Security, Privacy & Responsible AI',
    title: 'Operational intelligence, governed by design.',
    items: [
      { title: 'Privacy first', body: 'Operational metadata only — no clinical data.' },
      { title: 'EU data context', body: 'Processing within European regulatory frameworks.' },
      { title: 'Human in the loop', body: 'Decisions remain with operational leadership.' },
      { title: 'Responsible AI', body: 'Governance, auditability and oversight.' },
    ],
  },
  evidence: {
    label: 'Research & Evidence',
    title: 'Transparent by design.',
    body: 'MindMedix publishes the methodology behind its evaluation approach: data provenance, validation methodology, limitations and review process. Performance figures are published only where they are documented and verifiable.',
    points: [
      { title: 'Methodology transparency', body: 'Evaluation approach is documented alongside product capability.' },
      { title: 'Limitations', body: 'Known boundaries of the approach are stated explicitly.' },
      { title: 'Oversight', body: 'Human review remains part of the loop.' },
    ],
  },
  founder: {
    label: 'Founder’s Message',
    title: 'A mission for the people who hold the shift.',
    message:
      'Hospitals do not run out of beds. They run out of warning. MindMedix exists to make that warning impossible to miss — by turning workforce data into foresight, planning and coordinated action, alongside the systems hospitals already use.',
    role: 'Founder & CEO',
    affiliation: 'MindMedix AI',
  },
  pilot: {
    label: 'Founding Hospital Pilot Programme',
    title: 'Eight weeks. One ward. A forecast you can check.',
    steps: [
      { key: '1', title: 'You give us the data', body: 'Anonymised export from your workforce systems.' },
      { key: '2', title: 'We run the model', body: 'Evaluation against your operational context.' },
      { key: '3', title: 'You decide', body: 'Review, validate, adopt or stop. No cost if it does not fit.' },
    ],
    cta: 'Request a Hospital Pilot',
  },
  faq: {
    label: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What is MindMedix AI?',
        a: 'MindMedix AI is a hospital workforce intelligence platform that connects workforce data to predictive intelligence, operational planning and coordinated staffing workflows.',
      },
      {
        q: 'Does MindMedix use clinical data?',
        a: 'No. The platform operates on anonymised operational workforce information. It is an operational intelligence layer, not a clinical decision system.',
      },
      {
        q: 'How does it work alongside existing systems?',
        a: 'MindMedix operates as an intelligence layer alongside existing HR, rostering and workforce management systems, using workforce data already present in operational environments.',
      },
      {
        q: 'Is there a pilot programme?',
        a: 'Yes. The founding hospital pilot programme is open through the contact flow, with clearly defined scope and no obligation.',
      },
    ],
  },
  finalCta: {
    label: 'Ready when you are',
    title: 'Anticipate workforce pressure. Make better staffing decisions.',
    body: 'Join the founding hospital pilot programme and put foresight at the centre of operational planning.',
    cta: 'Request a Hospital Pilot',
  },
}

export type HomeEn = typeof homeEn
export default homeEn
