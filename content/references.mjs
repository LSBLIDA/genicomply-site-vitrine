// Textes de référence cités sur les fiches produits et la page « Contexte réglementaire ».
// Chaque entrée : lien officiel (HTTPS) puis, par langue, [intitulé, utilité pour le lecteur].
// Vérifier les intitulés et liens au Journal officiel avant toute mise à jour.
export const references = {
  'gafi-recos': {
    url: 'https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html',
    fr: ['Recommandations du GAFI : normes internationales de lutte contre le blanchiment de capitaux et le financement du terrorisme et de la prolifération',
      'Notamment R.1 (approche par les risques), R.6 et R.7 (sanctions financières ciblées), R.10 (vigilance), R.12 (PPE), R.20 (déclaration de soupçon), R.24 (bénéficiaires effectifs).'],
    en: ['FATF Recommendations: international standards on combating money laundering and the financing of terrorism and proliferation',
      'In particular R.1 (risk-based approach), R.6 and R.7 (targeted financial sanctions), R.10 (customer due diligence), R.12 (PEPs), R.20 (suspicious transaction reporting), R.24 (beneficial ownership).'],
    ar: ['توصيات مجموعة العمل المالي: المعايير الدولية لمكافحة غسل الأموال وتمويل الإرهاب وتمويل الانتشار',
      'لا سيما التوصية 1 (النهج القائم على المخاطر)، و6 و7 (العقوبات المالية المستهدفة)، و10 (العناية الواجبة)، و12 (الأشخاص المعرّضون سياسيًا)، و20 (الإبلاغ عن المعاملات المشبوهة)، و24 (المستفيدون الحقيقيون).']
  },
  'gafi-bo': {
    url: 'https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-Beneficial-Ownership-Legal-Persons.html',
    fr: ['Guide du GAFI sur les bénéficiaires effectifs des personnes morales (Recommandation 24, 2023)',
      'La note interprétative cite un seuil de détention à titre d’exemple : 25 %. Le guide existe aussi en français et en arabe.'],
    en: ['FATF Guidance on Beneficial Ownership of Legal Persons (Recommendation 24, 2023)',
      'The interpretive note gives an example ownership threshold of 25%. The guidance is also available in French and Arabic.'],
    ar: ['إرشادات مجموعة العمل المالي بشأن المستفيدين الحقيقيين من الأشخاص الاعتبارية (التوصية 24، 2023)',
      'تذكر المذكرة التفسيرية عتبة ملكية على سبيل المثال: 25%. والإرشادات متاحة أيضًا بالعربية والفرنسية.']
  },
  'onu-liste': {
    url: 'https://www.un.org/securitycouncil/content/un-sc-consolidated-list',
    fr: ['Liste récapitulative du Conseil de sécurité des Nations unies',
      'Personnes et entités visées par les sanctions du Conseil de sécurité ; elle fonde les obligations de gel des fonds en Algérie.'],
    en: ['United Nations Security Council Consolidated List',
      'Individuals and entities subject to Security Council sanctions; it underpins asset freezing duties in Algeria.'],
    ar: ['القائمة الموحدة لمجلس الأمن التابع للأمم المتحدة',
      'الأشخاص والكيانات الخاضعون لعقوبات مجلس الأمن، وعليها تقوم التزامات تجميد الأموال في الجزائر.']
  },
  'ofac-sdn': {
    url: 'https://ofac.treasury.gov/sanctions-list-service',
    fr: ['Liste SDN de l’OFAC (Trésor américain) et autres listes de l’OFAC',
      'Appliquée par les banques correspondantes pour les opérations en dollars et avec des contreparties américaines.'],
    en: ['OFAC SDN List (US Treasury) and other OFAC lists',
      'Applied by correspondent banks to US dollar transactions and US counterparties.'],
    ar: ['قائمة SDN لمكتب مراقبة الأصول الأجنبية (وزارة الخزانة الأمريكية) وقوائمه الأخرى',
      'تطبّقها البنوك المراسلة على المعاملات بالدولار ومع الأطراف الأمريكية.']
  },
  'ue-liste': {
    url: 'https://eu-sanctions-compliance-helpdesk.europa.eu/resources_fr',
    fr: ['Liste consolidée des personnes, groupes et entités faisant l’objet de sanctions financières de l’Union européenne',
      'Pertinente pour les flux avec l’Union européenne et les correspondants européens.'],
    en: ['Consolidated list of persons, groups and entities subject to EU financial sanctions',
      'Relevant to flows with the European Union and European correspondent banks.'],
    ar: ['القائمة الموحدة للأشخاص والمجموعات والكيانات الخاضعة للعقوبات المالية للاتحاد الأوروبي',
      'ذات صلة بالتدفقات مع الاتحاد الأوروبي والبنوك المراسلة الأوروبية.']
  },
  'uk-liste': {
    url: 'https://www.gov.uk/government/publications/the-uk-sanctions-list',
    fr: ['UK Sanctions List (Royaume-Uni)',
      'Seule source officielle des désignations britanniques depuis la fermeture de la liste consolidée de l’OFSI le 28 janvier 2026.'],
    en: ['UK Sanctions List (United Kingdom)',
      'The only official source of UK designations since the OFSI Consolidated List closed on 28 January 2026.'],
    ar: ['قائمة العقوبات البريطانية (UK Sanctions List)',
      'المصدر الرسمي الوحيد للتصنيفات البريطانية منذ إغلاق القائمة الموحدة لمكتب OFSI في 28 يناير 2026.']
  },
  'loi-05-01': {
    url: 'https://www.joradp.dz/FTP/JO-FRANCAIS/2025/F2025048.pdf',
    fr: ['Loi n° 05-01 du 6 février 2005 relative à la prévention et à la lutte contre le blanchiment d’argent et le financement du terrorisme, modifiée et complétée, notamment par les lois n° 23-01 du 7 février 2023 et n° 25-10 du 24 juillet 2025',
      'Socle des obligations des assujettis : vigilance à l’égard de la clientèle, conservation des documents, déclaration de soupçon.'],
    en: ['Law No. 05-01 of 6 February 2005 on preventing and combating money laundering and terrorist financing, as amended and supplemented, in particular by Law No. 23-01 of 7 February 2023 and Law No. 25-10 of 24 July 2025',
      'The basis for obliged entities’ duties: customer due diligence, record keeping and suspicious transaction reporting.'],
    ar: ['القانون رقم 05-01 المؤرخ في 6 فبراير 2005 المتعلق بالوقاية من تبييض الأموال وتمويل الإرهاب ومكافحتهما، المعدّل والمتمّم، لا سيما بالقانون رقم 23-01 المؤرخ في 7 فبراير 2023 والقانون رقم 25-10 المؤرخ في 24 يوليو 2025',
      'الأساس القانوني لالتزامات الخاضعين: واجب اليقظة تجاه العملاء وحفظ الوثائق والإخطار بالشبهة.']
  },
  'dec-23-430': {
    url: 'https://mfa.gov.dz/media/Decret_n23-430_Finale_Fr.pdf',
    fr: ['Décret exécutif n° 23-430 du 29 novembre 2023 fixant les conditions et modalités d’exercice des missions des autorités de régulation, de contrôle et/ou de surveillance à l’égard des assujettis',
      'Cadre de la supervision fondée sur les risques, dont l’identification des personnes politiquement exposées et des bénéficiaires effectifs.'],
    en: ['Executive Decree No. 23-430 of 29 November 2023 on how regulatory, control and supervisory authorities carry out their AML/CFT duties towards obliged entities',
      'Framework for risk-based supervision, including identifying politically exposed persons and beneficial owners.'],
    ar: ['المرسوم التنفيذي رقم 23-430 المؤرخ في 29 نوفمبر 2023 الذي يحدد شروط وكيفيات ممارسة سلطات الضبط و/أو الرقابة و/أو الإشراف لمهامها تجاه الخاضعين',
      'إطار الرقابة القائمة على المخاطر، بما في ذلك تحديد الأشخاص المعرّضين سياسيًا والمستفيدين الحقيقيين.']
  },
  'be-registre': {
    url: 'https://commerce.gov.dz/fr/actualites/communique-sur-la-declaration-du-beneficiaire-effectif',
    fr: ['Décret exécutif n° 23-429 du 29 novembre 2023 relatif au registre public des bénéficiaires effectifs des personnes morales de droit algérien, tenu au CNRC, révisé par le décret exécutif n° 26-163 du 20 avril 2026',
      'Source de référence pour vérifier les bénéficiaires effectifs déclarés par une société cliente.'],
    en: ['Executive Decree No. 23-429 of 29 November 2023 on the public register of beneficial owners of Algerian legal entities, kept by the CNRC, revised by Executive Decree No. 26-163 of 20 April 2026',
      'A reference source for checking the beneficial owners declared by a corporate customer.'],
    ar: ['المرسوم التنفيذي رقم 23-429 المؤرخ في 29 نوفمبر 2023 المتعلق بالسجل العمومي للمستفيدين الحقيقيين من الأشخاص المعنوية الخاضعة للقانون الجزائري لدى المركز الوطني للسجل التجاري، المراجَع بالمرسوم التنفيذي رقم 26-163 المؤرخ في 20 أبريل 2026',
      'مصدر مرجعي للتحقق من المستفيدين الحقيقيين الذين تصرّح بهم الشركة العميلة.']
  },
  'dec-25-sanctions': {
    url: 'https://www.mfa.gov.dz/targeted-international-sanctions-committee/legal-framework-1',
    fr: ['Décrets exécutifs n° 25-101, 25-102 et 25-103 du 12 mars 2025 : gel et/ou saisie des fonds, comité de suivi des sanctions internationales ciblées, liste nationale des personnes et entités terroristes',
      'Obligations de filtrage et de gel à l’égard des personnes et entités inscrites sur les listes des Nations unies et sur la liste nationale. Le décret n° 25-101 abroge le décret n° 23-428 du 29 novembre 2023.'],
    en: ['Executive Decrees Nos. 25-101, 25-102 and 25-103 of 12 March 2025: freezing and/or seizure of funds, the targeted international sanctions committee and the national list of terrorist persons and entities',
      'Screening and freezing duties for persons and entities on United Nations lists and the national list. Decree No. 25-101 repeals Decree No. 23-428 of 29 November 2023.'],
    ar: ['المراسيم التنفيذية رقم 25-101 و25-102 و25-103 المؤرخة في 12 مارس 2025: تجميد و/أو حجز الأموال، ولجنة متابعة العقوبات الدولية المستهدفة، والقائمة الوطنية للأشخاص والكيانات الإرهابية',
      'التزامات الفحص والتجميد تجاه الأشخاص والكيانات المدرجة في قوائم الأمم المتحدة وفي القائمة الوطنية. ويلغي المرسوم رقم 25-101 المرسوم رقم 23-428 المؤرخ في 29 نوفمبر 2023.']
  },
  'loi-23-09': {
    url: 'https://www.bank-of-algeria.dz/loi-monnaie-et-credit/',
    fr: ['Loi n° 23-09 du 21 juin 2023 portant loi monétaire et bancaire',
      'Cadre général de l’activité bancaire ; elle remplace l’ordonnance n° 03-11 relative à la monnaie et au crédit.'],
    en: ['Law No. 23-09 of 21 June 2023 on the monetary and banking law',
      'The general framework for banking activity; it replaces Ordinance No. 03-11 on money and credit.'],
    ar: ['القانون رقم 23-09 المؤرخ في 21 يونيو 2023 المتضمن القانون النقدي والمصرفي',
      'الإطار العام للنشاط المصرفي، وقد حلّ محل الأمر رقم 03-11 المتعلق بالنقد والقرض.']
  },
  'reg-11-08': {
    url: 'https://www.bank-of-algeria.dz/controle-interne-et-lutte-anti-blanchiment/',
    fr: ['Règlement de la Banque d’Algérie n° 11-08 du 28 novembre 2011 relatif au contrôle interne des banques et établissements financiers',
      'Cadre du contrôle interne, dont relèvent la fonction conformité et les contrôles LCB-FT ; toujours visé par les textes de 2025.'],
    en: ['Bank of Algeria Regulation No. 11-08 of 28 November 2011 on internal control of banks and financial institutions',
      'The internal control framework covering the compliance function and AML/CFT controls; still cited in 2025 texts.'],
    ar: ['نظام بنك الجزائر رقم 11-08 المؤرخ في 28 نوفمبر 2011 المتعلق بالرقابة الداخلية للبنوك والمؤسسات المالية',
      'إطار الرقابة الداخلية الذي تندرج فيه وظيفة الامتثال وضوابط مكافحة غسل الأموال وتمويل الإرهاب، ولا تزال نصوص 2025 تستند إليه.']
  },
  'reg-24-03': {
    url: 'https://www.bank-of-algeria.dz/stoodroa/2025/10/REG-N%C2%B025-14-FR.pdf',
    fr: ['Règlement de la Banque d’Algérie n° 24-03 du 24 juillet 2024 relatif à la prévention et à la lutte contre le blanchiment d’argent, le financement du terrorisme et le financement de la prolifération des armes de destruction massive, modifié et complété par le règlement n° 25-14 du 24 septembre 2025',
      'Dispositif LBC/FT/FP attendu des banques, établissements financiers et services financiers d’Algérie Poste.'],
    en: ['Bank of Algeria Regulation No. 24-03 of 24 July 2024 on preventing and combating money laundering, terrorist financing and proliferation financing, as amended and supplemented by Regulation No. 25-14 of 24 September 2025',
      'The AML/CFT/CPF framework expected of banks, financial institutions and Algérie Poste financial services.'],
    ar: ['نظام بنك الجزائر رقم 24-03 المؤرخ في 24 يوليو 2024 المتعلق بالوقاية من تبييض الأموال وتمويل الإرهاب وتمويل انتشار أسلحة الدمار الشامل ومكافحتها، المعدّل والمتمّم بالنظام رقم 25-14 المؤرخ في 24 سبتمبر 2025',
      'المنظومة المطلوبة من البنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر.']
  },
  'instr-04-2026': {
    url: 'https://www.bank-of-algeria.dz/controle-interne-et-lutte-anti-blanchiment/',
    fr: ['Instruction de la Banque d’Algérie n° 04-2026 du 30 avril 2026 fixant la procédure de connaissance clientèle (KYC) applicable aux banques, établissements financiers et services financiers d’Algérie Poste',
      'Procédure commune d’identification et de vérification du client, de son représentant et de ses bénéficiaires effectifs.'],
    en: ['Bank of Algeria Instruction No. 04-2026 of 30 April 2026 setting the know-your-customer (KYC) procedure for banks, financial institutions and Algérie Poste financial services',
      'A common procedure for identifying and verifying customers, their representatives and beneficial owners.'],
    ar: ['تعليمة بنك الجزائر رقم 04-2026 المؤرخة في 30 أبريل 2026 التي تحدد إجراء معرفة العميل المطبّق على البنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر',
      'إجراء موحّد لتحديد هوية العميل وممثله والمستفيدين الحقيقيين والتحقق منها.']
  },
  'ld-02-2025': {
    url: 'https://www.bank-of-algeria.dz/les-lignes-directrice/',
    fr: ['Lignes directrices de la Banque d’Algérie n° 02/2025 du 26 mai 2025 relatives au devoir de vigilance',
      'Mesures de vigilance à appliquer selon le profil du client, à l’entrée en relation et tout au long de la relation.'],
    en: ['Bank of Algeria Guidelines No. 02/2025 of 26 May 2025 on customer due diligence',
      'Due diligence measures to apply according to the customer’s profile, at onboarding and throughout the relationship.'],
    ar: ['الخطوط التوجيهية لبنك الجزائر رقم 02/2025 المؤرخة في 26 مايو 2025 المتعلقة بواجب اليقظة',
      'تدابير اليقظة الواجب تطبيقها بحسب ملف العميل عند بدء العلاقة وطوال مدتها.']
  },
  'ld-03-2025': {
    url: 'https://www.bank-of-algeria.dz/les-lignes-directrice/',
    fr: ['Lignes directrices de la Banque d’Algérie n° 03/2025 du 8 juillet 2025 relatives à l’auto-évaluation des risques et à l’approche fondée sur les risques',
      'Base de la classification des clients et de l’intensité des contrôles.'],
    en: ['Bank of Algeria Guidelines No. 03/2025 of 8 July 2025 on risk self-assessment and the risk-based approach',
      'The basis for classifying customers and calibrating the intensity of checks.'],
    ar: ['الخطوط التوجيهية لبنك الجزائر رقم 03/2025 المؤرخة في 8 يوليو 2025 المتعلقة بالتقييم الذاتي للمخاطر والنهج القائم على المخاطر',
      'أساس تصنيف العملاء وتحديد مستوى عمليات التحقق.']
  },
  'ld-04-2025': {
    url: 'https://www.bank-of-algeria.dz/les-lignes-directrice/',
    fr: ['Lignes directrices de la Banque d’Algérie n° 04/2025 du 26 octobre 2025 relatives aux personnes politiquement exposées',
      'Identification des PPE et mesures de vigilance renforcée associées.'],
    en: ['Bank of Algeria Guidelines No. 04/2025 of 26 October 2025 on politically exposed persons',
      'Identifying PEPs and the related enhanced due diligence measures.'],
    ar: ['الخطوط التوجيهية لبنك الجزائر رقم 04/2025 المؤرخة في 26 أكتوبر 2025 المتعلقة بالأشخاص المعرّضين سياسيًا',
      'تحديد الأشخاص المعرّضين سياسيًا وتدابير اليقظة المشددة المرتبطة بهم.']
  },
  'ld-05-2025': {
    url: 'https://www.bank-of-algeria.dz/les-lignes-directrice/',
    fr: ['Lignes directrices de la Banque d’Algérie n° 05/2025 du 26 octobre 2025 relatives aux relations avec les pays à haut risque',
      'Critères géographiques à intégrer dans l’évaluation du risque et la surveillance.'],
    en: ['Bank of Algeria Guidelines No. 05/2025 of 26 October 2025 on relationships with high-risk countries',
      'Geographic criteria to build into risk assessment and monitoring.'],
    ar: ['الخطوط التوجيهية لبنك الجزائر رقم 05/2025 المؤرخة في 26 أكتوبر 2025 المتعلقة بالعلاقات مع البلدان عالية المخاطر',
      'معايير جغرافية تُدرج في تقييم المخاطر والمراقبة.']
  },
  ctrf: {
    url: 'https://www.bank-of-algeria.dz/instructions-de-la-ctrf/',
    fr: ['Instructions de la Cellule de traitement du renseignement financier (CTRF)',
      'Modalités de déclaration de soupçon et de vigilance attendues des assujettis.'],
    en: ['Instructions of the Financial Intelligence Processing Unit (CTRF)',
      'How obliged entities are expected to report suspicions and apply due diligence.'],
    ar: ['تعليمات خلية معالجة الاستعلام المالي',
      'كيفيات الإخطار بالشبهة وتدابير اليقظة المطلوبة من الخاضعين.']
  },
  'loi-18-07': {
    url: 'https://www.joradp.dz/FTP/jo-francais/2018/F2018034.pdf#page=10',
    fr: ['Loi n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques dans le traitement des données à caractère personnel, modifiée et complétée par la loi n° 25-11 du 24 juillet 2025',
      'Cadre applicable aux pièces d’identité et données personnelles traitées dans les dossiers clients.'],
    en: ['Law No. 18-07 of 10 June 2018 on protecting individuals in the processing of personal data, as amended and supplemented by Law No. 25-11 of 24 July 2025',
      'The framework for identity documents and personal data handled in customer files.'],
    ar: ['القانون رقم 18-07 المؤرخ في 10 يونيو 2018 المتعلق بحماية الأشخاص الطبيعيين في مجال معالجة المعطيات ذات الطابع الشخصي، المعدّل والمتمّم بالقانون رقم 25-11 المؤرخ في 24 يوليو 2025',
      'الإطار المطبّق على وثائق الهوية والمعطيات الشخصية في ملفات العملاء.']
  }
};

