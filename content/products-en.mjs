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
    [['Does the scope include businesses?', 'Yes. KYB, representatives and beneficial owners are in scope.'], ['Can a review be started outside the normal cycle?', 'Event-driven reviews are planned alongside periodic reviews.'],
     ['Does GeniKYC follow the Bank of Algeria KYC instruction?', 'The file is organised around identifying and verifying the customer, their representative and beneficial owners, before and during the relationship. Mapping to your internal procedures is done during scoping.'],
     ['Do required documents vary by customer?', 'Yes. The institution sets a document checklist per segment: individual, sole trader, company, association or occasional customer.'],
     ['How are decisions recorded?', 'Each step keeps the author, date, documents consulted and the reason for the decision. The history can be presented during an internal audit or inspection.'],
     ['Can GeniKYC be used without the other modules?', 'Yes. GeniKYC is the foundation of the file; GeniOCR, GeniScreen, GeniRisk or GeniFraud can be added over time.']
    ]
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
    [['Which languages are planned?', 'French and Arabic, with a focus on Algerian administrative documents.'], ['Can extracted data be corrected?', 'The planned workflow lets authorised staff verify and correct fields.'],
     ['Which documents are covered?', 'Common KYC and KYB documents: identity documents, trade register extracts, tax registration certificates, articles of association and proof of address. The list is agreed with each institution.'],
     ['What happens if the image quality is poor?', 'The field is flagged as uncertain, or the document is sent back for a new capture. No doubtful value is accepted without human verification.'],
     ['Are documents reused for other purposes?', 'No. GeniOCR is designed to process documents only for the customer’s file, in line with the institution’s retention policy and Law No. 18-07.'],
     ['Can GeniOCR be used beyond KYC?', 'The customer file is the first use case. Other document flows, such as credit or merchant files, may be explored later.']
    ]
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
    [['Who sets the weights?', 'The goal is to let institutions configure their own scoring matrix and approve changes.'], ['Will results be explainable?', 'Reporting the factors and their contributions is part of the planned scope.'],
     ['Which factors can the scoring matrix include?', 'Customer type, business activity, countries and regions, products and channels, PEP status, screening results and length of relationship, according to the matrix the institution defines.'],
     ['How does GeniRisk fit the risk-based approach?', 'It applies, customer by customer, the classification derived from the institution’s risk self-assessment, in line with Bank of Algeria guidelines.'],
     ['What happens when the matrix changes?', 'Each matrix version is dated. Assessments stay linked to the version used, and a reassessment can be run on the files concerned.'],
     ['Can an analyst override a risk level?', 'An override is possible depending on permissions, with a mandatory reason and a retained history.']
    ]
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
    [['What type of fraud does it address?', 'GeniFraud focuses on risks in documents and their data.'], ['Does an alert establish fraud?', 'An alert is a signal to investigate. The planned workflow includes human review.'],
     ['Which checks are planned?', 'Consistency of information across documents, checks on formats, numbers and dates, comparison with declared data and detection of visual signs of editing.'],
     ['How are false alerts kept down?', 'Active checks and their thresholds are configurable. Analysts’ conclusions are used to tune the rules.'],
     ['What happens to a confirmed anomaly?', 'The analyst records the conclusion in the file. Next steps, from requesting an additional document to filing a suspicious transaction report, follow the institution’s procedures.'],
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
    [['Which lists are screened?', 'The UN Security Council Consolidated List and the Algerian national list, which underpin freezing duties, as well as the OFAC (SDN), European Union and United Kingdom lists. Other lists can be added according to the institution’s policy.'], ['How is a namesake dismissed?', 'The analyst compares the date of birth, nationality and available identifiers, then dismisses the match with a mandatory reason. The reason and the details reviewed stay in the history.'],
     ['Why also screen against OFAC, EU and UK lists?', 'Not all of these lists fall under Algerian law, but correspondent banks and foreign partners apply them. Screening against them reduces the risk of international transactions being blocked or rejected.'],
     ['Are politically exposed persons covered?', 'Yes, including family members and close associates, depending on the sources selected.'],
     ['What happens when a list is updated?', 'The whole customer base is re-screened, and new matches go straight to the analyst’s queue.'],
     ['Can screening be called from another system?', 'Yes, by API: in real time at onboarding, and in batches for the existing portfolio.']
    ]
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
    [['How does it complement GeniKYC?', 'GeniKYC covers the full customer record. GeniRevision focuses on managing reviews and deadlines.'], ['Are out-of-cycle reviews planned?', 'Yes, they are part of the proposed scope.'],
     ['Does the tool impose review frequencies?', 'No. They follow the institution’s policy, usually by risk level, and are configured accordingly.'],
     ['Which events can trigger a review?', 'A change of shareholder or director, an expired document, a new screening result, a higher risk level or a reported unusual transaction.'],
     ['How is a review campaign tracked?', 'By team or branch: files to review, in progress, overdue and closed.'],
     ['Why is GeniRevision marked “Upcoming”?', 'Its scope is being defined and will be refined with the first interested institutions.']
    ]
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
    [['What is the timetable?', 'GeniAML is a future product. No availability date has been announced.'], ['How does it relate to GeniFraud?', 'GeniAML targets transactions. GeniFraud focuses on document checks.'],
     ['What data will be needed?', 'Transaction feeds from the core banking system, customer profile data and the risk level assigned by GeniRisk.'],
     ['Will GeniAML file suspicious transaction reports?', 'The decision to report rests with the institution and its compliance officer. The aim is to prepare a documented alert that makes analysis easier.'],
     ['Will high-risk countries be taken into account?', 'Rules will be able to include the geographic criteria the institution defines, including jurisdictions identified by the FATF and the Bank of Algeria.'],
     ['How can we contribute to the roadmap?', 'Describe your monitoring needs through the demo request page: these conversations shape the module’s scope.']
    ]
  ]
};
