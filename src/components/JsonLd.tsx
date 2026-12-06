interface JsonLdProps {
  locale?: string
}

export default function JsonLd({ locale = 'en' }: JsonLdProps) {
  const isEn = locale === 'en'

  const faqData = isEn ? [
    { q: 'What is MindMedix AI?', a: 'MindMedix is developing an independent workforce decision-intelligence layer for hospitals.' },
    { q: 'How is the model evaluated?', a: 'MindMedix AI uses research and validation workflows to assess model behaviour on historical operational data. Performance figures are under review and are not presented as validated deployment claims until verification is complete.' },
    { q: 'How far in advance can staffing pressure be identified?', a: 'MindMedix AI is designed to provide earlier planning signals for operational review. Forecast horizons and performance depend on the deployment context, data quality, and validation scope.' },
    { q: 'How does MindMedix AI approach GDPR and the EU AI Act?', a: 'MindMedix AI is designed with GDPR principles and the EU AI Act framework in mind. Data scope, safeguards, and processing arrangements are defined with the hospital before any evaluation and reviewed for the applicable deployment context.' },
    { q: 'Is this a medical device?', a: 'MindMedix is being developed for non-clinical workforce operations. A formal regulatory classification has not been determined.' },
    { q: 'Which hospitals can use MindMedix AI?', a: 'MindMedix AI is designed for European hospitals evaluating operational workforce intelligence. Integration scope and data requirements are confirmed during initial evaluation.' },
    { q: 'How much does MindMedix AI cost?', a: 'MindMedix AI is currently available through a structured evaluation and founding partnership process. Commercial terms are defined with each hospital based on scope and requirements.' },
    { q: 'How long does implementation take?', a: 'Evaluation timing depends on data readiness, integration scope, and governance review. Timelines are agreed with the hospital during the initial assessment.' },
  ] : [
    { q: 'Cos\'è MindMedix AI?', a: 'MindMedix sta sviluppando un livello indipendente di decision intelligence della forza lavoro per gli ospedali.' },
    { q: 'Come viene valutato il modello?', a: 'MindMedix AI utilizza flussi di ricerca e validazione per valutare il comportamento del modello su dati operativi storici. Le metriche di performance sono in revisione e non vengono presentate come affermazioni validate per il deployment finché la verifica non è completa.' },
    { q: 'Con quanto anticipo può essere identificata la pressione sul personale?', a: 'MindMedix AI è progettata per fornire segnali di pianificazione più tempestivi per la revisione operativa. Orizzonti previsionali e performance dipendono dal contesto di deployment, dalla qualità dei dati e dall’ambito di validazione.' },
    { q: 'Come MindMedix AI affronta GDPR e EU AI Act?', a: 'MindMedix AI è progettata tenendo conto dei principi del GDPR e del quadro dell’EU AI Act. Ambito dei dati, salvaguardie e modalità di trattamento vengono definiti con l’ospedale prima di qualsiasi valutazione e rivisti per il contesto applicabile.' },
    { q: 'È un dispositivo medico?', a: 'MindMedix è progettata per operazioni non cliniche della forza lavoro. Non è stata effettuata una determinazione formale di classificazione normativa.' },
    { q: 'Quali ospedali possono usare MindMedix AI?', a: 'MindMedix AI è progettata per ospedali europei che valutano intelligence operativa della forza lavoro. Ambito di integrazione e requisiti sui dati vengono confermati durante la valutazione iniziale.' },
    { q: 'Quanto costa MindMedix AI?', a: 'MindMedix AI è attualmente disponibile tramite un processo strutturato di valutazione e partnership fondatrice. I termini commerciali vengono definiti con ciascun ospedale in base ad ambito e requisiti.' },
    { q: 'Quanto tempo richiede l\'implementazione?', a: 'I tempi di valutazione dipendono dalla prontezza dei dati, dall’ambito di integrazione e dalla revisione di governance. Le tempistiche vengono concordate con l’ospedale durante la valutazione iniziale.' },
  ]

  const howItWorksSteps = isEn ? [
    { name: 'Connect', text: 'Bring together agreed workforce and operational data from existing hospital systems.' },
    { name: 'Understand', text: 'Identify emerging capacity pressure and contributing operational factors.' },
    { name: 'Predict', text: 'Estimate potential future capacity risks using documented analytical methods.' },
    { name: 'Simulate', text: 'Compare alternative scenarios under explicit assumptions and constraints.' },
    { name: 'Decide', text: 'Present evidence for review by authorised hospital professionals.' },
    { name: 'Learn', text: 'Compare actual outcomes with plans and agreed baselines.' },
  ] : [
    { name: 'Collega', text: 'Riunisci dati concordati su forza lavoro e operazioni dai sistemi esistenti dell’ospedale.' },
    { name: 'Comprendi', text: 'Individua pressione emergente sulla capacità e fattori operativi contribuenti.' },
    { name: 'Prevedi', text: 'Stima potenziali rischi futuri di capacità con metodi analitici documentati.' },
    { name: 'Simula', text: 'Confronta scenari alternativi con ipotesi e vincoli espliciti.' },
    { name: 'Decidi', text: 'Presenta le evidenze per la revisione dei professionisti ospedalieri autorizzati.' },
    { name: 'Impara', text: 'Confronta gli esiti effettivi con piani e baseline operative concordate.' },
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.mindmedixai.health/#organization',
        'name': 'MindMedix AI',
        'url': 'https://www.mindmedixai.health',
        'logo': 'https://www.mindmedixai.health/logo.png',
        'description': 'MindMedix is developing an independent workforce decision-intelligence layer for hospitals.',
        'foundingDate': '2024',
        'contactPoint': {
          '@type': 'ContactPoint',
          'email': 'contact@mindmedixai.health',
          'contactType': 'institutional inquiry',
          'availableLanguage': ['Italian', 'English']
        },
        'founder': {
          '@id': 'https://www.mindmedixai.health/en/team'
        },
        'sameAs': [
          'https://www.linkedin.com/company/mindmedix-ai',
          'https://github.com/MindMedix-AI'
        ]
      },
      {
        '@type': 'Person',
        '@id': 'https://www.mindmedixai.health/en/team',
        'name': 'Sassi Hamdi',
        'jobTitle': 'Founder & CEO',
        'url': `https://www.mindmedixai.health/${locale}/team`,
        'worksFor': { '@id': 'https://www.mindmedixai.health/#organization' },
        'description': 'Founder & CEO of MindMedix AI. Architect of hospital workforce operations intelligence.',
        'sameAs': ['https://www.linkedin.com/in/sassi-hamdi/']
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.mindmedixai.health/#website',
        'url': 'https://www.mindmedixai.health',
        'name': 'MindMedix AI',
        'description': 'Workforce decision intelligence for hospitals',
        'publisher': { '@id': 'https://www.mindmedixai.health/#organization' },
        'inLanguage': ['en', 'it'],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.mindmedixai.health/#faq',
        'mainEntity': faqData.map(item => ({
          '@type': 'Question',
          'name': item.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': item.a }
        }))
      },
      {
        '@type': 'HowTo',
        '@id': 'https://www.mindmedixai.health/#how-it-works',
        'name': isEn ? 'MindMedix decision-intelligence workflow' : 'Flusso di decision intelligence MindMedix',
        'description': isEn ? 'An intended six-stage decision process: Connect, Understand, Predict, Simulate, Decide and Learn.' : 'Un processo decisionale previsto in sei fasi: Collega, Comprendi, Prevedi, Simula, Decidi e Impara.',
        'step': howItWorksSteps.map((step, i) => ({
          '@type': 'HowToStep',
          'position': i + 1,
          'name': step.name,
          'text': step.text
        }))
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      id="json-ld"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}