// Textes affichés sur chaque fiche produit, du plus spécifique au plus général.
export const productReferences = {
  genikyc: ['instr-04-2026', 'ld-02-2025', 'be-registre', 'gafi-bo', 'gafi-recos', 'reg-24-03', 'reg-11-08', 'loi-05-01'],
  geniocr: ['instr-04-2026', 'loi-18-07'],
  genifraud: ['instr-04-2026', 'ld-02-2025', 'ctrf'],
  geniscreen: ['onu-liste', 'dec-25-sanctions', 'ofac-sdn', 'ue-liste', 'uk-liste', 'ld-04-2025', 'ld-05-2025', 'gafi-recos'],
  genirisk: ['ld-03-2025', 'ld-04-2025', 'ld-05-2025', 'gafi-recos', 'reg-24-03'],
  genirevision: ['instr-04-2026', 'ld-02-2025', 'reg-24-03', 'reg-11-08'],
  geniaml: ['loi-05-01', 'reg-24-03', 'reg-11-08', 'ld-05-2025', 'gafi-recos', 'ctrf']
};

// Regroupement sur la page « Contexte réglementaire ».
export const referenceGroups = [
  ['intl', ['gafi-recos', 'gafi-bo', 'onu-liste', 'ofac-sdn', 'ue-liste', 'uk-liste']],
  ['law', ['loi-05-01', 'dec-23-430', 'be-registre', 'dec-25-sanctions']],
  ['bank', ['loi-23-09', 'reg-11-08', 'reg-24-03', 'instr-04-2026', 'ld-02-2025', 'ld-03-2025', 'ld-04-2025', 'ld-05-2025', 'ctrf']],
  ['data', ['loi-18-07']]
];
