// Blocs « fonctionnalités » illustrés des fiches produits : chaque bloc associe un titre,
// un texte court, des points clés et une illustration (données fictives) rendue par
// scripts/blocks.mjs. Une fiche sans blocs garde la liste simple des fonctionnalités.
export default {
  fr: {
    caption: 'Illustrations conceptuelles · Données fictives',
    geniscreen: [
      { visual: 'lists', title: 'Les listes qui comptent pour une banque algérienne',
        text: 'Deux logiques à distinguer : les listes qui fondent l’obligation de gel en Algérie, et celles qu’appliquent vos banques correspondantes à l’étranger.',
        points: ['ONU et liste nationale : gel des fonds sans délai', 'OFAC (SDN), Union européenne et Royaume-Uni : exigences des correspondants', 'PPE, membres de leur famille et proches associés', 'Autres listes selon votre politique'] },
      { visual: 'matching', title: 'Un rapprochement de noms qui comprend l’arabe et le français',
        text: 'Les variantes de translittération et l’ordre des noms sont pris en compte. La date de naissance, la nationalité et les identifiants départagent ensuite les homonymes.',
        points: ['Variantes orthographiques et translittérations arabe-latin', 'Comparaison champ par champ, avec un score expliqué', 'Filtrage du client, de ses représentants et de ses bénéficiaires effectifs'] },
      { visual: 'decision', title: 'Chaque correspondance qualifiée et motivée',
        text: 'L’analyste confirme ou écarte chaque correspondance avec un motif obligatoire. Les cas sensibles passent en double validation avant toute décision de gel.',
        points: ['File de travail classée par priorité', 'Motif obligatoire et éléments consultés conservés', 'Escalade au responsable conformité', 'Historique prêt pour le contrôle interne'] },
      { visual: 'rescreen', title: 'Un nouveau filtrage à chaque mise à jour des listes',
        text: 'Quand une liste change, toute la clientèle est refiltrée. Les nouvelles correspondances arrivent directement dans la file de l’analyste.',
        points: ['Refiltrage automatique du portefeuille', 'Filtrage en temps réel à l’entrée en relation', 'Traitements par lots via API'] }
    ],
    visuals: {
      lists: { updated: 'À jour · 06:00', groups: [
        ['legal', 'Obligation de gel · droit algérien', [['ONU', 'Liste récapitulative du Conseil de sécurité'], ['Liste nationale', 'Personnes et entités terroristes']]],
        ['foreign', 'Exigences des correspondants', [['OFAC SDN', 'États-Unis'], ['UE', 'Liste consolidée'], ['Royaume-Uni', 'UK Sanctions List']]],
        ['pep', 'Vigilance renforcée', [['PPE', 'Famille et proches associés']]]] },
      matching: { title: 'Variantes reconnues', firstLabel: 'Prénom', lastLabel: 'Nom',
        first: ['Mohamed', 'Mohammed', 'Muhammad', 'محمد'], last: ['Benali', 'Ben Ali', 'بن علي'],
        rows: [['Nom', 92, 'Variante'], ['Date de naissance', 0, 'Différente'], ['Nationalité', 0, 'Non renseignée']],
        result: 'Correspondance faible · à qualifier par l’analyste' },
      decision: { reason: 'Motif enregistré', kinds: { auto: 'Automatique', human: 'Humain' }, steps: [
        ['09:31', 'GeniScreen', 'Correspondance potentielle détectée · liste ONU', 'auto'],
        ['09:42', 'Analyste conformité', 'Écartée : homonyme, date de naissance différente', 'human'],
        ['10:05', 'Responsable conformité', 'Décision confirmée en double validation', 'human']] },
      rescreen: { steps: [['document', 'Liste ONU mise à jour', '06:00'], ['loop', '12 480 clients refiltrés', '06:04'], ['bell', '2 nouvelles correspondances', '06:05'], ['user', 'File de l’analyste', 'Priorité haute']] }
    }
  },
  en: {
    caption: 'Concept illustrations · Fictional data',
    geniscreen: [
      { visual: 'lists', title: 'The lists that matter for an Algerian bank',
        text: 'Two logics to keep apart: the lists behind freezing duties in Algeria, and those your foreign correspondent banks apply.',
        points: ['UN and national list: funds frozen without delay', 'OFAC (SDN), European Union and United Kingdom: correspondent bank requirements', 'PEPs, their family members and close associates', 'Other lists according to your policy'] },
      { visual: 'matching', title: 'Name matching that understands Arabic and French',
        text: 'Transliteration variants and name order are taken into account. Date of birth, nationality and identifiers then separate namesakes.',
        points: ['Spelling variants and Arabic–Latin transliterations', 'Field-by-field comparison with an explained score', 'Screening of the customer, representatives and beneficial owners'] },
      { visual: 'decision', title: 'Every match resolved and justified',
        text: 'The analyst confirms or dismisses each match with a mandatory reason. Sensitive cases go through dual approval before any freezing decision.',
        points: ['Work queue sorted by priority', 'Mandatory reason and reviewed details kept', 'Escalation to the head of compliance', 'History ready for internal control'] },
      { visual: 'rescreen', title: 'Re-screening after every list update',
        text: 'When a list changes, the whole customer base is re-screened. New matches go straight to the analyst’s queue.',
        points: ['Automatic portfolio re-screening', 'Real-time screening at onboarding', 'Batch processing by API'] }
    ],
    visuals: {
      lists: { updated: 'Up to date · 06:00', groups: [
        ['legal', 'Freezing duty · Algerian law', [['UN', 'Security Council Consolidated List'], ['National list', 'Terrorist persons and entities']]],
        ['foreign', 'Correspondent bank requirements', [['OFAC SDN', 'United States'], ['EU', 'Consolidated list'], ['United Kingdom', 'UK Sanctions List']]],
        ['pep', 'Enhanced due diligence', [['PEPs', 'Family and close associates']]]] },
      matching: { title: 'Recognised variants', firstLabel: 'First name', lastLabel: 'Surname',
        first: ['Mohamed', 'Mohammed', 'Muhammad', 'محمد'], last: ['Benali', 'Ben Ali', 'بن علي'],
        rows: [['Name', 92, 'Variant'], ['Date of birth', 0, 'Different'], ['Nationality', 0, 'Not provided']],
        result: 'Weak match · to be reviewed by the analyst' },
      decision: { reason: 'Reason recorded', kinds: { auto: 'Automated', human: 'Human' }, steps: [
        ['09:31', 'GeniScreen', 'Potential match detected · UN list', 'auto'],
        ['09:42', 'Compliance analyst', 'Dismissed: namesake, different date of birth', 'human'],
        ['10:05', 'Head of compliance', 'Decision confirmed by dual approval', 'human']] },
      rescreen: { steps: [['document', 'UN list updated', '06:00'], ['loop', '12,480 customers re-screened', '06:04'], ['bell', '2 new matches', '06:05'], ['user', 'Analyst queue', 'High priority']] }
    }
  },
  ar: {
    caption: 'تصوّرات توضيحية · بيانات افتراضية',
    geniscreen: [
      { visual: 'lists', title: 'القوائم المهمة لبنك جزائري',
        text: 'منطقان يجب التمييز بينهما: القوائم التي يقوم عليها التزام التجميد في الجزائر، والقوائم التي تطبّقها بنوكك المراسلة في الخارج.',
        points: ['الأمم المتحدة والقائمة الوطنية: تجميد الأموال دون تأخير', 'OFAC (SDN) والاتحاد الأوروبي والمملكة المتحدة: متطلبات البنوك المراسلة', 'الأشخاص المعرّضون سياسيًا وأفراد أسرهم والمقرّبون منهم', 'قوائم أخرى بحسب سياستك'] },
      { visual: 'matching', title: 'مطابقة أسماء تفهم العربية والفرنسية',
        text: 'تُراعى اختلافات النقل الحرفي وترتيب الأسماء، ثم يُميَّز بين المتشابهين بتاريخ الميلاد والجنسية والمعرّفات.',
        points: ['اختلافات الكتابة والنقل الحرفي بين العربية والحروف اللاتينية', 'مقارنة حقلًا بحقل مع درجة تشابه معلَّلة', 'فحص العميل وممثليه والمستفيدين الحقيقيين منه'] },
      { visual: 'decision', title: 'دراسة كل تطابق وتعليله',
        text: 'يؤكد المحلل كل تطابق أو يستبعده مع تعليل إلزامي، وتخضع الحالات الحساسة لاعتماد مزدوج قبل أي قرار بالتجميد.',
        points: ['قائمة عمل مرتّبة حسب الأولوية', 'تعليل إلزامي وحفظ العناصر التي اطُّلع عليها', 'الإحالة إلى مسؤول الامتثال', 'سجل جاهز للرقابة الداخلية'] },
      { visual: 'rescreen', title: 'إعادة الفحص بعد كل تحديث للقوائم',
        text: 'عند تغيّر قائمة، يُعاد فحص جميع العملاء، وتصل التطابقات الجديدة مباشرة إلى قائمة عمل المحلل.',
        points: ['إعادة فحص آلية للمحفظة', 'فحص في الوقت الفعلي عند بدء العلاقة', 'معالجة على دفعات عبر API'] }
    ],
    visuals: {
      lists: { updated: 'محدَّثة · 06:00', groups: [
        ['legal', 'التزام التجميد · القانون الجزائري', [['الأمم المتحدة', 'القائمة الموحدة لمجلس الأمن'], ['القائمة الوطنية', 'الأشخاص والكيانات الإرهابية']]],
        ['foreign', 'متطلبات البنوك المراسلة', [['OFAC SDN', 'الولايات المتحدة'], ['الاتحاد الأوروبي', 'القائمة الموحدة'], ['المملكة المتحدة', 'UK Sanctions List']]],
        ['pep', 'يقظة معزّزة', [['المعرّضون سياسيًا', 'الأسرة والمقرّبون']]]] },
      matching: { title: 'الصيغ المتعرَّف عليها', firstLabel: 'الاسم', lastLabel: 'اللقب',
        first: ['محمد', 'Mohamed', 'Mohammed', 'Muhammad'], last: ['بن علي', 'Benali', 'Ben Ali'],
        rows: [['الاسم', 92, 'صيغة مختلفة'], ['تاريخ الميلاد', 0, 'مختلف'], ['الجنسية', 0, 'غير متوفرة']],
        result: 'تطابق ضعيف · يدرسه المحلل' },
      decision: { reason: 'سُجّل التعليل', kinds: { auto: 'آلي', human: 'بشري' }, steps: [
        ['09:31', 'GeniScreen', 'رصد تطابق محتمل · قائمة الأمم المتحدة', 'auto'],
        ['09:42', 'محلل الامتثال', 'استُبعد: تشابه أسماء، تاريخ ميلاد مختلف', 'human'],
        ['10:05', 'مسؤول الامتثال', 'تأكيد القرار باعتماد مزدوج', 'human']] },
      rescreen: { steps: [['document', 'تحديث قائمة الأمم المتحدة', '06:00'], ['loop', 'إعادة فحص 12 480 عميلًا', '06:04'], ['bell', 'تطابقان جديدان', '06:05'], ['user', 'قائمة عمل المحلل', 'أولوية عالية']] }
    }
  }
};
