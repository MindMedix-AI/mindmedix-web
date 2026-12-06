export const site = {
  name: 'MindMedix AI',
  legalName: 'MindMedix AI',
  tagline: {
    en: 'Hospital Workforce Intelligence & Orchestration Platform',
    it: 'Piattaforma di Intelligenza della Forza Lavoro Ospedaliera',
  },
  emails: {
    contact: 'contact@mindmedixai.health',
    privacy: 'privacy@mindmedixai.health',
    careers: 'careers@mindmedixai.health',
    security: 'security@mindmedixai.health',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/company/mindmedix-ai',
    founderLinkedin: 'https://www.linkedin.com/in/sassi-hamdi/',
  },
} as const

export type Site = typeof site
