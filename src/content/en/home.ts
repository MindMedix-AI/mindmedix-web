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
      { key: 'Connect', name: 'Connect', body: 'Ingest an agreed, defined operational workforce dataset from existing HR and rostering systems, with scope confirmed during evaluation.' },
      { key: 'Analyse', name: 'Analyse', body: 'Assess organisational patterns and capacity across the operation using the agreed operational dataset.' },
      { key: 'Forecast', name: 'Forecast', body: 'Model future workforce pressure by ward, shift and scenario for operational review.' },
      { key: 'Evaluate', name: 'Evaluate', body: 'Compare scenarios against operational constraints and risk tolerance.' },
      { key: 'Coordinate', name: 'Coordinate', body: 'Plan staffing workflows across internal and approved agency capacity, with human review.' },
      { key: 'Measure', name: 'Measure', body: 'Track operational outcomes against the agreed baseline.' },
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
    copy: 'MindMedix sits alongside existing hospital HR, rostering, attendance and finance systems. Workforce data is ingested as an agreed operational dataset; planning, coordination and measurement layers sit on top.',
    notes: [
      'Data scope, including any clinical-data exclusion, is defined with the hospital during evaluation.',
      'Existing systems remain the source of record.',
      'Integration is designed to be data-first, not system-replacement.',
    ],
  },
  security: {
    label: 'Security, Privacy & Responsible AI',
    title: 'Operational intelligence, governed by design.',
    items: [
      { title: 'Data scope and minimisation', body: 'Operational workforce data scope is defined and minimised with the hospital before evaluation or pilot.' },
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
    label: 'Founding Hospital Pilot Programme',
    title: 'Eight weeks. One ward. An evaluation you can review.',
    steps: [
      { key: '1', title: 'Initial readiness assessment', body: 'Confirm the participating ward, stakeholders, operational objectives, and evaluation readiness.' },
      { key: '2', title: 'Agreed data scope and baseline', body: 'Define the minimum operational data scope, transfer method, safeguards, and baseline with hospital stakeholders.' },
      { key: '3', title: 'Operational evaluation', body: 'Run the agreed evaluation within the defined single-ward scope and operational context.' },
      { key: '4', title: 'Hospital stakeholder review', body: 'Review findings, workflow fit, limitations, and governance considerations with the hospital team.' },
      { key: '5', title: 'Results, limitations, and decision', body: 'Document results and limitations; the hospital decides whether to adopt, extend, or stop.' },
    ],
    cta: 'Request a Hospital Pilot',
  },
  faq: {
    label: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What is MindMedix AI?',
        a: 'MindMedix AI is a hospital workforce intelligence platform designed to support predictive workforce intelligence, operational planning, and coordinated staffing workflows alongside existing hospital systems.',
      },
      {
        q: 'What data is required for an initial evaluation?',
        a: 'The required data scope is defined with the hospital during initial evaluation. It typically focuses on operational workforce information, with IT and data protection review before any pilot.',
      },
      {
        q: 'How does it work alongside existing systems?',
        a: 'MindMedix is designed as an intelligence layer alongside existing HR, rostering, and workforce management systems. Integration scope and transfer method are confirmed during evaluation.',
      },
      {
        q: 'How are security, privacy, and governance reviewed?',
        a: 'Data scope, transfer method, access controls, retention, and governance requirements are reviewed with the hospital’s IT and data protection stakeholders before any pilot. Any compliance positioning should be confirmed through formal assessment.',
      },
      {
        q: 'What does the pilot programme involve?',
        a: 'The founding hospital pilot programme is structured as a bounded evaluation with agreed scope, data, baseline, and review points. At the end, the hospital decides whether to adopt, extend, or stop.',
      },
      {
        q: 'What is the current product maturity?',
        a: 'Predictive Workforce Intelligence is a prototype, Workforce Resilience and Workforce Scenario Optimisation are under validation, and Staffing Coordination is in development. Capabilities and roadmap items are labelled clearly on the Platform page.',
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
