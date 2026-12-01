export default {
  ui: {
    skip: 'Skip to content', nav: 'Main navigation', menu: 'Menu', language: 'Language',
    home: 'Home', solutions: 'Solutions', sectors: 'Industries', technology: 'Technology',
    resources: 'Resources', about: 'About', contact: 'Contact', demo: 'Request a demo',
    legal: 'Legal notice', privacy: 'Privacy policy', security: 'Security and data',
    allSolutions: 'View all solutions', discover: 'Explore our solutions', details: 'Learn more',
    product: 'GENI solution', flagship: 'Flagship solution', maturity: 'Development status',
    scope: 'The features described are the intended scope of the GENI range, which is under development and being prepared for wider use.',
    cta: 'Let’s improve your compliance processes together.', ctaText: 'Tell us about your organisation and priorities so we can identify which GENI solutions fit your teams’ needs.',
    footer: 'Useful links', rights: 'All rights reserved.', institution: 'GENI COMPLY',
    problem: 'Business challenges', features: 'Planned capabilities', use: 'Use cases',
    flow: 'Example workflow', outcomes: 'Expected benefits', integration: 'Architecture and integration',
    faq: 'Frequently asked questions', related: 'Related solutions', sources: 'Reference texts',
    email: 'Open my email app', copy: 'Copy email address', copied: 'Address copied',
    copyFailed: 'Select the displayed address to copy it.', emailPending: 'The contact address will be shown once it has been confirmed.',
    emailSubject: 'Contact enquiry — GENI COMPLY', demoSubject: 'Demo request — GENI COMPLY',
    demoBody: 'Hello,\n\nI would like to discuss a GENI demo.\n\nName and role:\nInstitution and country:\nSolutions of interest:\nContext:\n\nKind regards,',
    draft: 'Working draft pending review before publication.',
    empty: 'There are no publications yet.', category: 'Category', all: 'All', noMatches: 'There are no publications in this category.',
    updated: 'Published on', notFound: 'Page not found', homepage: 'Back to home'
  },
  status: { development: 'In development', pilot: 'In pilot', demo: 'Available for demo', commercial: 'Commercially available', upcoming: 'Upcoming' },
  categories: { kyc: 'KYC and KYB', aml: 'AML/CFT', banking: 'Banking compliance', ai: 'Artificial intelligence', fraud: 'Document fraud', privacy: 'Data protection', regulation: 'Regulation' },
  home: {
    eyebrow: 'RegTech · Banking compliance', title: 'Manage your risks.', accent: 'Simplify compliance.',
    intro: 'GENI COMPLY designs intelligent solutions to digitise customer due diligence, improve compliance processes and strengthen banking risk management.',
    market: 'Designed around the needs of the Algerian market',
    dash: {
      caption: 'Concept illustration · Fictional data', title: 'Compliance dashboard', area: 'KYC WORKSPACE',
      menu: ['Overview', 'KYC files', 'Alerts', 'Reviews'],
      stats: ['KYC files', 'Open alerts', 'Upcoming reviews'],
      risk: 'Risk distribution', legend: ['Low', 'Moderate', 'High'],
      reviews: 'Upcoming review dates', rows: ['KYC file 1042', 'KYB file 0288'], dates: ['12 Dec', '18 Dec']
    },
    sectors: ['Industries', 'Designed for financial organisations'],
    portfolio: ['GENI range', 'From customer due diligence to risk management', 'Explore the modules that fit your needs, from collecting documents to reviewing customer files.'],
    workflow: ['Customer lifecycle', 'One record from onboarding to review', 'Explore each step to see where the GENI modules are designed to support your teams.'],
    why: ['Our approach', 'RegTech grounded in banking practice', 'The project draws on banking expertise and knowledge of the Algerian market. Its planned capabilities will be validated as development progresses.'],
    strengths: [
      ['Banking expertise', 'Workflows informed by the day-to-day responsibilities of compliance and operations teams.'],
      ['Algerian context', 'Design informed by local regulatory needs and administrative documents.'],
      ['French and Arabic', 'Multilingual workflows and a focus on processing documents in French and Arabic.'],
      ['Configurable rules', 'Approval workflows and risk settings designed to adapt to internal policies.'],
      ['Modular architecture', 'API integration points and a deployment option on customer infrastructure under consideration.'],
      ['Traceable decisions', 'Plans for control histories, human review and business and technical support.']
    ],
    tech: ['Architecture and security', 'Controls your teams can explain', 'Document intelligence and AI are intended to assist analysts. The planned architecture includes APIs, access management and logging so teams can document decisions and review sensitive cases.'],
    techPoints: ['Access control', 'API integration', 'Logging and auditability', 'Human review'],
    partnership: ['Expertise and partnership', 'Two areas of expertise for compliance teams', 'GENI COMPLY contributes banking expertise. Tadjeddine & Partners contributes technology, regulatory and software publishing expertise.'],
    partnerRoles: ['Banking expertise', 'Technology and regulatory expertise'],
    insights: ['Resources', 'Publications and insights', 'Find publications from GENI COMPLY here as they become available.']
  },
  sectors: {
    bank: ['Banks', 'Structure customer due diligence and KYC reviews across banking networks.'],
    finance: ['Financial institutions', 'Standardise document checks and customer risk assessments.'],
    fintech: ['FinTechs', 'Prepare digital onboarding workflows with API integration in mind.'],
    payment: ['Payment services', 'Adapt document collection and checks to each customer or merchant type.']
  },
  workflow: [
    ['Document collection', 'Gather the required documents, identify missing items and keep one record per customer relationship.'],
    ['Data extraction', 'Populate fields from documents and flag uncertain values for verification.'],
    ['Document checks', 'Compare information across documents and refer anomalies to an analyst.'],
    ['Screening', 'Check against the institution’s selected lists and assess potential matches.'],
    ['Risk scoring', 'Apply a configured scoring matrix and display the factors behind the result.'],
    ['File approval', 'Route the file to the appropriate approval level and retain the reasoning behind the decision.'],
    ['Deadline tracking', 'Prioritise files by review date and flagged events.'],
    ['KYC review', 'Update documents, checks and risk assessments while retaining the previous record.']
  ],
  pages: {
    solutions: ['Our solutions', 'A modular range for customer due diligence, document checks, screening and risk assessment.'],
    sectors: ['Industries', 'Workflows designed for organisations balancing customer experience, operational control and traceable decisions.'],
    bank: ['Banking', 'Help front-office and compliance teams share a clear view of customer records.', [
      ['Onboarding', 'Prepare document checklists by customer segment, from individuals to companies with beneficial owners.'],
      ['Network-wide reviews', 'Organise review campaigns and prioritise overdue files and files affected by significant events.'],
      ['Control and approval', 'Record how a file progresses from branch collection to approval and review by authorised teams.']]],
    finance: ['Financial institutions', 'Give financing teams a structured view of documents, controls and customer risk decisions.', [
      ['Corporate records', 'Structure the identification of representatives and beneficial owners in financing workflows.'],
      ['Consistent checks', 'Compare records and route discrepancies to the people responsible for reviewing them.'],
      ['Reassessment', 'Identify significant changes and retain a history of approvals and reviews.']]],
    fintech: ['FinTech and payment services', 'Prepare identity checks for individuals and merchants in digital workflows.', [
      ['Workflow integration', 'Explore API touchpoints to submit documents and retrieve information for a decision.'],
      ['Exception handling', 'Refer poor-quality documents and ambiguous matches for human review.'],
      ['File follow-up', 'Keep an audit trail and plan periodic reviews, including for merchants.']]],
    technology: ['Technology and architecture', 'A modular architecture designed to work with institutions’ existing systems.', [
      ['Document intelligence', 'OCR and extraction are designed to structure data from local French and Arabic documents. Uncertain fields go to human review.'],
      ['Integration and modularity', 'APIs are being considered to connect GENI engines to onboarding and record management tools. Interface contracts, volumes and timing remain to be validated.'],
      ['Deployment options', 'Deployment on customer infrastructure is under consideration. Requirements, operating responsibilities and recovery arrangements will be defined with each institution.']]],
    security: ['Security and data protection', 'Data protection and human review guide the design of the GENI range.', [
      ['Access and separation of duties', 'The planned architecture includes role-based permissions and separate roles for preparing, approving and reviewing files.'],
      ['Traceability', 'The goal is to log operations and document human interventions and the origin of results.'],
      ['Minimisation and retention', 'Project scoping should identify necessary data, retention periods, log access and how to handle requests concerning personal data.'],
      ['Review and validation', 'Authorised teams should be able to review sensitive checks. Controls and deployment options will be assessed against the customer’s context.']]],
    resources: ['Resources and news', 'Publications on customer due diligence, compliance and RegTech design.'],
    about: ['About GENI COMPLY', 'GENI COMPLY designs technology for banking and financial compliance. GENI is the main brand for its range.', [
      ['Where we start', 'The Algerian market guides the workflows, reference documents and multilingual approach. We aim to adapt the range over time to other African and international markets.'],
      ['Developing the range', 'The range is under development and being prepared for wider use. Discussions with practitioners help define use cases, integration prerequisites and validation milestones.']]],
    contact: ['Contact', 'Talk to us about your compliance needs, systems integration or working with GENI COMPLY.'],
    demo: ['Demo request', 'Tell us about your institution, the modules that interest you and the steps you would like to review. The format depends on each solution’s development status.', [
      ['Prepare your message', 'Include your name, role, institution, country and the modules that interest you. A short summary is enough for a first conversation.'],
      ['Protect your data', 'Please avoid identity documents, customer files and banking or confidential information. The button opens your email app so you can review the message before sending.']]],
    legal: ['Legal notice', 'Publication and hosting information for the GENI COMPLY website.', [
      ['Publisher and hosting', 'The final notice will identify the publishing entity, registration details, address, person responsible for publication and hosting provider.'],
      ['Content and illustrations', 'This website outlines development objectives for the GENI range. Dashboard and scenario data are fictional.']]],
    privacy: ['Privacy policy', 'This notice covers visits to the static website and correspondence initiated by email.', [
      ['Website visits', 'The website has no forms or advertising trackers. The hosting server may record technical information. Log settings and retention are subject to review.'],
      ['Correspondence', 'Email links open your email app. If you send a message, its contents and your contact information may be used to respond. Please avoid banking information and identity documents.'],
      ['Framework and contact', 'The final notice will specify the controller, privacy contact, purposes, recipients, retention and any transfers. The review takes into account Algerian Law No. 18-07 as amended and supplemented by Law No. 25-11, and the GDPR where applicable.']]]
  }
};
