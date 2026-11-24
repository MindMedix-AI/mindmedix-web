interface JsonLdProps {
  locale?: string
}

export default function JsonLd({ locale = 'en' }: JsonLdProps) {
  const isEn = locale === 'en'

  const faqData = isEn ? [
    { q: 'What is MindMedix AI?', a: 'MindMedix AI is a European healthcare AI company building operational workforce intelligence for hospitals. We help healthcare systems anticipate workforce pressure, support planning decisions, and improve operational visibility.' },
    { q: 'How is the model evaluated?', a: 'MindMedix AI uses research and validation workflows to assess model behaviour on historical operational data. Performance figures are under review and are not presented as validated deployment claims until verification is complete.' },
    { q: 'How far in advance can staffing pressure be identified?', a: 'MindMedix AI is designed to provide earlier planning signals for operational review. Forecast horizons and performance depend on the deployment context, data quality, and validation scope.' },
    { q: 'How does MindMedix AI approach GDPR and the EU AI Act?', a: 'MindMedix AI is designed with GDPR principles and the EU AI Act framework in mind. Data scope, safeguards, and processing arrangements are defined with the hospital before any pilot and reviewed for the applicable deployment context.' },
    { q: 'Is this a medical device?', a: 'No. MindMedix AI is an operational intelligence platform, not a medical device. It does not provide clinical decision support or patient diagnosis.' },
    { q: 'Which hospitals can use MindMedix AI?', a: 'MindMedix AI is designed for European hospitals evaluating operational workforce intelligence. Integration scope and data requirements are confirmed during initial evaluation.' },
    { q: 'How much does MindMedix AI cost?', a: 'MindMedix AI is currently available through an evaluation and pilot process. Commercial terms are defined with each hospital based on scope and requirements.' },
    { q: 'How long does implementation take?', a: 'Evaluation timing depends on data readiness, integration scope, and governance review. Timelines are agreed with the hospital during the initial assessment.' },
  ] : [
    { q: 'Cos\'è MindMedix AI?', a: 'MindMedix AI è una società europea di AI sanitaria che sviluppa intelligence operativa della forza lavoro per gli ospedali. Aiutiamo i sistemi sanitari ad anticipare la pressione sul personale, supportare le decisioni di pianificazione e migliorare la visibilità operativa.' },
    { q: 'Come viene valutato il modello?', a: 'MindMedix AI utilizza flussi di ricerca e validazione per valutare il comportamento del modello su dati operativi storici. Le metriche di performance sono in revisione e non vengono presentate come affermazioni validate per il deployment finché la verifica non è completa.' },
    { q: 'Con quanto anticipo può essere identificata la pressione sul personale?', a: 'MindMedix AI è progettata per fornire segnali di pianificazione più tempestivi per la revisione operativa. Orizzonti previsionali e performance dipendono dal contesto di deployment, dalla qualità dei dati e dall’ambito di validazione.' },
    { q: 'Come MindMedix AI affronta GDPR e EU AI Act?', a: 'MindMedix AI è progettata tenendo conto dei principi del GDPR e del quadro dell’EU AI Act. Ambito dei dati, salvaguardie e modalità di trattamento vengono definiti con l’ospedale prima di qualsiasi pilot e rivisti per il contesto applicabile.' },
    { q: 'È un dispositivo medico?', a: 'No. MindMedix AI è una piattaforma di intelligence operativa, non un dispositivo medico. Non fornisce supporto decisionale clinico né diagnosi.' },
    { q: 'Quali ospedali possono usare MindMedix AI?', a: 'MindMedix AI è progettata per ospedali europei che valutano intelligence operativa della forza lavoro. Ambito di integrazione e requisiti sui dati vengono confermati durante la valutazione iniziale.' },
    { q: 'Quanto costa MindMedix AI?', a: 'MindMedix AI è attualmente disponibile tramite un processo di valutazione e pilot. I termini commerciali vengono definiti con ciascun ospedale in base ad ambito e requisiti.' },
    { q: 'Quanto tempo richiede l\'implementazione?', a: 'I tempi di valutazione dipendono dalla prontezza dei dati, dall’ambito di integrazione e dalla revisione di governance. Le tempistiche vengono concordate con l’ospedale durante la valutazione iniziale.' },
  ]

  const howItWorksSteps = isEn ? [
    { name: 'Connect', text: 'Review existing HR and shift scheduling systems. MindMedix AI works with an agreed operational workforce data scope defined before any pilot.' },
    { name: 'Analyze', text: 'The platform processes operational indicators to build a structured view of workforce pressure and planning constraints.' },
    { name: 'Predict', text: 'The model generates planning signals to help identify wards or periods that may require earlier operational review.' },
    { name: 'Act', text: 'Hospital teams receive operational indicators and decision-support views for human-reviewed planning and coordination.' },
  ] : [
    { name: 'Connetti', text: 'Rivedi i sistemi HR e di turnistica esistenti. MindMedix AI lavora con un ambito di dati operativi della forza lavoro concordato prima di qualsiasi pilot.' },
    { name: 'Analizza', text: 'La piattaforma elabora indicatori operativi per costruire una vista strutturata della pressione sulla forza lavoro e dei vincoli di pianificazione.' },
    { name: 'Prevedi', text: 'Il modello genera segnali di pianificazione per aiutare a identificare reparti o periodi che potrebbero richiedere una revisione operativa anticipata.' },
    { name: 'Agisci', text: 'I team ospedalieri ricevono indicatori operativi e viste di supporto decisionale per pianificazione e coordinamento con revisione umana.' },
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalOrganization',
        '@id': 'https://mindmedixai.health/#organization',
        'name': 'MindMedix AI',
        'url': 'https://mindmedixai.health',
        'logo': 'https://mindmedixai.health/logo.png',
        'description': 'MindMedix AI is an institutional workforce intelligence platform for European hospitals. It helps hospital operations leaders anticipate staffing shortages, operational stress, and workforce instability using predictive operational AI.',
        'foundingDate': '2024',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Ancona',
          'addressCountry': 'IT'
        },
        'contactPoint': {
          '@type': 'ContactPoint',
          'email': 'contact@mindmedixai.health',
          'contactType': 'institutional inquiry',
          'availableLanguage': ['Italian', 'English']
        },
        'founder': {
          '@id': 'https://mindmedixai.health/en/about/#person'
        },
        'sameAs': [
          'https://www.linkedin.com/company/mindmedix-ai',
          'https://github.com/MindMedix-AI'
        ]
      },
      {
        '@type': 'Person',
        '@id': 'https://mindmedixai.health/en/about/#person',
        'name': 'Sassi Hamdi',
        'jobTitle': 'Founder & CEO',
        'url': 'https://mindmedixai.health/en/about',
        'worksFor': { '@id': 'https://mindmedixai.health/#organization' },
        'description': 'Founder & CEO of MindMedix AI. Architect of hospital operations intelligence and predictive healthcare workforce systems.',
        'sameAs': ['https://www.linkedin.com/in/sassi-hamdi/']
      },
      {
        '@type': 'WebSite',
        '@id': 'https://mindmedixai.health/#website',
        'url': 'https://mindmedixai.health',
        'name': 'MindMedix AI',
        'description': 'Predictive operational intelligence for European hospitals',
        'publisher': { '@id': 'https://mindmedixai.health/#organization' },
        'inLanguage': ['en', 'it'],
        'potentialAction': {
          '@type': 'SearchAction',
          'target': { '@type': 'EntryPoint', 'urlTemplate': 'https://mindmedixai.health/?q={search_term_string}' },
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://mindmedixai.health/#breadcrumb',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://mindmedixai.health' },
          { '@type': 'ListItem', 'position': 2, 'name': 'About', 'item': 'https://mindmedixai.health/en/about' }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://mindmedixai.health/#faq',
        'mainEntity': faqData.map(item => ({
          '@type': 'Question',
          'name': item.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': item.a }
        }))
      },
      {
        '@type': 'HowTo',
        '@id': 'https://mindmedixai.health/#how-it-works',
        'name': isEn ? 'How MindMedix AI Works' : 'Come funziona MindMedix AI',
        'description': isEn ? 'MindMedix AI predicts hospital workforce shortages in 4 steps.' : 'MindMedix AI prevede le carenze di personale in 4 passaggi.',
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



