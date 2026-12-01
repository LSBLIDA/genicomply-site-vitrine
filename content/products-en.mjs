export default {
  genikyc: [
    'Customer due diligence and file management',
    'Bring documents, checks and decisions together to follow each file from onboarding to review.',
    'Documents and approvals distributed across branches, tools and teams make follow-up difficult. A shared record shows what is missing, who needs to act and when a review is due.',
    ['KYC for individuals', 'KYB for legal entities', 'Ultimate beneficial owner (UBO) identification', 'Occasional customer management', 'Document collection and checks', 'Periodic and event-driven reviews', 'Approval workflows', 'Alerts and tasks', 'File history', 'Compliance reporting'],
    'A bank prepares to open a corporate account. The branch gathers documents and beneficial ownership information, then submits the file for approval.',
    ['Create the file', 'Collect and check documents', 'Approve and record the decision', 'Schedule the next review'],
    'Give teams a shared view of incomplete files, pending tasks and deadlines, with the context of each decision.',
    'The planned customer record coordinates exchanges with GeniOCR, GeniFraud, GeniScreen and GeniRisk. Interfaces and access levels will be agreed with each institution.',
    [['Does the scope include businesses?', 'Yes. KYB, representatives and beneficial owners are in scope.'], ['Can a review be started outside the normal cycle?', 'Event-driven reviews are planned alongside periodic reviews.']]
  ],
  geniocr: [
    'Intelligent document processing',
    'Turn administrative documents into structured fields analysts can verify.',
    'Manual entry slows processing and can introduce discrepancies. Image quality, language and document format affect extraction.',
    ['Optical character recognition (OCR)', 'Structured field extraction', 'Administrative document analysis and classification', 'Support for Algerian documents', 'French and Arabic recognition', 'Consistency checks', 'API integration'],
    'During KYC collection, extracted fields populate a draft. An analyst checks uncertain values against the source document.',
    ['Receive the document', 'Identify the document type', 'Extract fields', 'Confirm values'],
    'Reduce re-entry and make discrepancies or uncertain values easier to spot.',
    'The planned API exchanges documents and structured results. Formats, confidence thresholds and error handling remain to be validated.',
    [['Which languages are planned?', 'French and Arabic, with a focus on Algerian administrative documents.'], ['Can extracted data be corrected?', 'The planned workflow lets authorised staff verify and correct fields.']]
  ],
  genirisk: [
    'Customer risk scoring',
    'Apply explainable risk rules and keep the factors that contributed to each assessment.',
    'Scattered scoring models make assessments hard to compare. Teams need to explain the classification and retrieve the parameters used.',
    ['Customer risk assessment and classification', 'Configurable scoring matrices', 'Risk factor weighting', 'Customisable business rules', 'Explainable results', 'Assessment history', 'Risk reassessment'],
    'A profile change triggers reassessment. An analyst compares previous and updated factors before documenting the decision.',
    ['Gather risk factors', 'Apply the rules', 'Review contributing factors', 'Record the assessment'],
    'Make assessments more consistent and easier to review using the factors and scoring model version.',
    'The planned engine receives KYC attributes and returns a detailed assessment according to rules the institution approves.',
    [['Who sets the weights?', 'The goal is to let institutions configure their own scoring matrix and approve changes.'], ['Will results be explainable?', 'Reporting the factors and their contributions is part of the planned scope.']]
  ],
  genifraud: [
    'Document fraud detection',
    'Help analysts spot inconsistencies and signs of tampering across documents in a customer file.',
    'Discrepancies and signs of manipulation need contextual review. Analysts need to understand why a document was flagged.',
    ['Document anomaly detection', 'Inconsistency identification', 'Analysis of possible tampering', 'Cross-document checks', 'Alert management', 'Human review of anomalies'],
    'Two documents in a file contain conflicting data. A check highlights the affected fields and an analyst requests clarification or documents the discrepancy.',
    ['Receive documents', 'Compare signals and fields', 'Flag discrepancies', 'Assess through human review'],
    'Prioritise documents for review and retain the evidence supporting the analyst’s decision.',
    'Document alerts are intended to add context and affected fields to the customer’s KYC record.',
    [['What type of fraud does it address?', 'GeniFraud focuses on risks in documents and their data.'], ['Does an alert establish fraud?', 'An alert is a signal to investigate. The planned workflow includes human review.']]
  ],
  geniscreen: [
    'Sanctions and PEP screening',
    'Assess potential matches and keep a record of checks and how they were resolved.',
    'Spelling variants and similar names can produce ambiguous matches. Analysts need context and the source of each match.',
    ['Customer screening', 'PEP, sanctions and watchlists', 'Potential match management', 'Periodic and event-driven re-screening', 'False-positive handling', 'Screening history'],
    'Re-screening flags a name match. An analyst compares the available details, records the conclusion and retains the history.',
    ['Select the lists', 'Search for matches', 'Assess the results', 'Record and repeat checks'],
    'Make checks reproducible and document false positives, escalations and re-screening decisions.',
    'List sources, access and update frequency will be agreed with each institution. The KYC record receives information relevant to reviewing a match.',
    [['Which lists will be used?', 'Sources, coverage and update frequency will be defined during scoping.'], ['How will similar names be handled?', 'The planned workflow provides comparison data, human review and recorded decision reasons.']]
  ],
  genirevision: [
    'KYC review management',
    'Organise review campaigns, deadlines and updates to customer files.',
    'Teams follow different schedules by risk profile and need to address significant changes between scheduled reviews.',
    ['Review schedules based on internal rules', 'Event-driven reviews', 'Work queues and reminders', 'Tracking documents due for renewal', 'Review and approval history'],
    'A compliance team prepares the month’s reviews and adds a priority file after a change in a customer’s ownership.',
    ['Identify the need for review', 'Assign and prioritise the file', 'Update documents and checks', 'Close and record the review'],
    'Balance workloads across campaigns and make deadlines, overdue reviews and decisions more visible.',
    'GeniRevision is planned as a specialist review coordination module linked to GeniKYC. File sharing and access rules remain to be validated.',
    [['How does it complement GeniKYC?', 'GeniKYC covers the full customer record. GeniRevision focuses on managing reviews and deadlines.'], ['Are out-of-cycle reviews planned?', 'Yes, they are part of the proposed scope.']]
  ],
  geniaml: [
    'AML/CFT transaction monitoring',
    'A roadmap module for reviewing unusual transaction activity and managing AML/CFT alerts.',
    'Transaction monitoring requires context on operations, documentation of signals and a review process for alerts.',
    ['Transaction monitoring', 'Detection of atypical activity', 'AML/CFT alert management', 'Analysis of suspicious operations'],
    'Proposed scenario: a rule identifies a departure from the expected activity profile. A team reviews the signal in context and records how it was handled.',
    ['Gather transactions', 'Evaluate signals', 'Review alerts', 'Record follow-up'],
    'Give analysts shared context for prioritising and documenting alerts.',
    'Transaction feeds, rules and interfaces remain to be specified. The current priority is defining scope and dependencies.',
    [['What is the timetable?', 'GeniAML is a future product. No availability date has been announced.'], ['How does it relate to GeniFraud?', 'GeniAML targets transactions. GeniFraud focuses on document checks.']]
  ]
};
