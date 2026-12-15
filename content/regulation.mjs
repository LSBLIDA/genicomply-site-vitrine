// Contexte réglementaire, dans l’ordre de lecture :
// 1. L’essentiel (deux paragraphes) ; 2. Qui fait quoi (autorités et votre établissement) ;
// 3. Les obligations, en clair (ce que cela veut dire, textes) ;
// 4. Les textes algériens puis 5. les références internationales, cités par leur type et leur numéro
//    (pas leur titre complet), avec une phrase simple chacun, sans lien.
// Faits vérifiés sur les textes publiés et les sites officiels (Journal officiel, Banque d’Algérie, GAFI,
// Commission européenne) ; rôles des autorités repris de content/authorities.mjs. À jour au 15 décembre 2026.
// who : [icône, acteur, rôle, textes]. duties : [obligation, ce que cela veut dire, textes]. Groupes : [ancre, titre, note, [[texte, phrase]]].

export default {
  fr: {
    asOf: 'À jour au 15 décembre 2026',
    essential: ['L’essentiel', [
      'En Algérie, la lutte contre le blanchiment d’argent et le financement du terrorisme repose sur la loi n° 05-01, renforcée en 2023 puis en 2025. La Banque d’Algérie en précise les règles pour les banques, les établissements financiers et les services financiers d’Algérie Poste, et la Commission bancaire veille à leur application. Les assureurs relèvent de la Commission de supervision des assurances. Les déclarations de soupçon sont adressées à la CTRF, la cellule de renseignement financier.',
      'Placée sous surveillance renforcée par le GAFI en octobre 2024, l’Algérie en est sortie le 19 juin 2026. Le 7 décembre 2026, la Commission européenne a adopté son retrait de la liste européenne des pays à haut risque ; il prendra effet après l’examen du Parlement européen et du Conseil.'
    ]],
    who: ['Les acteurs', 'Qui fait quoi', 'Qui fixe les règles, qui contrôle, qui reçoit les déclarations, et ce qui revient à votre établissement.', [
      ['bank', 'Banque d’Algérie', 'Fixe les règles des banques, établissements financiers, services financiers d’Algérie Poste, bureaux de change et prestataires de services de paiement.', 'Règlement n° 24-03 · Instruction n° 04-2026'],
      ['shield', 'Commission bancaire', 'Contrôle que ces règles sont appliquées, avec une supervision fondée sur les risques.', 'Décret exécutif n° 23-430 · Lignes directrices n° 02/2025'],
      ['document', 'Cellule de traitement du renseignement financier (CTRF)', 'Reçoit et analyse les déclarations de soupçon, et publie la liste des sanctions des Nations unies à chaque mise à jour.', 'Loi n° 05-01'],
      ['globe', 'Comité de suivi des sanctions internationales ciblées', 'Placé auprès du ministère des Affaires étrangères, il suit les sanctions des Nations unies et la liste nationale. Le gel des fonds s’applique sans délai, dès la publication des listes.', 'Décrets exécutifs n° 25-101 à 25-103'],
      ['building', 'Centre national du registre du commerce (CNRC)', 'Tient le registre public des bénéficiaires effectifs, que l’établissement consulte pour vérifier ceux déclarés par une société cliente.', 'Décret exécutif n° 23-429'],
      ['insurance', 'Commission de supervision des assurances', 'Encadre les sociétés d’assurance, de réassurance et les courtiers : vigilance, contrôle interne et déclaration de soupçon.', 'Règlement n° 01 de 2024'],
      ['lock', 'Autorité nationale de protection des données (ANPDP)', 'Veille à la protection des données personnelles. Tout transfert de données hors d’Algérie est soumis à son autorisation, sauf exceptions prévues par la loi.', 'Loi n° 18-07'],
      ['user', 'Votre établissement', 'Connaît ses clients et leurs bénéficiaires effectifs, adapte sa vigilance au risque, déclare ses soupçons à la CTRF et organise son contrôle interne.', 'Loi n° 05-01 · Décret exécutif n° 24-242 · Règlement n° 11-08']
    ]],
    duties: ['Ce que les textes imposent', 'Les obligations, en clair', 'Ce que les établissements doivent faire, et les textes qui le prévoient.', ['Obligation', 'Ce que cela veut dire', 'Textes'], [
      ['Identifier le client', 'Identifier et vérifier le client et son représentant avant toute entrée en relation ; aucun compte anonyme ou sous un nom fictif.', 'Instruction n° 04-2026 · Règlement n° 24-03'],
      ['Bénéficiaires effectifs', 'Pour une personne morale, identifier les personnes qui détiennent 25 % ou plus ou qui la contrôlent, et les vérifier, notamment auprès du registre du CNRC.', 'Décret exécutif n° 23-429 · Lignes directrices n° 02/2024'],
      ['Filtrage et gel des fonds', 'Vérifier en permanence les clients et leurs bénéficiaires effectifs au regard des listes des Nations unies et de la liste nationale ; geler sans délai si la correspondance est confirmée.', 'Décrets exécutifs n° 25-101 à 25-103 · Lignes directrices n° 01/2025'],
      ['Vigilance selon le risque', 'Évaluer les risques de l’établissement et de chaque client, et adapter la vigilance : allégée, standard ou renforcée.', 'Lignes directrices n° 03/2025 · Instruction n° 03-2024'],
      ['PPE et pays à haut risque', 'Appliquer une vigilance renforcée ; pour une personne politiquement exposée, la direction approuve la relation et l’origine des fonds est établie.', 'Lignes directrices n° 04/2025 et n° 05/2025'],
      ['Déclaration de soupçon', 'Déclarer tout soupçon à la CTRF, sans jamais en informer le client.', 'Loi n° 05-01'],
      ['Conservation et mise à jour', 'Tenir le dossier à jour pendant toute la relation ; conserver les documents d’identité au moins cinq ans après la fin de la relation, et ceux des opérations au moins cinq ans après leur exécution.', 'Loi n° 05-01 · Instruction n° 04-2026'],
      ['Contrôle interne', 'Mettre en place un programme de contrôle interne et une fonction conformité, proportionnés à la taille et aux risques de l’établissement.', 'Décret exécutif n° 24-242 · Règlement n° 11-08']
    ]],
    algeria: ['En Algérie', 'Les textes algériens', 'Du plus général au plus précis : les lois, leurs décrets d’application, puis les textes des autorités de contrôle.', [
      ['lois', 'Les lois', '', [
        ['Loi n° 05-01', 'Prévention et lutte contre le blanchiment d’argent et le financement du terrorisme. Modifiée notamment par les lois n° 23-01 (2023) et n° 25-10 (2025).'],
        ['Loi n° 23-09', 'Loi monétaire et bancaire : le cadre général de l’activité des banques.'],
        ['Loi n° 18-07', 'Protection des données personnelles, modifiée par la loi n° 25-11 (2025). Elle s’applique aux pièces d’identité et aux données des dossiers clients.']
      ]],
      ['decrets', 'Les décrets exécutifs', '', [
        ['Décret exécutif n° 23-429', 'Registre public des bénéficiaires effectifs, tenu par le Centre national du registre du commerce. Révisé par le décret exécutif n° 26-163 (2026).'],
        ['Décret exécutif n° 23-430', 'Missions des autorités de contrôle à l’égard des établissements : une supervision fondée sur les risques.'],
        ['Décret exécutif n° 24-242', 'Programmes de contrôle interne que chaque établissement doit mettre en place.'],
        ['Décrets exécutifs n° 25-101 à 25-103', 'Gel et saisie des fonds, comité de suivi des sanctions internationales et liste nationale des personnes et entités terroristes.']
      ]],
      ['banque-algerie', 'Banque d’Algérie et Commission bancaire', 'Banques, établissements financiers, services financiers d’Algérie Poste, bureaux de change et prestataires de services de paiement.', [
        ['Règlement n° 24-03', 'Le dispositif de lutte contre le blanchiment, le financement du terrorisme et celui de la prolifération. Complété par le règlement n° 25-14 (2025), qui l’étend aux bureaux de change et aux prestataires de services de paiement.'],
        ['Règlement n° 11-08', 'Contrôle interne des banques et des établissements financiers, dont relève la fonction conformité.'],
        ['Instruction n° 04-2026', 'Procédure commune de connaissance client (KYC) : identifier et vérifier le client, son représentant et ses bénéficiaires effectifs.'],
        ['Instruction n° 03-2024', 'Devoir de vigilance à l’égard de la clientèle.'],
        ['Lignes directrices de 2024 et 2025', 'Bénéficiaires effectifs, gel des fonds, devoir de vigilance, approche fondée sur les risques, personnes politiquement exposées, pays à haut risque et actifs virtuels.']
      ]],
      ['assurances', 'Assurances', 'Commission de supervision des assurances.', [
        ['Règlement n° 01 de 2024', 'Obligations de lutte contre le blanchiment des sociétés d’assurance, de réassurance et des courtiers.'],
        ['Lignes directrices n° 01 et n° 02 de 2025', 'Auto-évaluation des risques et vigilance à l’égard de la clientèle.']
      ]]
    ]],
    intl: ['À l’international', 'Les références internationales', 'Les normes que l’Algérie s’est engagée à appliquer, et celles que suivent ses partenaires étrangers.', [
      ['gafi', 'GAFI et GAFIMOAN', '', [
        ['Recommandations du GAFI', 'Les 40 normes internationales, mises à jour pour la dernière fois en juin 2026 : approche fondée sur les risques, vigilance, personnes politiquement exposées, bénéficiaires effectifs, déclaration de soupçon et sanctions financières ciblées.'],
        ['Guide du GAFI sur les bénéficiaires effectifs', 'Il précise la recommandation 24 et cite à titre d’exemple un seuil de détention de 25 %.'],
        ['Évaluation mutuelle de l’Algérie par le GAFIMOAN', 'Le rapport de 2023 qui a guidé les réformes, complété par un rapport de suivi en mai 2026.']
      ]],
      ['onu', 'Nations unies', '', [
        ['Résolutions 1267, 1373 et 1718 du Conseil de sécurité', 'Sanctions financières ciblées contre le terrorisme et la prolifération : avec la liste récapitulative du Conseil de sécurité, elles fondent l’obligation de gel des fonds.'],
        ['Conventions de Vienne, New York, Palerme et Mérida', 'Trafic de stupéfiants, financement du terrorisme, criminalité organisée et corruption.']
      ]],
      ['partenaires', 'Partenaires étrangers', '', [
        ['Listes de sanctions de l’OFAC, de l’Union européenne et du Royaume-Uni', 'Appliquées par les banques correspondantes aux opérations internationales.'],
        ['Règlement (UE) 2024/1624', 'Le règlement européen unique de lutte contre le blanchiment, applicable à partir du 10 juillet 2027 : vos correspondants européens s’y conformeront.'],
        ['Liste européenne des pays à haut risque', 'L’Algérie y figure depuis août 2025. Son retrait, adopté par la Commission le 7 décembre 2026, prendra effet après l’examen du Parlement européen et du Conseil.']
      ]]
    ]],
    disclaimer: 'Synthèse informative établie à partir des textes publiés, à jour au 15 décembre 2026. Elle ne constitue pas un avis juridique : référez-vous au Journal officiel et aux publications des autorités.'
  },
  en: {
    asOf: 'As of 15 December 2026',
    essential: ['At a glance', [
      'In Algeria, the fight against money laundering and terrorist financing rests on Law No. 05-01, strengthened in 2023 and again in 2025. The Bank of Algeria sets the detailed rules for banks, financial institutions and Algérie Poste financial services, and the Banking Commission checks that they are applied. Insurers come under the Insurance Supervision Commission. Suspicious transaction reports go to the CTRF, Algeria’s financial intelligence unit.',
      'Placed under increased monitoring by the FATF in October 2024, Algeria was removed from the list on 19 June 2026. On 7 December 2026, the European Commission adopted Algeria’s removal from the EU list of high-risk countries; it will take effect once the European Parliament and the Council have completed their review.'
    ]],
    who: ['The players', 'Who does what', 'Who sets the rules, who supervises, who receives reports, and what falls to your institution.', [
      ['bank', 'Bank of Algeria', 'Sets the rules for banks, financial institutions, Algérie Poste financial services, bureaux de change and payment service providers.', 'Regulation No. 24-03 · Instruction No. 04-2026'],
      ['shield', 'Banking Commission', 'Checks that these rules are applied, through risk-based supervision.', 'Executive Decree No. 23-430 · Guidelines No. 02/2025'],
      ['document', 'Financial Intelligence Processing Unit (CTRF)', 'Receives and analyses suspicious transaction reports, and publishes the United Nations sanctions list after every update.', 'Law No. 05-01'],
      ['globe', 'Targeted International Sanctions Monitoring Committee', 'Attached to the Ministry of Foreign Affairs, it monitors United Nations sanctions and the national list. Funds are frozen without delay, as soon as a list is published.', 'Executive Decrees Nos. 25-101 to 25-103'],
      ['building', 'National Trade Register Centre (CNRC)', 'Keeps the public register of beneficial owners, which institutions consult to check those declared by a corporate customer.', 'Executive Decree No. 23-429'],
      ['insurance', 'Insurance Supervision Commission', 'Oversees insurers, reinsurers and brokers: due diligence, internal control and suspicious transaction reporting.', 'Regulation No. 01 of 2024'],
      ['lock', 'National Personal Data Protection Authority (ANPDP)', 'Oversees the protection of personal data. Any transfer of personal data outside Algeria requires its authorisation, save for exceptions set by law.', 'Law No. 18-07'],
      ['user', 'Your institution', 'Knows its customers and their beneficial owners, matches due diligence to risk, reports suspicions to the CTRF and organises its internal control.', 'Law No. 05-01 · Executive Decree No. 24-242 · Regulation No. 11-08']
    ]],
    duties: ['What the texts require', 'Obligations in plain words', 'What institutions must do, and the texts that require it.', ['Obligation', 'What it means', 'Texts'], [
      ['Identify the customer', 'Identify and verify the customer and their representative before any relationship begins; no anonymous or fictitious-name accounts.', 'Instruction No. 04-2026 · Regulation No. 24-03'],
      ['Beneficial owners', 'For a legal entity, identify the people who hold 25% or more or who control it, and verify them, notably against the CNRC register.', 'Executive Decree No. 23-429 · Guidelines No. 02/2024'],
      ['Screening and asset freezing', 'Check customers and their beneficial owners continuously against United Nations lists and the national list; freeze without delay when a match is confirmed.', 'Executive Decrees Nos. 25-101 to 25-103 · Guidelines No. 01/2025'],
      ['Risk-based due diligence', 'Assess the institution’s and each customer’s risks, and adjust due diligence: simplified, standard or enhanced.', 'Guidelines No. 03/2025 · Instruction No. 03-2024'],
      ['PEPs and high-risk countries', 'Apply enhanced due diligence; for a politically exposed person, senior management approves the relationship and the source of funds is established.', 'Guidelines No. 04/2025 and No. 05/2025'],
      ['Suspicious transaction reporting', 'Report any suspicion to the CTRF, without ever informing the customer.', 'Law No. 05-01'],
      ['Record keeping and updates', 'Keep the file up to date throughout the relationship; keep identity documents for at least five years after the relationship ends, and transaction records for at least five years after execution.', 'Law No. 05-01 · Instruction No. 04-2026'],
      ['Internal control', 'Put in place an internal control programme and a compliance function, proportionate to the institution’s size and risks.', 'Executive Decree No. 24-242 · Regulation No. 11-08']
    ]],
    algeria: ['In Algeria', 'Algerian texts', 'From the most general to the most specific: laws, their implementing decrees, then the texts of the supervisory authorities.', [
      ['lois', 'Laws', '', [
        ['Law No. 05-01', 'Preventing and combating money laundering and terrorist financing. Amended in particular by Laws No. 23-01 (2023) and No. 25-10 (2025).'],
        ['Law No. 23-09', 'Monetary and banking law: the general framework for banking activity.'],
        ['Law No. 18-07', 'Personal data protection, amended by Law No. 25-11 (2025). It applies to identity documents and the data held in customer files.']
      ]],
      ['decrets', 'Executive decrees', '', [
        ['Executive Decree No. 23-429', 'Public register of beneficial owners, kept by the National Trade Register Centre (CNRC). Revised by Executive Decree No. 26-163 (2026).'],
        ['Executive Decree No. 23-430', 'How supervisory authorities oversee institutions: risk-based supervision.'],
        ['Executive Decree No. 24-242', 'The internal control programmes every institution must put in place.'],
        ['Executive Decrees Nos. 25-101 to 25-103', 'Freezing and seizure of funds, the targeted international sanctions committee and the national list of terrorist persons and entities.']
      ]],
      ['banque-algerie', 'Bank of Algeria and Banking Commission', 'Banks, financial institutions, Algérie Poste financial services, bureaux de change and payment service providers.', [
        ['Regulation No. 24-03', 'The framework against money laundering, terrorist financing and proliferation financing. Supplemented by Regulation No. 25-14 (2025), which extends it to bureaux de change and payment service providers.'],
        ['Regulation No. 11-08', 'Internal control of banks and financial institutions, which covers the compliance function.'],
        ['Instruction No. 04-2026', 'A common know-your-customer (KYC) procedure: identifying and verifying the customer, their representative and beneficial owners.'],
        ['Instruction No. 03-2024', 'Customer due diligence.'],
        ['Guidelines of 2024 and 2025', 'Beneficial owners, asset freezing, customer due diligence, the risk-based approach, politically exposed persons, high-risk countries and virtual assets.']
      ]],
      ['assurances', 'Insurance', 'Insurance Supervision Commission.', [
        ['Regulation No. 01 of 2024', 'Anti-money laundering obligations of insurers, reinsurers and brokers.'],
        ['Guidelines No. 01 and No. 02 of 2025', 'Risk self-assessment and customer due diligence.']
      ]]
    ]],
    intl: ['International', 'International standards', 'The standards Algeria has committed to apply, and those its foreign partners follow.', [
      ['gafi', 'FATF and MENAFATF', '', [
        ['FATF Recommendations', 'The 40 international standards, last updated in June 2026: risk-based approach, due diligence, politically exposed persons, beneficial ownership, suspicious transaction reporting and targeted financial sanctions.'],
        ['FATF guidance on beneficial ownership', 'It explains Recommendation 24 and gives 25% ownership as an example threshold.'],
        ['Mutual evaluation of Algeria by MENAFATF', 'The 2023 report that guided the reforms, followed by a follow-up report in May 2026.']
      ]],
      ['onu', 'United Nations', '', [
        ['Security Council Resolutions 1267, 1373 and 1718', 'Targeted financial sanctions against terrorism and proliferation: with the Security Council Consolidated List, they underpin the duty to freeze funds.'],
        ['Vienna, New York, Palermo and Mérida Conventions', 'Drug trafficking, terrorist financing, organised crime and corruption.']
      ]],
      ['partenaires', 'Foreign partners', '', [
        ['OFAC, European Union and United Kingdom sanctions lists', 'Applied by correspondent banks to international transactions.'],
        ['Regulation (EU) 2024/1624', 'The single EU anti-money laundering regulation, applicable from 10 July 2027: your European correspondents will follow it.'],
        ['EU list of high-risk countries', 'Algeria has been on it since August 2025. Its removal, adopted by the Commission on 7 December 2026, will take effect after review by the European Parliament and the Council.']
      ]]
    ]],
    disclaimer: 'Informative summary based on published texts, as of 15 December 2026. It is not legal advice: refer to the Official Journal and to the authorities’ publications.'
  },
  ar: {
    asOf: 'محدَّث في 15 ديسمبر 2026',
    essential: ['باختصار', [
      'في الجزائر، تقوم مكافحة تبييض الأموال وتمويل الإرهاب على القانون رقم 05-01، الذي عُزّز في 2023 ثم في 2025. ويحدّد بنك الجزائر قواعده التفصيلية للبنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر، وتسهر اللجنة المصرفية على تطبيقها. وتخضع شركات التأمين للجنة الإشراف على التأمينات. وتُرسَل الإخطارات بالشبهة إلى خلية معالجة الاستعلام المالي.',
      'بعد أن وضعت مجموعة العمل المالي الجزائر تحت المراقبة المعزّزة في أكتوبر 2024، خرجت منها في 19 يونيو 2026. وفي 7 ديسمبر 2026، اعتمدت المفوضية الأوروبية سحب الجزائر من القائمة الأوروبية للدول عالية المخاطر، ويسري هذا السحب بعد أن يُتمّ البرلمان الأوروبي والمجلس دراسته.'
    ]],
    who: ['الفاعلون', 'من يفعل ماذا', 'من يضع القواعد، ومن يراقب، ومن يتلقى التصريحات، وما يقع على عاتق مؤسستكم.', [
      ['bank', 'بنك الجزائر', 'يضع قواعد البنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر ومكاتب الصرف ومقدّمي خدمات الدفع.', 'النظام رقم 24-03 · التعليمة رقم 04-2026'],
      ['shield', 'اللجنة المصرفية', 'تراقب تطبيق هذه القواعد، برقابة قائمة على المخاطر.', 'المرسوم التنفيذي رقم 23-430 · الخطوط التوجيهية رقم 02/2025'],
      ['document', 'خلية معالجة الاستعلام المالي', 'تتلقى تصريحات الشبهة وتحللها، وتنشر قائمة عقوبات الأمم المتحدة بعد كل تحديث.', 'القانون رقم 05-01'],
      ['globe', 'لجنة متابعة العقوبات الدولية المستهدفة', 'موضوعة لدى وزارة الشؤون الخارجية، وتتابع عقوبات الأمم المتحدة والقائمة الوطنية. ويُطبَّق تجميد الأموال دون تأخير، بمجرد نشر القوائم.', 'المراسيم التنفيذية رقم 25-101 إلى 25-103'],
      ['building', 'المركز الوطني للسجل التجاري', 'يمسك السجل العمومي للمستفيدين الحقيقيين، وتعود إليه المؤسسة للتحقق من المستفيدين الذين تصرّح بهم شركة عميلة.', 'المرسوم التنفيذي رقم 23-429'],
      ['insurance', 'لجنة الإشراف على التأمينات', 'تؤطّر شركات التأمين وإعادة التأمين والسماسرة: اليقظة والرقابة الداخلية والتصريح بالشبهة.', 'النظام رقم 01 لسنة 2024'],
      ['lock', 'السلطة الوطنية لحماية المعطيات ذات الطابع الشخصي', 'تسهر على حماية المعطيات الشخصية. ويخضع كل نقل لهذه المعطيات خارج الجزائر لترخيصها، إلا في الاستثناءات التي ينص عليها القانون.', 'القانون رقم 18-07'],
      ['user', 'مؤسستكم', 'تعرف عملاءها ومستفيديهم الحقيقيين، وتكيّف يقظتها مع المخاطر، وتصرّح بشبهاتها لخلية معالجة الاستعلام المالي، وتنظّم رقابتها الداخلية.', 'القانون رقم 05-01 · المرسوم التنفيذي رقم 24-242 · النظام رقم 11-08']
    ]],
    duties: ['ما تفرضه النصوص', 'الالتزامات بوضوح', 'ما يجب على المؤسسات القيام به، والنصوص التي تنص عليه.', ['الالتزام', 'ما يعنيه', 'النصوص'], [
      ['التعرّف على العميل', 'تحديد هوية العميل وممثله والتحقق منها قبل أي دخول في علاقة؛ ولا حسابات مجهولة أو بأسماء وهمية.', 'التعليمة رقم 04-2026 · النظام رقم 24-03'],
      ['المستفيدون الحقيقيون', 'بالنسبة للشخص المعنوي، تحديد الأشخاص الذين يملكون 25% أو أكثر أو يسيطرون عليه، والتحقق منهم، لا سيما من خلال سجل المركز الوطني للسجل التجاري.', 'المرسوم التنفيذي رقم 23-429 · الخطوط التوجيهية رقم 02/2024'],
      ['الفحص وتجميد الأموال', 'التحقق باستمرار من العملاء ومستفيديهم الحقيقيين في ضوء قوائم الأمم المتحدة والقائمة الوطنية، والتجميد دون تأخير عند تأكيد التطابق.', 'المراسيم التنفيذية رقم 25-101 إلى 25-103 · الخطوط التوجيهية رقم 01/2025'],
      ['اليقظة حسب المخاطر', 'تقييم مخاطر المؤسسة وكل عميل، وتكييف اليقظة: مخففة أو عادية أو مشددة.', 'الخطوط التوجيهية رقم 03/2025 · التعليمة رقم 03-2024'],
      ['الأشخاص المعرّضون سياسيًا والبلدان عالية المخاطر', 'تطبيق يقظة مشددة؛ وبالنسبة لشخص معرّض سياسيًا، توافق الإدارة العليا على العلاقة ويُحدَّد مصدر الأموال.', 'الخطوط التوجيهية رقم 04/2025 ورقم 05/2025'],
      ['التصريح بالشبهة', 'التصريح بكل شبهة لخلية معالجة الاستعلام المالي، دون إعلام العميل أبدًا.', 'القانون رقم 05-01'],
      ['الحفظ والتحيين', 'تحيين الملف طوال مدة العلاقة، وحفظ وثائق الهوية خمس سنوات على الأقل بعد انتهاء العلاقة، ووثائق العمليات خمس سنوات على الأقل بعد تنفيذها.', 'القانون رقم 05-01 · التعليمة رقم 04-2026'],
      ['الرقابة الداخلية', 'وضع برنامج للرقابة الداخلية ووظيفة امتثال، بما يتناسب مع حجم المؤسسة ومخاطرها.', 'المرسوم التنفيذي رقم 24-242 · النظام رقم 11-08']
    ]],
    algeria: ['في الجزائر', 'النصوص الجزائرية', 'من الأعمّ إلى الأدقّ: القوانين، ثم مراسيمها التطبيقية، ثم نصوص سلطات الرقابة.', [
      ['lois', 'القوانين', '', [
        ['القانون رقم 05-01', 'الوقاية من تبييض الأموال وتمويل الإرهاب ومكافحتهما. عُدّل لا سيما بالقانونين رقم 23-01 (2023) ورقم 25-10 (2025).'],
        ['القانون رقم 23-09', 'القانون النقدي والمصرفي: الإطار العام لنشاط البنوك.'],
        ['القانون رقم 18-07', 'حماية المعطيات ذات الطابع الشخصي، المعدّل بالقانون رقم 25-11 (2025). ويُطبَّق على وثائق الهوية والمعطيات الواردة في ملفات العملاء.']
      ]],
      ['decrets', 'المراسيم التنفيذية', '', [
        ['المرسوم التنفيذي رقم 23-429', 'السجل العمومي للمستفيدين الحقيقيين، الذي يمسكه المركز الوطني للسجل التجاري. روجِع بالمرسوم التنفيذي رقم 26-163 (2026).'],
        ['المرسوم التنفيذي رقم 23-430', 'مهام سلطات الرقابة تجاه المؤسسات: رقابة قائمة على المخاطر.'],
        ['المرسوم التنفيذي رقم 24-242', 'برامج الرقابة الداخلية التي يتعيّن على كل مؤسسة وضعها.'],
        ['المراسيم التنفيذية رقم 25-101 إلى 25-103', 'تجميد الأموال وحجزها، ولجنة متابعة العقوبات الدولية المستهدفة، والقائمة الوطنية للأشخاص والكيانات الإرهابية.']
      ]],
      ['banque-algerie', 'بنك الجزائر واللجنة المصرفية', 'البنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر ومكاتب الصرف ومقدّمو خدمات الدفع.', [
        ['النظام رقم 24-03', 'منظومة مكافحة تبييض الأموال وتمويل الإرهاب وتمويل انتشار أسلحة الدمار الشامل. تمّمه النظام رقم 25-14 (2025) الذي وسّعه إلى مكاتب الصرف ومقدّمي خدمات الدفع.'],
        ['النظام رقم 11-08', 'الرقابة الداخلية للبنوك والمؤسسات المالية، وتندرج فيها وظيفة الامتثال.'],
        ['التعليمة رقم 04-2026', 'إجراء موحّد لمعرفة العميل: تحديد هوية العميل وممثله والمستفيدين الحقيقيين والتحقق منها.'],
        ['التعليمة رقم 03-2024', 'واجب اليقظة تجاه العملاء.'],
        ['الخطوط التوجيهية لسنتي 2024 و2025', 'المستفيدون الحقيقيون، وتجميد الأموال، وواجب اليقظة، والنهج القائم على المخاطر، والأشخاص المعرّضون سياسيًا، والبلدان عالية المخاطر، والأصول الافتراضية.']
      ]],
      ['assurances', 'التأمينات', 'لجنة الإشراف على التأمينات.', [
        ['النظام رقم 01 لسنة 2024', 'التزامات شركات التأمين وإعادة التأمين والسماسرة في مكافحة تبييض الأموال.'],
        ['الخطوط التوجيهية رقم 01 ورقم 02 لسنة 2025', 'التقييم الذاتي للمخاطر واليقظة تجاه العملاء.']
      ]]
    ]],
    intl: ['على الصعيد الدولي', 'المراجع الدولية', 'المعايير التي التزمت الجزائر بتطبيقها، وتلك التي يتّبعها شركاؤها الأجانب.', [
      ['gafi', 'مجموعة العمل المالي ومينافاتف', '', [
        ['توصيات مجموعة العمل المالي', 'المعايير الدولية الأربعون، وآخر تحديث لها في يونيو 2026: النهج القائم على المخاطر، والعناية الواجبة، والأشخاص المعرّضون سياسيًا، والمستفيدون الحقيقيون، والإخطار بالشبهة، والعقوبات المالية المستهدفة.'],
        ['إرشادات مجموعة العمل المالي بشأن المستفيدين الحقيقيين', 'تشرح التوصية 24 وتذكر عتبة ملكية بنسبة 25% على سبيل المثال.'],
        ['التقييم المتبادل للجزائر من قبل مينافاتف', 'تقرير 2023 الذي وجّه الإصلاحات، وتلاه تقرير متابعة في مايو 2026.']
      ]],
      ['onu', 'الأمم المتحدة', '', [
        ['قرارات مجلس الأمن 1267 و1373 و1718', 'عقوبات مالية مستهدفة ضد الإرهاب وانتشار التسلح: وهي، مع القائمة الموحدة لمجلس الأمن، أساس واجب تجميد الأموال.'],
        ['اتفاقيات فيينا ونيويورك وباليرمو وميريدا', 'الاتجار بالمخدرات، وتمويل الإرهاب، والجريمة المنظمة، والفساد.']
      ]],
      ['partenaires', 'الشركاء الأجانب', '', [
        ['قوائم عقوبات مكتب OFAC والاتحاد الأوروبي والمملكة المتحدة', 'تطبّقها البنوك المراسلة على العمليات الدولية.'],
        ['اللائحة (الاتحاد الأوروبي) 2024/1624', 'اللائحة الأوروبية الموحّدة لمكافحة غسل الأموال، المطبّقة ابتداءً من 10 يوليو 2027: سيلتزم بها مراسلوكم الأوروبيون.'],
        ['القائمة الأوروبية للدول عالية المخاطر', 'أُدرجت فيها الجزائر منذ أغسطس 2025. ويسري سحبها منها، الذي اعتمدته المفوضية في 7 ديسمبر 2026، بعد دراسة البرلمان الأوروبي والمجلس.']
      ]]
    ]],
    disclaimer: 'ملخّص إعلامي مُعَدّ استنادًا إلى النصوص المنشورة، ومحدَّث في 15 ديسمبر 2026. ولا يُعدّ استشارة قانونية: يُرجى الرجوع إلى الجريدة الرسمية ومنشورات السلطات.'
  }
};
