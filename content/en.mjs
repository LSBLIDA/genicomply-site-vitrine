export default {
  ui: {
    videoIa: { eyebrow: 'In one minute', title: 'AI in GENI, on video', text: 'Lina, the GENI assistant, shows how AI reads documents, flags its doubts and explains its signals, while your teams keep the decision. Silent animation, fictional data.', label: 'Video: artificial intelligence in GENI', lang: 'Video in French.', transcript: 'What the video shows', steps: ['GeniOCR reads a trade register extract, in French and Arabic, and extracts the fields with their confidence level.', 'An uncertain value is flagged “to check”; the analyst corrects it and the correction stays in the history.', 'GeniFraud spots a date mismatch between two documents and explains the signal: source, confidence level, proposal.', 'The log separates automatic and human actions: the decision is still made by a person, with a reason and a date.'] },
    lina: { launch: 'A question? Lina will guide you', name: 'Lina', role: 'GENI assistant', title: 'Lina, GENI assistant', close: 'Close', send: 'Send', placeholder: 'Ask your question…', label: 'Your question',
      greeting: 'Hello, I’m Lina, the GENI assistant. I introduce the range and answer your questions using the content of this website. What would you like to know?',
      suggestions: ['What does GeniKYC do?', 'Where is the data hosted?', 'How is AI used?', 'What is a beneficial owner?'],
      notFound: 'I couldn’t find a precise answer on the website. The answer centre lists every question, and the team can answer you during a demo.',
      more: 'Open the page', also: 'Related questions', answers: 'Answer centre', demo: 'Request a demo',
      note: 'Guided assistant: its answers come from the website’s pages. It does not give legal advice.',
      extra: [['How is AI used in GENI?', 'AI proposes, your teams decide. GeniOCR reads documents in French and Arabic, GeniFraud spots inconsistencies and explains each signal. Every automatic result shows its source and confidence level; every decision keeps its author, reason and date.', 'security'], ['How can I request a demo?', 'Tell us your priorities: we show you the GENI journeys that address them, always with fictional data.', 'demo']] },
    video: { eyebrow: 'In one minute', title: 'GeniKYC on video', text: 'Lina, the GENI assistant, walks through a business customer file, from account opening to the next review. Silent animation, fictional data.', label: 'GeniKYC presentation video', lang: 'Video in French.', transcript: 'What the video shows', steps: ['Today, customer files are often scattered: documents at the branch, approvals by email, due dates in a spreadsheet.', 'GeniKYC opens a single file per customer, following the Bank of Algeria KYC procedure.', 'Documents are collected and checked; the missing one is flagged and beneficial owners are identified.', 'Every decision has an author, a reason and a date: branch, compliance, then management depending on risk.', 'The next review is scheduled by risk level, or earlier if an event occurs.'] },
    skip: 'Skip to content', nav: 'Main navigation', menu: 'Menu', language: 'Language',
    home: 'Home', solutions: 'Solutions', sectors: 'Industries', technology: 'Technology',
    resources: 'Resources', about: 'About', contact: 'Contact', demo: 'Request a demo',
    aiWatch: 'Watch: AI, data and cybersecurity', legal: 'Legal notice', privacy: 'Privacy policy', security: 'Security and data',
    allSolutions: 'View all solutions', discover: 'Explore our solutions', details: 'Learn more',
    product: 'GENI solution', flagship: 'Flagship solution', maturity: 'Development status',
    scope: 'The features described are the intended scope of the GENI range, which is under development and being prepared for wider use.',
    cta: 'Let’s see where to start.', ctaText: 'Tell us your priorities: we show you the GENI journeys that address them, always with fictional data.', ctaSteps: ['You write to us', 'A scoping call', 'A tailored presentation'], ctaDiag: 'Take the self-assessment',
    footer: 'Useful links', rights: 'All rights reserved.', institution: 'GENI COMPLY',
    problem: 'Business challenges', features: 'Capabilities', use: 'Use cases',
    flow: 'Example workflow', outcomes: 'Expected benefits', integration: 'Architecture and integration',
    faq: 'Frequently asked questions', related: 'Related solutions', sources: 'Reference texts',
    email: 'Open my email app', copy: 'Copy email address', copied: 'Address copied',
    copyFailed: 'Select the displayed address to copy it.', emailPending: 'The contact address will be shown once it has been confirmed.',
    emailSubject: 'Contact enquiry — GENI COMPLY', demoSubject: 'Demo request — GENI COMPLY',
    demoBody: 'Hello,\n\nI would like to discuss a GENI demo.\n\nName and role:\nInstitution and country:\nSolutions of interest:\nContext:\n\nKind regards,',
    draft: 'Working draft pending review before publication.',
    empty: 'There are no publications yet.', category: 'Category', all: 'All', noMatches: 'There are no publications in this category.',
    updated: 'Published on', notFound: 'Page not found', homepage: 'Back to home',
    midCta: 'Interested in {product}? Tell us about your workflows and constraints.',
    sourcesNote: 'Indicative list, not legal advice.', amlTitle: 'AML/CFT obligations', amlIntro: 'The obligations this module addresses:', regulationCta: 'Read the regulatory context'
  },
  families: {
    onboarding: ['Onboarding', 'Build a complete file: documents, extracted data and document checks.'],
    screening: ['Screening and risk', 'Check customers against lists and assign an explainable risk level.'],
    monitoring: ['Ongoing monitoring', 'Keep files up to date and monitor the relationship over time.']
  },
  status: { development: 'In development', pilot: 'In pilot', demo: 'Available for demo', commercial: 'Commercially available', upcoming: 'Upcoming' },
  categories: { kyc: 'KYC and KYB', aml: 'AML/CFT', banking: 'Banking compliance', ai: 'Artificial intelligence', fraud: 'Document fraud', privacy: 'Data protection', regulation: 'Regulation' },
  home: {
    eyebrow: 'RegTech · Financial compliance', title: 'Demonstrate control of your risks.', hook: ['Complete files.', 'Reasoned decisions.', 'Proven compliance.'], accent: 'RegTech built for Algerian finance.',
    intro: 'KYC files, documents in French and Arabic, screening, risk scoring and reviews: GENI COMPLY brings these checks together in traceable workflows where your teams review and justify every decision.',
    market: 'Designed around the needs of the Algerian market',
    sectors: ['Industries', 'Your sector. Your rules. Your controls.', 'Banks, financial institutions, FinTech, insurance and postal financial services: each with its own obligations, each with its own journey.'],
    portfolio: ['GENI range', 'Seven modules. One customer file.', 'From onboarding to review, each module covers one stage of the customer lifecycle, on its own or with the others.'],
    numbers: { eyebrow: 'Estimate', title: 'What GENI can change, in figures.', items: [['≈ 20 h', 'of data entry saved each day on 100 onboarding files'], ['2 instead of 4', 'analysts to process 100 files before the daily cut-off'], ['29 to 42 h', 'saved at each review due date (70 to 100 files, low, medium and high risk)'], ['100 %', 'of files checked against the same document list and the same risk grid'], ['100 %', 'hosted in Algeria, by GENI or on your premises, under Law No. 18‑07']], note: 'Indicative estimate, not a measured result. Assumptions: 100 onboarding files per day; 20 min of manual entry and checks per file, versus 8 min of review with GENI; 70 to 100 reviews per due date, 45 min per review versus 20 min; 8-hour working day. To be adjusted to your own volumes.' },
    introBlock: { eyebrow: 'KYC and AML/CFT', title: 'Know your customers, from onboarding to review.', text: 'Knowing your customers better, individuals and businesses alike, and the people who control them is where every risk control starts. GENI COMPLY brings together your know-your-customer (KYC) and anti-money laundering and counter-terrorist financing (AML/CFT) tools: document collection and checks, list screening, risk assessment, reviews and, soon, transaction monitoring. Artificial intelligence prepares the checks; your teams keep the decision.', label: 'GENI COMPLY presentation video', lang: 'Video in French.', transcript: 'What the video shows', steps: ['A customer file’s journey in five steps: onboarding (GeniKYC, GeniOCR, GeniFraud), list screening (GeniScreen), risk assessment (GeniRisk), reviews (GeniRevision) and, soon, transaction monitoring (GeniAML).', 'One customer file, every decision logged: data in Algeria, French and Arabic, decisions reasoned by your teams.'] },
    benefits: { eyebrow: 'What GENI changes', title: 'Less re-keying. Fewer missed deadlines. More time for analysis.', intro: 'Repetitive tasks go to GENI; your analysts keep the decisions.', note: 'Illustrative charts, without figures: measured results will come from the first deployments.', items: [
      ['scan', 'Fewer data-entry errors', 'Documents are read by GeniOCR, not re-keyed: analysts check instead of copying.', 'bars', [['Manual entry', 100], ['With GENI: review only', 30]]],
      ['pulse', 'Files completed faster', 'Checks run in a single journey, without back-and-forth between tools.', 'steps', [['Separate steps', 4], ['One journey', 1]]],
      ['search', 'Relevant alerts first', 'Every match carries a score: likely cases rise to the top, namesakes are cleared faster.', 'bars', [['Matches', 100], ['To review first', 35]]],
      ['calendar', 'No missed review', 'Every file has its due date, set by its risk level.', 'cal', 'Done · due soon · scheduled']] },
    context: ['Regulatory context', 'Off the grey list: now comes the evidence', 'The FATF removed Algeria from its grey list on 19 June 2026. Monitoring continues, and the Bank of Algeria has set a common KYC procedure. For institutions, the task now is to show, file by file, that controls are applied.'],
    contextPoints: ['Instruction No. 04-2026: a unified KYC procedure', '2025 guidelines: risk-based approach, PEPs, high-risk countries', 'UN and national list screening (asset freezing), plus OFAC, EU and UK', 'Beneficial owners: FATF 25% reference threshold and CNRC public register'],
    workflow: ['Customer lifecycle', 'One record from onboarding to review', 'Explore each step to see where the GENI modules are designed to support your teams.'],
    why: ['Our approach', 'RegTech grounded in banking practice', 'The project draws on banking expertise and close knowledge of the Algerian market: its regulations, administrative documents and languages.'],
    strengths: [
      ['Banking expertise', 'Workflows informed by the day-to-day responsibilities of compliance and operations teams.'],
      ['Algerian context', 'Controls aligned with Algerian regulations and local administrative documents.'],
      ['French and Arabic', 'Multilingual workflows and data extraction from documents in French and Arabic.'],
      ['Configurable rules', 'Approval workflows and risk settings adapted to internal policies.'],
      ['Modular architecture', 'Modules that integrate through APIs, hosted by GENI in Algeria or installed at the institution.'],
      ['Traceable decisions', 'A history of checks, human reviews and the reason for each decision.']
    ],
    tech: ['Architecture and security', 'AI suggests. Your teams decide.', 'Every automated result shows its source and confidence level; every decision keeps its author, reason and date.'],
    techPoints: ['Role-based access', 'API integration', 'Audit trail', 'Data in Algeria'],
    techDemo: { title: 'Example · file KYC-1042', caption: 'Illustration · fictional data', rows: [['Signal', 'Date of birth differs between two documents', 'GeniFraud'], ['Confidence', '82%', 82], ['Suggestion', 'Request an additional document', ''], ['Decision', 'Compliance analyst · reason recorded', 'human'], ['Log', 'Time-stamped · 09:42', '']] },
    partnership: ['Expertise and partnership', 'Business know-how and technology, together.', 'GENI COMPLY knows how compliance teams work; Tadjeddine & Partners designs and evolves the range.'],
    partnerRoles: [['Business', 'Banking expertise', ['Journeys designed from the real work of compliance and operations teams', 'Reading of Algerian texts and inspection expectations', 'Use cases qualified with business teams']], ['Technology', 'Technology, regulatory and software publishing expertise', ['Architecture and development of the range', 'Security and data protection by design', 'Industrialisation and evolution of the modules']]],
    partnerResult: 'The GENI range: seven modules designed for the Algerian framework',
    insights: ['Resources', 'What’s changing, in plain words.', 'The latest regulatory developments, and pointers for action.'],
    insightsMore: { all: 'Full regulatory watch', also: 'Go further', links: [['glossaire', 'AML/CFT glossary', '26 terms explained in one or two sentences'], ['fiches', 'Practical guides', 'The essentials of an obligation on one page']] }
  },
  sectors: {
    bank: ['Banks', 'Structure customer due diligence and KYC reviews across banking networks.'],
    finance: ['Financial institutions', 'Standardise document checks and customer risk assessments.'],
    fintech: ['FinTech and payments', 'Prepare digital onboarding workflows with API integration in mind.'],
    insurance: ['Insurance', 'Apply the new CSA requirements to policyholders and contract beneficiaries.'],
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
    insurance: ['Insurance', 'Since 2024, insurers have their own AML/CFT framework. GENI helps them identify policyholders and beneficiaries, screen lists and rate risks, configured for the sector.', [
      ['Underwriting', 'Identify the policyholder, the insured and the contract beneficiary, as well as the beneficial owners of a legal entity.'],
      ['Points of vigilance', 'Early surrender of a life policy, premiums paid in cash, change of beneficiary, policies sold through a broker or agent.'],
      ['Claims and checks', 'Check the documents in a claim file and screen the beneficiary before payment.']]],
    technology: ['Technology and architecture', 'A modular architecture designed to work with institutions’ existing systems.', [
      ['Document intelligence', 'OCR and extraction structure data from local documents in French and Arabic. Uncertain fields are flagged and confirmed by an analyst.'],
      ['Integration and modularity', 'Each GENI engine is designed to connect through APIs to onboarding and file management tools. Interface contracts, volumes and timing are agreed with each institution.'],
      ['Deployment options', 'Two options: hosting by GENI in Algeria, or installation on the institution’s own infrastructure. Requirements, operating responsibilities and recovery plans are set with its teams.']]],
    security: ['Security and data protection', 'The security, data protection and AI governance principles that guide the design of the GENI range.', [
      ['Access and separation of duties', 'Role-based permissions and separate roles for preparing, approving and reviewing files, in the spirit of the three lines model: operations, compliance, internal audit. No one approves alone what they prepared.'],
      ['Traceability', 'Operations are logged: who viewed or changed a file, when and on what basis. The origin of every automated result remains identifiable.'],
      ['AI governance', 'AI suggests, the analyst decides. Every automated result shows its source and confidence level, no decision adverse to a customer is taken without human review, and the rules and models used are versioned.'],
      ['Cybersecurity', 'GENI fits into the institution’s information security framework; for public bodies, the unit provided for by Presidential Decree No. 26-07 of 7 January 2026.'],
      ['Continuity', 'Backups, recovery plan and operating responsibilities are set with each institution, according to the chosen deployment option.'],
      ['Review and validation', 'Sensitive checks remain subject to review by authorised teams. Security measures are assessed with each institution according to its context and requirements.']]],
    resources: ['Resources and news', 'Guided paths, practical guides and Algerian and international regulatory watch: understand your obligations and see what has changed.'],
    regulation: ['Regulatory context', 'The Algerian texts that shape customer due diligence and AML/CFT, and what they mean for compliance teams.'],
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
  },
  aml: {
    genikyc: ['Identify and verify the customer, their representative and beneficial owners before onboarding and throughout the relationship', 'Keep documents and a record of checks', 'Match due diligence to the customer’s risk level', 'Record checks within the internal control framework'],
    geniocr: ['Verify identity using reliable documents', 'Ensure the accuracy of the information in the file', 'Keep a record of the checks', 'Protect the personal data processed in customer files'],
    genifraud: ['Verify identity using reliable documents', 'Detect inconsistent or forged documents during identity verification', 'Record anomalies and, where needed, support a suspicious transaction report to the CTRF', 'Keep a record of the checks'],
    geniscreen: ['Apply freezing measures without delay to persons and entities on UN lists and the national list', 'Identify politically exposed persons and apply enhanced due diligence', 'Screen against lists applied by foreign correspondents: OFAC, European Union, United Kingdom', 'Keep a record of the checks'],
    genirisk: ['Classify each customer using the institution’s risk self-assessment', 'Apply enhanced measures to PEPs and high-risk countries', 'Document the assessment and update it when the profile changes', 'Keep a record of decisions'],
    genirevision: ['Keep customer information up to date throughout the relationship', 'Review high-risk customers more often and record each review', 'Keep a record of the checks'],
    geniaml: ['Monitor transactions against the customer’s profile', 'Report suspicious transactions to the CTRF, following the institution’s procedures', 'Keep a record of the analysis', 'Keep the suspicious transaction report confidential: do not inform the customer (Law No. 05-01)']
  },
  demoSteps: ['How the conversation works', [
    ['You write to us', 'Describe your institution, your priorities and the modules that interest you, without attaching customer data.'],
    ['An initial scoping call', 'We get back to you to understand your current workflows, regulatory constraints and information systems.'],
    ['A tailored presentation', 'Depending on each module’s maturity: example workflows, mock-ups or a demo, always with fictional data.']]],
  regulation: {
    brief: ['Algeria at a glance', [
      ['Supervisors', 'Bank of Algeria and Banking Commission (banks, financial institutions, Algérie Poste financial services) · Insurance Supervision Commission'],
      ['Financial intelligence unit', 'CTRF: receives and analyses suspicious transaction reports'],
      ['Data protection', 'ANPDP · Law No. 18-07 as amended by Law No. 25-11'],
      ['Key texts', 'Law No. 05-01 as amended · Regulation No. 24-03 · KYC Instruction No. 04-2026'],
      ['FATF status', 'Removed from the grey list on 19 June 2026 · follow-up by MENAFATF']
    ]],
    watchLink: 'Full regulatory watch, with upcoming deadlines',
    asOf: 'Summary as of 3 December 2026',
    timelineIntro: ['Timeline', 'A substantially strengthened framework since 2023', 'Laws, decrees and Bank of Algeria texts followed one another while Algeria was under increased FATF monitoring.'],
    timeline: [
      ['February 2023', 'Law No. 23-01 amends and supplements Law No. 05-01 on preventing and combating money laundering and terrorist financing.'],
      ['June 2023', 'Law No. 23-09 on the monetary and banking law replaces Ordinance No. 03-11 on money and credit. Regulation No. 11-08 on banks’ internal control remains the reference for the control framework.'],
      ['July 2023', 'MENAFATF publishes Algeria’s Mutual Evaluation Report (12 July), based on an on-site visit in summer 2022: it underpins the action plan.'],
      ['November 2023', 'Four executive decrees of 29 November 2023 (Nos. 23-428 to 23-431) set out the framework: asset freezing, the public register of beneficial owners kept by the CNRC, risk-based supervision and the targeted international sanctions committee.'],
      ['July 2024', 'The Bank of Algeria adopts Regulation No. 24-03 on preventing and combating money laundering, terrorist financing and proliferation financing. Executive Decree No. 24-242 governs obliged entities’ internal control programmes.'],
      ['October 2024', 'The FATF places Algeria under increased monitoring, known as the “grey list”, with an action plan.'],
      ['November 2024', 'Instruction No. 03-2024 sets out customer due diligence; guidelines cover identifying and verifying beneficial owners.'],
      ['March 2025', 'Three executive decrees govern the freezing and seizure of funds, the targeted international sanctions committee and the national list of terrorist persons and entities.'],
      ['May – July 2025', 'The Bank of Algeria issues guidelines on customer due diligence and risk self-assessment. Laws No. 25-10 (AML/CFT) and No. 25-11 (personal data) are enacted on 24 July.'],
      ['September – October 2025', 'Regulation No. 25-14 supplements Regulation No. 24-03. New guidelines cover politically exposed persons and high-risk countries.'],
      ['February 2026', 'On 13 February, the FATF finds Algeria’s action plan substantially completed and plans an on-site visit.'],
      ['April 2026', 'Instruction No. 04-2026 sets a common KYC procedure for banks, financial institutions and Algérie Poste financial services. FATF experts carry out their on-site visit.'],
      ['June 2026', 'After MENAFATF’s follow-up report (31 May), the FATF removes Algeria from its grey list on 19 June. Follow-up now sits with the regional body, MENAFATF.']
    ],
    impactIntro: ['What it means', 'Four expectations for compliance teams', 'Leaving the grey list does not close the matter: attention turns to how well controls work over time.'],
    impacts: [
      ['Demonstrate effectiveness, file by file', 'Be able to show what was checked, by whom, when and on what basis, and retrieve it during an internal audit or inspection.', ['genikyc', 'genirevision']],
      ['Apply a unified KYC procedure', 'Identify and verify the customer, their representative and beneficial owners before onboarding and throughout the relationship.', ['genikyc', 'geniocr', 'genifraud']],
      ['Match due diligence to risk', 'Classify customers using the institution’s risk self-assessment and apply enhanced measures to PEPs and high-risk countries.', ['genirisk', 'geniscreen']],
      ['Screen and freeze without delay', 'Check customers against United Nations lists and the national list, which underpin asset freezing, and against OFAC, EU and UK lists applied by foreign correspondent banks. Document how each match is handled.', ['geniscreen']]
    ],
    textsIntro: ['Reference texts', 'The GENI COMPLY reference framework', 'Banking and prudential law, the anti-money laundering framework, internal control standards and international standards, with links to official publications. The texts cited on each product page come from this list.'],
    groups: { 'bank-law': 'National banking and prudential law', aml: 'National anti-money laundering framework', 'ic-intl': 'International internal control standards', intl: 'International financial compliance standards', insurance: 'Insurance sector', lists: 'Reference sanctions lists', data: 'Data protection and cybersecurity', ai: 'Artificial intelligence' },
    disclaimer: 'Informative summary based on published texts, as of 3 December 2026. It is not legal advice: refer to the Official Journal and Bank of Algeria publications.'
  }
};
