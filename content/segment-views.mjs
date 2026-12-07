// Fiches solutions : ce qui est propre à un segment de la banque.
// La partie générale de chaque fiche ne montre que des cas KYC (particuliers) ;
// les captures KYB (entreprises) vont dans l’onglet Corporate, la correspondance bancaire
// dans l’onglet Correspondants. Données fictives.
export default {
  fr: {
    eyebrow: 'KYC et KYB', title: '{product} selon le type de client',
    tabs: { kyc: 'KYC · Particulier', corporate: 'KYB · Société', correspondants: 'KYB · Correspondant bancaire' },
    kycCase: ['Ouverture d’un compte pour un particulier. L’agence charge la pièce d’identité et le justificatif de domicile ; GeniKYC vérifie la check-list, GeniFraud contrôle les pièces et le client est filtré sur les listes avant l’ouverture. Le dossier part en validation avec son niveau de risque.',
      ['Ouvrir le dossier', 'Collecter et vérifier les pièces', 'Filtrer le client sur les listes', 'Valider et planifier la révision']],
    corporate: {
      genikyc: { title: 'Les pièces d’une société',
        text: 'Pour une société, la liste de pièces change : statuts, registre du commerce, NIF, pièce d’identité du gérant et justificatif du siège. GeniKYC signale ce qui manque ou arrive à expiration.',
        points: ['Liste de pièces propre aux sociétés', 'Gérant, mandataires et associés rattachés au dossier', 'Bénéficiaires effectifs rapprochés du registre public'],
        visual: 'checklist', data: { title: 'Dossier KYB-0312 · SARL', progress: '4 / 5 pièces', items: [
          ['Statuts', 'ok', 'Vérifiée'], ['Extrait du registre du commerce', 'ok', 'Vérifiée'], ['Attestation d’immatriculation fiscale (NIF)', 'ok', 'Vérifiée'],
          ['Pièce d’identité du gérant', 'warn', 'Expire dans 20 jours'], ['Justificatif du siège', 'danger', 'Manquante']] } },
      geniocr: { title: 'Les pièces d’une société lues sans ressaisie',
        text: 'Un chargé de clientèle numérise la carte d’identité du gérant et l’extrait du registre du commerce. GeniOCR reconnaît les deux documents, préremplit le dossier et signale un numéro peu lisible, que l’analyste confirme à partir de la pièce.',
        points: ['Registre du commerce, NIF et statuts reconnus', 'Raison sociale, numéro et gérant extraits', 'Pièce d’identité du gérant lue comme celle d’un particulier'],
        visual: 'groups', data: { groups: [
          ['foreign', 'Entreprise', [['Registre du commerce', 'Raison sociale, numéro, gérant', 'Reconnu', 'ok'], ['Attestation NIF', 'Numéro d’identification fiscale', 'Reconnue', 'ok'], ['Statuts', 'Capital, associés', 'Reconnus', 'ok']]],
          ['legal', 'Gérant', [['Carte d’identité du gérant', 'Nom, prénom, date de naissance, numéro', 'Reconnue', 'ok']]]] } },
      genifraud: { title: 'Une société vérifiée auprès des sources officielles',
        text: 'Le numéro du registre du commerce, la raison sociale et le gérant déclaré sont comparés aux informations publiées par les sources officielles. Un écart devient un signal expliqué.',
        points: ['Existence de la société et de son numéro confirmée', 'Raison sociale et gérant comparés à la source officielle', 'Résultat versé au dossier de la société'],
        visual: 'compare', data: { title: 'Vérification en ligne · dossier KYB-0312',
          rows: [['Existence de la pièce', 0, 'Confirmée', 'ok'], ['Numéro', 0, 'Concordant', 'ok'], ['Raison sociale', 0, 'Concordante', 'ok'], ['Gérant déclaré', 0, 'Différent de la source officielle', 'danger']],
          result: 'Écart à examiner : gérant', resultKind: 'danger' } },
      genirisk: { title: 'Un client professionnel qui ajoute une activité d’import',
        text: 'Un client professionnel ajoute une activité d’import avec un pays partenaire classé à haut risque. GeniRisk réévalue le dossier : le niveau passe de faible à modéré, avec les deux facteurs en cause, et l’analyste valide le nouveau classement.',
        points: ['Activité et pays partenaires pris en compte', 'Facteurs propres aux entreprises dans la grille', 'Nouveau niveau validé par l’analyste, avec son motif'],
        visual: 'bars', data: { title: 'Client professionnel PR-0517 · score 45 / 100', level: 'Risque modéré', rows: [['Pays partenaire à haut risque', 20], ['Activité d’import', 18], ['Opérations à distance', 12], ['Ancienneté de la relation', -5]] },
        vigilance: ['Risque faible', 'Vigilance allégée : les personnes morales concernées', 'Si le risque LAB-LFT est évalué comme faible, des mesures allégées peuvent s’appliquer, dans le respect de la réglementation. Notamment pour :', ['Les sociétés financières réglementées, dans des pays à risque « Faible » ou « Moyennement faible ».', 'Les sociétés cotées sur un marché réglementé, dans ces mêmes pays.'], 'Exonération possible d’identification du bénéficiaire effectif, si le risque est réellement faible et sans soupçon.'] },
      genirevision: { title: 'Un changement d’actionnaire relance la révision',
        text: 'Un changement d’actionnaire signalé chez un client entreprise ajoute un dossier prioritaire, sans attendre l’échéance. Les bénéficiaires effectifs sont mis à jour, puis filtrés à nouveau.',
        points: ['Changement d’actionnaire ou de dirigeant comme événement déclencheur', 'Bénéficiaires effectifs recalculés et filtrés à nouveau', 'Dossier affecté à l’analyste du portefeuille'],
        visual: 'pipeline', data: { steps: [['document', 'Dossier KYB-0288 actif', 'Prochaine revue en 2027'], ['bell', 'Changement d’actionnaire signalé', 'Le 3 décembre', true], ['loop', 'Bénéficiaires effectifs mis à jour', 'Nouveau filtrage lancé'], ['user', 'Affecté à un analyste', 'Priorité haute']] } }
    }
  },
  en: {
    eyebrow: 'KYC and KYB', title: '{product} by type of customer',
    tabs: { kyc: 'KYC · Individual', corporate: 'KYB · Company', correspondants: 'KYB · Correspondent bank' },
    kycCase: ['Opening an account for an individual. The branch uploads the ID document and proof of address; GeniKYC checks the checklist, GeniFraud checks the documents and the customer is screened against the lists before opening. The file goes for approval with its risk level.',
      ['Open the file', 'Collect and check documents', 'Screen the customer against the lists', 'Approve and schedule the review']],
    corporate: {
      genikyc: { title: 'The documents for a company',
        text: 'For a company, the document list changes: articles of association, trade register, NIF, the manager’s ID document and proof of registered office. GeniKYC flags what is missing or about to expire.',
        points: ['Document list specific to companies', 'Manager, authorised signatories and shareholders linked to the file', 'Beneficial owners matched against the public register'],
        visual: 'checklist', data: { title: 'KYB file 0312 · LLC', progress: '4 / 5 documents', items: [
          ['Articles of association', 'ok', 'Verified'], ['Trade register extract', 'ok', 'Verified'], ['Tax registration certificate (NIF)', 'ok', 'Verified'],
          ['Manager’s ID document', 'warn', 'Expires in 20 days'], ['Proof of registered office', 'danger', 'Missing']] } },
      geniocr: { title: 'A company’s documents read without re-keying',
        text: 'A relationship manager scans the manager’s ID card and the trade register extract. GeniOCR recognises both documents, pre-fills the file and flags a hard-to-read number, which the analyst confirms from the document.',
        points: ['Trade register, NIF and articles of association recognised', 'Company name, number and manager extracted', 'Manager’s ID document read like an individual’s'],
        visual: 'groups', data: { groups: [
          ['foreign', 'Company', [['Trade register', 'Company name, number, manager', 'Recognised', 'ok'], ['NIF certificate', 'Tax identification number', 'Recognised', 'ok'], ['Articles of association', 'Capital, shareholders', 'Recognised', 'ok']]],
          ['legal', 'Manager', [['Manager’s ID card', 'Name, date of birth, number', 'Recognised', 'ok']]]] } },
      genifraud: { title: 'A company checked against official sources',
        text: 'The trade register number, the company name and the declared manager are compared with the information published by official sources. A discrepancy becomes an explained signal.',
        points: ['Existence of the company and its number confirmed', 'Company name and manager compared with the official source', 'Result added to the company file'],
        visual: 'compare', data: { title: 'Online check · KYB file 0312',
          rows: [['Document exists', 0, 'Confirmed', 'ok'], ['Number', 0, 'Consistent', 'ok'], ['Company name', 0, 'Consistent', 'ok'], ['Declared manager', 0, 'Differs from the official source', 'danger']],
          result: 'Discrepancy to review: manager', resultKind: 'danger' } },
      genirisk: { title: 'A business customer adding an import activity',
        text: 'A business customer adds an import activity with a partner country rated high risk. GeniRisk reassesses the file: the rating moves from low to moderate, showing the two factors involved, and the analyst approves the new rating.',
        points: ['Activity and partner countries taken into account', 'Business-specific factors in the grid', 'New level approved by the analyst, with a reason'],
        visual: 'bars', data: { title: 'Business customer PR-0517 · score 45 / 100', level: 'Moderate risk', rows: [['High-risk partner country', 20], ['Import activity', 18], ['Remote transactions', 12], ['Length of relationship', -5]] },
        vigilance: ['Low risk', 'Simplified due diligence: the legal entities concerned', 'If the AML/CFT risk is assessed as low, simplified measures may apply, in line with regulations. In particular for:', ['Regulated financial companies in countries rated “Low” or “Medium-low”.', 'Companies listed on a regulated market, in the same countries.'], 'Beneficial owner identification may be waived, if the risk is genuinely low and there is no suspicion.'] },
      genirevision: { title: 'A change of shareholder restarts the review',
        text: 'A change of shareholder reported for a business customer adds a priority file, without waiting for the due date. Beneficial owners are updated, then screened again.',
        points: ['Change of shareholder or director as a trigger event', 'Beneficial owners recalculated and screened again', 'File assigned to the portfolio’s analyst'],
        visual: 'pipeline', data: { steps: [['document', 'KYB file 0288 active', 'Next review in 2027'], ['bell', 'Change of shareholder reported', 'On 3 December', true], ['loop', 'Beneficial owners updated', 'New screening started'], ['user', 'Assigned to an analyst', 'High priority']] } }
    }
  },
  ar: {
    eyebrow: 'KYC وKYB', title: '{product} حسب نوع العميل',
    tabs: { kyc: 'KYC · شخص طبيعي', corporate: 'KYB · شركة', correspondants: 'KYB · بنك مراسل' },
    kycCase: ['فتح حساب لشخص طبيعي. تحمّل الوكالة وثيقة الهوية وإثبات الإقامة؛ يتحقق GeniKYC من قائمة الوثائق، ويفحص GeniFraud الوثائق، ويُفحص العميل على القوائم قبل الفتح. ويُحال الملف إلى المصادقة مع مستوى مخاطره.',
      ['فتح الملف', 'جمع الوثائق والتحقق منها', 'فحص العميل على القوائم', 'المصادقة وجدولة المراجعة']],
    corporate: {
      genikyc: { title: 'مستندات الشركة',
        text: 'تتغير قائمة المستندات بالنسبة إلى الشركة: القانون الأساسي، والسجل التجاري، ورقم التعريف الجبائي، ووثيقة هوية المسيّر، وإثبات المقر. وينبّه GeniKYC إلى ما ينقص أو ما يقترب انتهاء صلاحيته.',
        points: ['قائمة مستندات خاصة بالشركات', 'المسيّر والوكلاء والشركاء مرتبطون بالملف', 'مقارنة المستفيدين الحقيقيين بالسجل العمومي'],
        visual: 'checklist', data: { title: 'ملف المؤسسة 0312 · شركة ذات مسؤولية محدودة', progress: '4 / 5 مستندات', items: [
          ['القانون الأساسي', 'ok', 'مُتحقَّق منه'], ['مستخرج السجل التجاري', 'ok', 'مُتحقَّق منه'], ['شهادة التعريف الجبائي (NIF)', 'ok', 'مُتحقَّق منها'],
          ['وثيقة هوية المسيّر', 'warn', 'تنتهي بعد 20 يومًا'], ['إثبات المقر', 'danger', 'ناقص']] } },
      geniocr: { title: 'مستندات الشركة تُقرأ دون إعادة إدخال',
        text: 'يمسح المكلّف بالعلاقة مع العملاء بطاقة تعريف المسيّر ومستخرج السجل التجاري. فيتعرّف GeniOCR على المستندين ويملأ الملف مسبقًا وينبّه إلى رقم غير واضح، يؤكده المحلل انطلاقًا من المستند.',
        points: ['التعرّف على السجل التجاري وشهادة NIF والقانون الأساسي', 'استخراج التسمية والرقم والمسيّر', 'قراءة وثيقة هوية المسيّر كوثيقة أي فرد'],
        visual: 'groups', data: { groups: [
          ['foreign', 'المؤسسة', [['السجل التجاري', 'التسمية، الرقم، المسيّر', 'تم التعرّف', 'ok'], ['شهادة NIF', 'رقم التعريف الجبائي', 'تم التعرّف', 'ok'], ['القانون الأساسي', 'رأس المال، الشركاء', 'تم التعرّف', 'ok']]],
          ['legal', 'المسيّر', [['بطاقة تعريف المسيّر', 'الاسم، اللقب، تاريخ الميلاد، الرقم', 'تم التعرّف', 'ok']]]] } },
      genifraud: { title: 'شركة يُتحقَّق منها لدى المصادر الرسمية',
        text: 'يُقارَن رقم السجل التجاري والتسمية والمسيّر المصرَّح به بالمعلومات التي تنشرها المصادر الرسمية. ويصبح كل تباين إشارة مشروحة.',
        points: ['تأكيد وجود الشركة ورقمها', 'مقارنة التسمية والمسيّر بالمصدر الرسمي', 'إضافة النتيجة إلى ملف الشركة'],
        visual: 'compare', data: { title: 'تحقق عبر الإنترنت · ملف المؤسسة 0312',
          rows: [['وجود المستند', 0, 'مؤكَّد', 'ok'], ['الرقم', 0, 'متوافق', 'ok'], ['التسمية الاجتماعية', 0, 'متوافقة', 'ok'], ['المسيّر المصرَّح به', 0, 'مختلف عن المصدر الرسمي', 'danger']],
          result: 'تباين يجب فحصه: المسيّر', resultKind: 'danger' } },
      genirisk: { title: 'عميل مهني يضيف نشاط استيراد',
        text: 'يضيف عميل مهني نشاط استيراد مع بلد شريك مصنّف عالي المخاطر. يعيد GeniRisk تقييم الملف فينتقل المستوى من منخفض إلى متوسط مع إبراز العاملين المعنيين، ويعتمد المحلل التصنيف الجديد.',
        points: ['مراعاة النشاط والبلدان الشريكة', 'عوامل خاصة بالمؤسسات في الشبكة', 'مستوى جديد يعتمده المحلل مع تعليله'],
        visual: 'bars', data: { title: 'العميل المهني PR-0517 · الدرجة 45 / 100', level: 'مخاطر متوسطة', rows: [['بلد شريك عالي المخاطر', 20], ['نشاط استيراد', 18], ['عمليات عن بُعد', 12], ['أقدمية العلاقة', -5]] },
        vigilance: ['مخاطر منخفضة', 'يقظة مخففة: الأشخاص المعنوية المعنية', 'إذا قُيِّمت مخاطر تبييض الأموال وتمويل الإرهاب على أنها منخفضة، يمكن تطبيق تدابير مخففة مع احترام التنظيم، لا سيما بالنسبة إلى:', ['الشركات المالية الخاضعة للتنظيم في بلدان مصنفة «منخفضة» أو «منخفضة نسبيًا».', 'الشركات المدرجة في سوق منظمة، في البلدان نفسها.'], 'إعفاء ممكن من تحديد المستفيد الفعلي، إذا كانت المخاطر منخفضة فعلًا ودون أي اشتباه.'] },
      genirevision: { title: 'تغيّر مساهم يعيد إطلاق المراجعة',
        text: 'يضيف تغيّر مساهم لدى عميل مؤسسة ملفًا ذا أولوية دون انتظار الموعد. ويُحدَّث المستفيدون الحقيقيون ثم يُعاد فحصهم.',
        points: ['تغيّر مساهم أو مسيّر كحدث مُطلِق', 'إعادة حساب المستفيدين الحقيقيين وفحصهم من جديد', 'إسناد الملف إلى محلل المحفظة'],
        visual: 'pipeline', data: { steps: [['document', 'ملف المؤسسة 0288 نشط', 'المراجعة التالية في 2027'], ['bell', 'الإبلاغ عن تغيّر مساهم', 'في 3 ديسمبر', true], ['loop', 'تحديث المستفيدين الحقيقيين', 'إطلاق فحص جديد'], ['user', 'إسنادها إلى محلل', 'أولوية عالية']] } }
    }
  }
};

// Onglets disponibles sur chaque fiche (la partie générale reste KYC).
export const segmentTabs = {
  genikyc: ['kyc', 'corporate', 'correspondants'],
  geniocr: ['kyc', 'corporate'],
  genifraud: ['kyc', 'corporate', 'correspondants'],
  genirisk: ['kyc', 'corporate'],
  genirevision: ['kyc', 'corporate', 'correspondants']
};
