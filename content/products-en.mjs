export default {
  genikyc: [
    'KYC and KYB files, from onboarding to review',
    'GeniKYC brings each customer’s documents, beneficial owners, checks and decisions together in a single file, for individuals and companies alike, following the steps of the Bank of Algeria KYC procedure.',
    'Documents collected in branches, approvals sent by email, due dates tracked in a spreadsheet: when the file is scattered, no one knows what is missing or who should act. And during an inspection, the institution must prove file by file that the KYC procedure was applied.',
    ['KYC for individuals', 'KYB for legal entities', 'Ultimate beneficial owner (UBO) identification', 'Occasional customer management', 'Document collection and checks', 'Periodic and event-driven reviews', 'Approval workflows', 'Alerts and tasks', 'File history', 'Compliance reporting'],
    'Opening an account for a limited company. The branch uploads the articles of association, the trade register extract and the manager’s ID; GeniKYC flags the missing document and identifies shareholders holding 25% or more. The complete file goes to compliance for approval, with a recorded reason.',
    ['Open the file', 'Collect and check documents', 'Approve and justify the decision', 'Schedule the next review'],
    'Complete files before approval, due dates visible to every team, and a history ready for internal control and for Bank of Algeria inspections.',
    'GeniKYC is the foundation of the file: GeniOCR, GeniFraud, GeniScreen and GeniRisk plug into it. Exchanges with your tools (core system, document management) and access levels are agreed with your institution.',
    [
     ['Does GeniKYC also handle companies (KYB)?', 'Yes: companies, associations and sole traders, with their representatives and beneficial owners.'],
     ['Can a review be started outside the schedule?', 'Yes. An event (change of shareholder, expired document, new screening alert) can trigger a review in addition to periodic due dates.'],
     ['Does GeniKYC follow the Bank of Algeria KYC instruction?', 'The file is organised around identifying and verifying the customer, their representative and beneficial owners, before and during the relationship. Mapping to your internal procedures is done during scoping.'],
     ['Do required documents vary by customer?', 'Yes. The institution sets a document checklist per segment: individual, sole trader, company, association or occasional customer.'],
     ['How are decisions recorded?', 'Each step keeps the author, date, documents consulted and the reason for the decision. The history can be presented during an internal audit or inspection.'],
     ['Can GeniKYC be used without the other modules?', 'Yes. GeniKYC is the foundation of the file; GeniOCR, GeniScreen, GeniRisk or GeniFraud can be added over time.']
    ]
  ],
  geniocr: [
    'Document reading and extraction, in French and Arabic',
    'GeniOCR uses artificial intelligence to read the documents in a customer file, in French and in Arabic, and extract the fields that matter. Every uncertain value is flagged for review, never approved silently.',
    'Re-keying an ID card or a trade register extract takes time and introduces errors. Algerian documents mix Arabic and French, and scan quality varies from branch to branch.',
    ['Optical character recognition (OCR)', 'Structured field extraction', 'Administrative document analysis and classification', 'Support for Algerian documents', 'French and Arabic recognition', 'Consistency checks', 'API integration'],
    'A relationship manager scans a manager’s ID card and trade register extract. GeniOCR recognises both documents, pre-fills the file and flags a hard-to-read number, which the analyst confirms from the document.',
    ['Receive the document', 'Recognise the document type', 'Extract the fields', 'Confirm uncertain values'],
    'Less re-keying, discrepancies spotted earlier, and for every field a record of its origin: read automatically or corrected by an analyst.',
    'GeniOCR feeds GeniKYC and can be called by API from your onboarding tools. Accepted formats, confidence thresholds and error handling are agreed with your institution.',
    [
     ['Which languages are read?', 'French and Arabic, including on the same document, as is often the case with Algerian administrative documents.'],
     ['Can an extraction be corrected?', 'Yes. An authorised person corrects the field from the source document; the value read and the correction both stay in the history.'],
     ['Which documents are covered?', 'Common KYC and KYB documents: identity documents, trade register extracts, tax registration certificates, articles of association and proof of address. The list is agreed with each institution.'],
     ['What happens if the image quality is poor?', 'The field is flagged as uncertain, or the document is sent back for a new capture. No doubtful value is accepted without human verification.'],
     ['Are documents reused for other purposes?', 'No. GeniOCR is designed to process documents only for the customer’s file, in line with the institution’s retention policy and Law No. 18-07.'],
     ['Can GeniOCR be used beyond KYC?', 'The customer file is the first use case. Other document flows, such as credit or merchant files, may be explored later.']
    ]
  ],
  genirisk: [
    'Customer risk scoring',
    'GeniRisk rates each customer using your institution’s risk grid and shows, factor by factor, what led to the result.',
    'When each branch applies its own grid, two comparable customers end up with different ratings. During an inspection, you must be able to explain a rating and find the grid version that was used. And due diligence must stay proportionate: simplified, standard or enhanced (EDD) depending on the assessed level, taking screening results into account.',
    ['Customer risk assessment and classification', 'Configurable scoring matrices', 'Risk factor weighting', 'Customisable business rules', 'Explainable results', 'Assessment history', 'Risk reassessment', 'Due diligence derived from the level: simplified, standard, enhanced (EDD)', 'GeniScreen results built in'],
    'A business customer adds an import activity with a partner country rated high risk. GeniRisk reassesses the file: the rating moves from low to moderate, showing the two factors involved, and the analyst approves the new rating.',
    ['Gather the factors', 'Apply the grid', 'Review contributions', 'Approve and archive'],
    'Consistent ratings across branches, explainable factor by factor, and linked to a dated version of the grid. The due diligence applied follows the level: simplified, standard or enhanced (EDD).',
    'GeniRisk receives data from the GeniKYC file and GeniScreen results, then returns a detailed risk rating. The grid and its weightings are those your institution approves.',
    [
     ['Who sets the weightings?', 'The institution. It configures its grid, and every change is approved and dated.'],
     ['Are the results explainable?', 'Yes. Every risk rating comes with the factors used and their contribution to the score.'],
     ['Which factors can the scoring matrix include?', 'Customer type, business activity, countries and regions, products and channels, PEP status, screening results and length of relationship, according to the matrix the institution defines.'],
     ['How does GeniRisk fit the risk-based approach?', 'It applies, customer by customer, the classification derived from the institution’s risk self-assessment, in line with Bank of Algeria guidelines.'],
     ['What happens when the matrix changes?', 'Each matrix version is dated. Assessments stay linked to the version used, and a reassessment can be run on the files concerned.'],
     ['Can an analyst override a risk level?', 'An override is possible depending on permissions, with a mandatory reason and a retained history.']
    ]
  ],
  genifraud: [
    'Document fraud detection',
    'GeniFraud analyses the scan of each document, checks it against official sources and spots inconsistencies between the documents in a file, then explains each signal so the analyst can decide.',
    'A date that doesn’t match, a number in the wrong format, an edited area: signs of document fraud are subtle and get lost in volume. A signal without an explanation cannot be investigated.',
    ['Document scan analysis', 'Check against official sources', 'Inconsistency identification', 'Cross-document checks', 'Alert management', 'Human review of anomalies'],
    'The date of birth on the ID card differs from the one on the form, and the photo shows signs of editing. GeniFraud flags both points; the analyst requests a new document and records the conclusion.',
    ['Receive the document scans', 'Analyse the image and check official sources', 'Flag discrepancies', 'Resolve through human review'],
    'Reviews focused on the documents that warrant them, reasoned conclusions, and solid evidence if a suspicious transaction report needs support.',
    'GeniFraud signals are added to the GeniKYC file, with the fields concerned and an explanation of the check. Active checks and thresholds are configured with your institution.',
    [
     ['What type of fraud is covered?', 'Document fraud: forged, altered or inconsistent documents, detected by analysing the scan and checking official sources. Payment fraud detection is not yet in place.'],
     ['Is an alert proof?', 'No. It is an explained signal that an analyst reviews before reaching any conclusion.'],
     ['Which checks are planned?', 'Scan analysis (edited areas, fonts, photo), checks of the document against official sources, consistency of information across documents, checks on formats, numbers and dates, comparison with declared data and detection of visual signs of editing.'],
     ['How are false alerts kept down?', 'Active checks and their thresholds are configurable. The institution relies on its analysts’ conclusions to tune its rules.'],
     ['Are document images sent outside?', 'No. Analysis runs on the platform, hosted by GENI in Algeria or installed at the institution.'],
     ['Does GeniFraud replace examining originals?', 'No. It helps focus the examination on the documents and fields that warrant it.']
    ]
  ],
  geniscreen: [
    'Sanctions and PEP screening',
    'GeniScreen checks your customers and their beneficial owners against sanctions and PEP lists, in Arabic and French, and keeps a record of how every match was resolved.',
    'One name can be written many ways: Mohamed, Mohammed, محمد. Namesakes trigger waves of alerts, and every dismissed match must be justified. For the UN and national lists, freezing measures apply without delay.',
    ['Screening of customers and beneficial owners', 'UN Consolidated List and Algerian national list (asset freezing)', 'OFAC (SDN), European Union and United Kingdom lists', 'Other lists according to the institution’s policy', 'Politically exposed persons (PEPs) and their associates', 'Potential match management', 'Re-screening after every list update', 'False-positive handling', 'Screening history'],
    'The UN Security Council adds a person to its Consolidated List. As soon as the list is updated, GeniScreen re-screens the customer base and flags two potential matches. The analyst dismisses the first, a namesake with a different date of birth, and escalates the second to the head of compliance, who decides on the freeze.',
    ['Choose the lists', 'Screen the customer and beneficial owners', 'Resolve each match', 'Re-screen after every update'],
    'Less time lost on namesakes, documented and repeatable decisions, and a dated record of every check to show during an inspection.',
    'GeniScreen is called by API: in real time at onboarding, or in batches for the whole portfolio. List sources and update frequency are agreed with your institution.',
    [
     ['Which lists are screened?', 'The UN Security Council Consolidated List and the Algerian national list, which underpin freezing duties, as well as the OFAC (SDN), European Union and United Kingdom lists. Other lists can be added according to the institution’s policy.'],
     ['How is a namesake dismissed?', 'The analyst compares the date of birth, nationality and available identifiers, then dismisses the match with a mandatory reason. The reason and the details reviewed stay in the history.'],
     ['Are customer names sent abroad?', 'No. Only the international sanctions lists are retrieved; matching against your customers runs in Algeria, on the platform hosted by GENI or installed at your premises.'],
     ['Are politically exposed persons covered?', 'Yes, including family members and close associates, depending on the sources selected.'],
     ['What happens when a list is updated?', 'The whole customer base is re-screened, and new matches go straight to the analyst’s queue.'],
     ['Can screening be called from another system?', 'Yes, by API: in real time at onboarding, and in batches for the existing portfolio.']
    ]
  ],
  genirevision: [
    'KYC review management',
    'GeniRevision will organise review campaigns, with artificial intelligence helping to prioritise files: due dates set by risk, reviews triggered by events, and progress tracked by team.',
    'High-risk customers must be reviewed more often, and a change of shareholder or an expired document cannot wait for the due date. Without oversight, delays pile up and stay invisible until the inspection.',
    ['Review schedules based on internal rules', 'Event-driven reviews', 'Work queues and reminders', 'Tracking documents due for renewal', 'Review and approval history'],
    'The compliance team opens this month’s campaign: 42 files to review. A change of shareholder reported for a business customer adds a priority file, assigned to the analyst already handling that portfolio.',
    ['Identify the need for review', 'Assign and prioritise the file', 'Update documents and checks', 'Close and record the review'],
    'A better-balanced workload, delays visible before they become findings, and for each review a record of what was updated.',
    'GeniRevision will build on GeniKYC files and GeniRisk ratings. File sharing and access rights will be defined during scoping with the first institutions.',
    [
     ['How does it complement GeniKYC?', 'GeniKYC holds the customer file. GeniRevision runs the campaigns: who reviews what, and by when.'],
     ['Will off-cycle reviews be possible?', 'Yes: an event will be able to trigger a review without waiting for the due date.'],
     ['Does the tool impose review frequencies?', 'No. They follow the institution’s policy, usually by risk level, and are configured accordingly.'],
     ['Which events can trigger a review?', 'A change of shareholder or director, an expired document, a new screening result, a higher risk level or a reported unusual transaction.'],
     ['How is a review campaign tracked?', 'By team or branch: files to review, in progress, overdue and closed.'],
     ['Why is GeniRevision marked “Upcoming”?', 'Its scope is being defined and will be refined with the first interested institutions.']
    ]
  ],
  geniaml: [
    'AML/CFT transaction monitoring',
    'GeniAML is on the roadmap: it will monitor transactions against each customer’s profile and prepare documented alerts for AML/CFT analysts.',
    'An unusual transaction only stands out against the customer’s profile. Without context, alerts multiply and their analysis is hard to document all the way to a suspicious transaction report.',
    ['Transaction monitoring', 'Detection of atypical activity', 'AML/CFT alert management', 'Analysis of suspicious operations'],
    'Planned scenario: an individual customer receives several transfers in one week that bear no relation to the declared activity. A rule flags the deviation; the analyst reviews the alert with the profile and history, then records the outcome.',
    ['Gather transactions', 'Evaluate signals', 'Review alerts', 'Record follow-up'],
    'Contextualised alerts, an analysis documented end to end, and organised evidence if a suspicious transaction report is decided.',
    'GeniAML will build on transaction flows from the core system, the GeniKYC profile and the GeniRisk rating. Flows, rules and interfaces will be specified during scoping.',
    [
     ['What is the timetable?', 'GeniAML is a future product. No availability date has been announced.'],
     ['How does it relate to GeniFraud?', 'GeniAML targets transactions. GeniFraud focuses on document checks.'],
     ['What data will be needed?', 'Transaction feeds from the core banking system, customer profile data and the risk level assigned by GeniRisk.'],
     ['Will GeniAML file suspicious transaction reports?', 'The decision to report rests with the institution and its compliance officer. The aim is to prepare a documented alert that makes analysis easier.'],
     ['Will high-risk countries be taken into account?', 'Rules will be able to include the geographic criteria the institution defines, including jurisdictions identified by the FATF and the Bank of Algeria.'],
     ['How can we contribute to the roadmap?', 'Describe your monitoring needs through the demo request page: these conversations shape the module’s scope.']
    ]
  ]
};
