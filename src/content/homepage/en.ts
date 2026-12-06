export const homepageEn = {
  hero: {
    headline: 'Understand workforce pressure before it becomes an operational problem.',
    lead:
      'MindMedix is building a workforce decision-intelligence platform for hospitals. It connects existing workforce and operational data to uncover emerging capacity risks, investigate their causes, evaluate possible interventions and help hospital teams make better-informed decisions.',
    alongside: 'We work alongside your existing hospital systems. We do not replace them.',
    primary: { label: 'Explore the Platform', href: '/platform' },
    secondary: { label: 'Discuss a Hospital Evaluation', href: '/contact?interest=partnership' },
    assurance: 'Independent workforce intelligence · Existing-system integration · Human-led decisions',
  },
  problem: {
    eyebrow: 'The operational challenge',
    title: 'Hospitals have workforce data. But do they have the intelligence to act on it?',
    lead:
      'Workforce information is distributed across HR, rostering, attendance and operational systems. When pressure appears as disruption in the shift, teams often respond with overtime and temporary coverage rather than a clear view of future capacity, skill mix and the consequences of alternative interventions.',
    points: [
      {
        title: 'Recurring workforce pressure',
        body: 'Repeated staffing disruptions pull managers into short-term coverage decisions. Overtime becomes routine and temporary staffing dependency can grow without a clear view of its operational or financial consequences.',
      },
      {
        title: 'Fragmented information',
        body: 'Workforce data is spread across HR, rostering, attendance and reporting processes, so demand, capacity and skills are rarely visible together.',
      },
      {
        title: 'Hidden capacity risks',
        body: 'A department may look adequately staffed by headcount while the skill mix or experience needed for the shift becomes fragile. That fragility is easy to miss in aggregate reporting.',
      },
      {
        title: 'Limited scenario visibility',
        body: 'Managers need to understand the consequences of possible staffing changes, including disruption to existing routines, before committing to an intervention.'
      },
    ],
  },
  approach: {
    eyebrow: 'The MindMedix approach',
    title: 'From workforce data to informed operational decisions.',
    lead:
      'MindMedix introduces an intelligence layer that connects existing data, analyses emerging patterns and helps hospital teams evaluate possible responses.',
    steps: [
      { name: 'Connect', body: 'Bring together agreed workforce and operational data from existing hospital systems.' },
      { name: 'Understand', body: 'Identify emerging capacity pressure, recurring disruptions and contributing factors.' },
      { name: 'Predict', body: 'Estimate potential future workforce risks using documented analytical methods appropriate to each capability.' },
      {
        name: 'Simulate',
        body: 'Compare alternative workforce scenarios and their operational implications. Financial dimensions depend on reliable data and agreed assumptions.',
      },
      { name: 'Decide', body: 'Present evidence and recommendations for authorised hospital professionals to review.' },
      { name: 'Learn', body: 'Compare actual outcomes with forecasts and agreed operational baselines.' },
    ],
    note:
      'Product capabilities are at different stages of development and validation. This workflow describes the intended platform direction, not a set of deployed capabilities.',
  },
  capabilities: {
    eyebrow: 'Platform capabilities',
    title: 'Four intelligence capabilities. One connected operational view.',
    lead:
      'MindMedix is building workforce decision intelligence for hospitals. Each capability is labelled with its current maturity.',
    items: [
      {
        name: 'Predictive Workforce Intelligence',
        body: 'Forecast where workforce capacity is likely to fall short, using agreed workforce and operational data to anticipate pressure before it appears in the shift.',
        maturity: 'Prototype',
      },
      {
        name: 'Workforce Pressure & Resilience Insights',
        body: 'Explain how pressure develops over time: recurring overtime, temporary staffing dependency, short-notice disruption and aggregate patterns across wards and teams.',
        maturity: 'Under development / validation',
      },
      {
        name: 'Workforce Scenario Simulation',
        body: 'Compare candidate interventions against agreed coverage requirements, availability, skill mix and operational constraints. Financial dimensions are considered only where reliable data and agreed assumptions support them.',
        maturity: 'Under validation',
      },
      {
        name: 'AI-Assisted Workforce Analyst',
        body: 'Support professional review by analysing approved datasets, explaining significant changes and preparing structured briefs for human validation. It does not make staffing decisions.',
        maturity: 'Concept / development',
      },
    ],
    cta: 'Explore Platform Capabilities',
  },
  product: {
    eyebrow: 'Product experience',
    title: 'See the operational picture behind a workforce pressure signal.',
    lead:
      'MindMedix is being designed to help hospital managers move beyond isolated staffing indicators and understand the factors behind emerging operational pressure.',
    badge: 'Illustrative example: Medical ward',
    values: [
      { label: 'Workforce pressure', value: 'Rising' },
      { label: 'Coverage outlook', value: 'Requires review' },
      { label: 'Skill availability', value: 'Potential constraint' },
      { label: 'Overtime trend', value: 'Above historical baseline' },
      { label: 'Scenario comparison', value: 'Available for review' },
      { label: 'Decision authority', value: 'Hospital management' },
    ],
    questionsLabel: 'What the manager can investigate',
    questions: [
      'Which factors are contributing to the pressure?',
      'How might the situation develop?',
      'What happens if staffing assumptions change?',
      'Which intervention has the most favourable expected trade-offs?',
    ],
    note:
      'Illustrative product concept only. Values and scenarios do not represent deployed functionality, real hospital data or customer results.',
  },
  systems: {
    eyebrow: 'Intelligence alongside existing systems',
    title: 'Keep your existing systems. Add a layer of intelligence.',
    lead:
      'MindMedix is not designed to replace hospital HR, attendance, payroll or rostering software. It works alongside existing systems, using agreed workforce data to provide additional analytical and decision-support capabilities.',
    steps: [
      'Existing hospital systems',
      'Agreed data exchange',
      'Workforce Data Layer',
      'Scenario evaluation',
      'Human-led decisions',
    ],
    note: 'Initial evaluations may use existing data exports where the hospital considers them suitable.',
    cta: 'Explore Integrations',
  },
  aiOperations: {
    eyebrow: 'AI-assisted workforce operations',
    title: 'Less manual analysis. Better-prepared decisions.',
    lead:
      'Hospital teams often need to collect information, reconcile reports, investigate changes and prepare operational updates. MindMedix is developing AI-assisted workflows to support this work.',
    maturity: 'Concept / development',
    items: [
      { name: 'Analyse', body: 'Review approved workforce datasets and identify significant changes or anomalies.' },
      { name: 'Explain', body: 'Summarise the evidence behind emerging operational patterns.' },
      { name: 'Evaluate', body: 'Prepare scenario comparisons using the platform’s intended analytical and simulation capabilities.' },
      { name: 'Prepare', body: 'Generate structured management briefs and recommendations for professional review.' },
      { name: 'Track', body: 'Support the documentation of approved interventions and subsequent outcomes.' },
    ],
    note:
      'AI-assisted capabilities are designed to support authorised professionals, not to make employment or staffing decisions autonomously.',
  },
  integrations: {
    eyebrow: 'Integrations and deployment',
    title: 'Designed for the systems hospitals already depend on.',
    lead:
      'MindMedix aims to reduce the effort of evaluating workforce intelligence. Technical options are assessed with hospital IT and agreed before any evaluation; none is assumed to be available.',
    bullets: [
      'CSV or spreadsheet-based exchange may be assessed where the hospital agrees it is appropriate.',
      'Secure file transfer for recurring updates, subject to hospital IT and security review.',
      'API-based exchange only where an approved interface exists and is validated with the hospital.',
      'Deployment options agreed according to hospital IT, security and data-governance requirements.',
    ],
    note:
      'Every evaluation begins with an agreed data scope, a technical assessment and an integration plan. No automatic write-back into hospital systems is assumed.',
  },
  trust: {
    eyebrow: 'Responsible operational intelligence',
    title: 'Trust is part of the architecture.',
    lead:
      'Hospital workforce information requires careful handling. MindMedix is being designed around defined data scope, appropriate safeguards and accountable human decision-making.',
    items: [
      { title: 'Data minimisation', body: 'Use only the information needed for the agreed evaluation.' },
      { title: 'Access and security', body: 'Define access permissions, processing arrangements, retention and deployment requirements.' },
      { title: 'Human oversight', body: 'Hospital professionals retain authority over operational decisions and interventions.' },
      { title: 'Transparency and traceability', body: 'Analytical outputs should identify their underlying data, assumptions and limitations.' },
    ],
    cta: 'Explore Security & Privacy',
  },
  evidence: {
    eyebrow: 'Research and evidence',
    title: 'Credible intelligence starts with verifiable evidence.',
    lead:
      'We believe hospital workforce decisions should be supported by transparent analytical methods, reproducible evaluation and clear communication of limitations.',
    focusLabel: 'Our research and evaluation work focuses on:',
    focus: [
      'Data provenance and quality.',
      'Validation approach for predictive models.',
      'Forecast reliability and useful lead time.',
      'Scenario assumptions and operational constraints.',
      'Practical relevance and measurable outcomes.',
    ],
    note:
      'We distinguish prototype capabilities from validated performance and communicate performance claims only when supported by verifiable evidence.',
    cta: 'Explore Research & Evidence',
  },
  partnership: {
    eyebrow: 'Founding Hospital Partnership',
    title: 'Help shape the next generation of workforce decision intelligence.',
    lead:
      'We are looking to collaborate with a small number of hospital organisations to investigate workforce operational challenges, define meaningful evaluation criteria and assess the value of predictive and scenario-based intelligence.',
    leadSecondary:
      'A founding engagement starts simply: one operational workforce challenge, an agreed data scope and a focused evaluation reviewed with hospital professionals.',
    listLabel: 'What participation may involve',
    items: [
      'Identifying one operational workforce challenge.',
      'Defining a limited data scope.',
      'Reviewing analytical findings with hospital professionals.',
      'Evaluating scenarios against operational realities.',
      'Agreeing measurable outcomes for a structured pilot.',
    ],
    note:
      'No replacement of existing systems is required for an initial evaluation, which may be read-only, with scope agreed by each hospital.',
    cta: 'Discuss a Founding Hospital Partnership',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Questions hospital teams ask before an evaluation.',
    items: [
      {
        q: 'What is MindMedix AI?',
        a: 'MindMedix is developing a workforce decision-intelligence platform for hospitals. It analyses existing workforce and operational information to identify emerging pressure, evaluate possible scenarios and support informed operational decisions.',
      },
      {
        q: 'Does MindMedix replace our existing HR or rostering software?',
        a: 'No. The platform is designed to work alongside existing systems and complement their capabilities.',
      },
      {
        q: 'What data is required?',
        a: 'The initial scope may include workforce availability, planned and actual shifts, absence totals, staffing requirements and selected operational indicators. The exact data requirements are agreed with the hospital before an evaluation.',
      },
      {
        q: 'Does MindMedix require patient data?',
        a: 'The initial workforce-focused use cases are designed to avoid patient-level data. Any additional operational data requirements would be assessed and agreed separately.',
      },
      {
        q: 'Can MindMedix integrate with our existing software?',
        a: 'Integration options are assessed with hospital IT. They may include agreed exports, secure file transfer or APIs where an approved interface exists; no connector is assumed to be available.',
      },
      {
        q: 'Does MindMedix make staffing decisions automatically?',
        a: 'No. Its intended role is to provide analysis, scenario comparisons and decision support. Authorised hospital professionals retain decision authority.',
      },
      {
        q: 'What is the current product maturity?',
        a: 'MindMedix is an early-stage product. Capabilities have different maturity levels, including prototype, development and validation. We communicate these stages transparently and do not present illustrative functionality as deployed hospital results.',
      },
      {
        q: 'How can a hospital participate?',
        a: 'A hospital can begin with a discussion to identify a relevant workforce challenge, review data feasibility and determine whether a focused evaluation is appropriate. The scope is agreed with the hospital.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Start a conversation',
    title: 'Make workforce decisions with a clearer operational picture.',
    body:
      'Explore how workforce decision intelligence could support your hospital. Start with one operational challenge, an agreed data scope and a conversation about measurable evaluation.',
    cta: 'Discuss a Founding Hospital Partnership',
    note: 'Hospital-led evaluation · Agreed data scope · Existing systems retained',
  },
}

export type HomepageEn = typeof homepageEn
export default homepageEn
