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
    pilot: 'Founding Partnership',
    faq: 'FAQ',
    contact: 'Contact',
    requestPilot: 'Founding Hospital Partnership',
    explorePlatform: 'Explore the Platform',
  },
  hero: {
    kicker: null as string | null,
    headline: 'Anticipate workforce pressure. Make better staffing decisions.',
    subheadline:
      'MindMedix is building a hospital workforce decision-intelligence layer that brings together workforce capacity and operational demand signals to forecast staffing gaps, explain emerging pressure and support human-led operational planning alongside existing systems.',
    ctas: [
      { label: 'Explore the Platform', href: '/platform' },
      { label: 'Explore the Founding Partnership', href: '/contact?interest=partnership' },
    ],
    assurance: 'Operational workforce intelligence for European hospitals — not a clinical decision system.',
    pillars: [
      { title: 'Forecast', body: 'Anticipate capacity gaps.' },
      { title: 'Explain', body: 'Understand contributing factors.' },
      { title: 'Simulate', body: 'Compare staffing scenarios.' },
      { title: 'Decide', body: 'Retain human authority.' },
      { title: 'Coordinate', body: 'Support approved capacity.' },
      { title: 'Learn', body: 'Review outcomes over time.' },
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
    title: 'From operational signal to human-led decision.',
    steps: [
      { key: 'Forecast', name: 'Forecast', body: 'Anticipate workforce capacity gaps across wards, shifts, and relevant skill groups using agreed operational demand and available workforce information.' },
      { key: 'Explain', name: 'Explain', body: 'Identify and communicate the operational factors contributing to a projected capacity gap.' },
      { key: 'Simulate', name: 'Simulate', body: 'Compare possible staffing scenarios against coverage requirements, available capacity, and operational constraints.' },
      { key: 'Decide', name: 'Decide', body: 'Enable authorised hospital teams to review trade-offs and retain decision authority.' },
      { key: 'Coordinate', name: 'Coordinate', body: 'Support structured coordination of internal capacity and approved external staffing options, subject to product maturity.' },
      { key: 'Learn', name: 'Learn', body: 'Compare operational outcomes against plans and agreed baselines to inform subsequent planning and evaluation.' },
    ],
  },
  product: {
    label: 'The Product Experience',
    title: 'A planning surface for decisions that are already due.',
    body: 'The experience is built around the moment of decision: a ward-level horizon, a scenario, a staffing plan, an outcome. Values shown in previews are illustrative and should be interpreted according to the capability maturity indicated on this page.',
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
    copy: 'MindMedix sits alongside existing hospital HR, rostering, and workforce management systems. The initial product direction focuses on aggregated workforce capacity and operational demand information; fields, aggregation levels, identifiability, processing arrangements, and safeguards are agreed with each hospital before evaluation.',
    notes: [
      'Data scope is defined with the hospital during evaluation; patient-level clinical data is not an initial product requirement.',
      'Existing systems remain the source of record.',
      'Integration is designed to be data-first, not system-replacement.',
    ],
  },
  security: {
    label: 'Security, Privacy & Responsible AI',
    title: 'Operational intelligence, governed by design.',
    items: [
      { title: 'Data scope and minimisation', body: 'Operational workforce data scope is defined and minimised with the hospital before any evaluation.' },
      { title: 'Processing, access, and retention', body: 'Transfer methods, access controls, and retention arrangements are agreed for the project context and reviewed with hospital stakeholders.' },
      { title: 'Human oversight and accountability', body: 'Operational leaders retain decision authority. MindMedix supports review; it does not independently make staffing decisions.' },
      { title: 'Auditability and governance', body: 'Review workflows, decisions, and governance principles should be traceable and verifiable, with formal assessment where required.' },
    ],
  },
  evidence: {
    label: 'Research & Evidence',
    title: 'Transparent by design.',
    body: 'MindMedix documents its evaluation approach, including data provenance, validation methodology, limitations, and review process. Performance figures are published only where they are documented and verifiable.',
    points: [
      { title: 'Methodology transparency', body: 'The evaluation framework and current documentation status are described alongside product capability.' },
      { title: 'Limitations', body: 'Known boundaries and unvalidated areas are stated explicitly.' },
      { title: 'Oversight', body: 'Human review remains part of the evaluation and decision process.' },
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
    label: 'Founding Hospital Design Partner Programme',
    title: 'Shape workforce decision intelligence with MindMedix.',
    steps: [
      { key: '1', title: 'Explore partnership fit', body: 'Discuss your operational context, priorities, and whether a founding design partnership is a good mutual fit.' },
      { key: '2', title: 'Agree scope, data, and governance', body: 'Define the operational focus, data requirements, safeguards, and governance review needed before any evaluation activity.' },
      { key: '3', title: 'Collaborate on workflows and evaluation', body: 'Contribute operational expertise, review relevant workflows, and shape jointly agreed evaluation objectives and success criteria.' },
      { key: '4', title: 'Review feedback and findings', body: 'Assess workflow fit, limitations, and findings with hospital stakeholders through structured feedback and review.' },
      { key: '5', title: 'Decide next steps together', body: 'Review outcomes and determine next steps together; the hospital retains the decision to continue, extend, or stop.' },
    ],
    cta: 'Discuss a Founding Partnership',
  },
  faq: {
    label: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What is MindMedix AI?',
        a: 'MindMedix AI is building a hospital workforce decision-intelligence layer to help hospitals anticipate workforce capacity gaps, understand operational pressure, evaluate staffing scenarios, and support human-led operational decisions alongside existing systems.',
      },
      {
        q: 'What data is required for an initial evaluation?',
        a: 'The initial product direction focuses on aggregated workforce capacity and operational demand information. Data fields, aggregation levels, identifiability, processing arrangements, and safeguards are assessed and agreed with each hospital before an evaluation.',
      },
      {
        q: 'How does it work alongside existing systems?',
        a: 'MindMedix is designed as an intelligence layer alongside existing HR, rostering, and workforce management systems. It is not intended to replace those systems. Integration scope and transfer method are confirmed during evaluation.',
      },
      {
        q: 'How are security, privacy, and governance reviewed?',
        a: 'Data scope, transfer method, access controls, retention, and governance requirements are reviewed with the hospital’s IT and data protection stakeholders before any evaluation. Any compliance positioning should be confirmed through formal assessment.',
      },
      {
        q: 'What does a hospital evaluation involve?',
        a: 'A hospital evaluation is structured around agreed scope, data, governance, baseline, and review points. Evaluation scope and duration depend on the hospital context and readiness. The hospital retains the decision to adopt, extend, or stop.',
      },
      {
        q: 'What is the current product maturity?',
        a: 'Predictive Workforce Intelligence is a prototype, Workforce Resilience and Workforce Scenario Optimisation are under validation, and Staffing Coordination is in development. Capabilities and roadmap items are labelled clearly on the Platform page.',
      },
    ],
  },
  finalCta: {
    label: 'Institutional engagement',
    title: 'Explore workforce decision intelligence for your hospital.',
    body: 'Discuss how workforce decision intelligence could support your hospital’s operational planning. Evaluation scope, data requirements, and governance are agreed with your team.',
    cta: 'Discuss a Founding Partnership',
  },
}

export type HomeEn = typeof homeEn
export default homeEn
