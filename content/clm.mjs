// Fiches modules « façon cycle de vie » : en-tête à bandes d’images et bénéfices numérotés.
// Les images sont des vues tirées des vidéos et des écrans GENI (données fictives).
export default {
  fr: {
    genirevision: {
      lead: 'Pilotez la révision de vos dossiers clients : échéances fixées selon le risque, révisions déclenchées par un événement et avancement suivi par équipe.',
      text: 'GeniRevision organisera les campagnes de révision KYC, avec l’intelligence artificielle pour aider à prioriser les dossiers. Chaque dossier actualisé gardera la trace de ce qui a changé.',
      alt: 'Vues de GeniRevision : campagne de décembre, échéances selon le risque, révision événementielle, avancement par agence, historique du dossier',
      title: 'Ce que GeniRevision changera pour vos équipes',
      intro: 'Des révisions qui ne s’accumulent plus : la conformité voit ce qui arrive à échéance, ce qui est en retard et ce qui doit passer en priorité.',
      points: [['Aucune échéance oubliée', 'Les fréquences de révision découlent de votre politique : plus le risque est élevé, plus la revue est rapprochée.'],
        ['Les événements traités sans attendre', 'Changement d’actionnaire, pièce expirée, nouvelle alerte de filtrage : le dossier passe en révision prioritaire.'],
        ['Une charge mieux répartie', 'Files de travail et rappels par équipe ou par agence ; les retards apparaissent avant l’échéance.'],
        ['Une trace de chaque révision', 'Pièces actualisées, contrôles refaits et validations historisés, prêts pour un contrôle.']],
      deliversTitle: 'Ce que GeniRevision vous apportera', deliversSub: 'Inclus en standard dans GeniRevision',
      delivers: [['Calendriers de révision selon les règles internes', 'Une échéance pour chaque dossier, calculée selon le risque.', 'Les fréquences de revue sont paramétrées par niveau de risque à partir de votre politique ; chaque dossier reçoit sa prochaine échéance, et des rappels sont envoyés avant la date.'],
        ['Déclenchement événementiel', 'La révision n’attend pas l’échéance quand le dossier change.', 'Un changement d’actionnaire ou de dirigeant, une pièce expirée ou une nouvelle alerte de filtrage ouvre une révision prioritaire, en lien avec GeniScreen et GeniRisk.'],
        ['Files de travail et rappels', 'Chaque équipe sait ce qu’elle a à faire.', 'Les dossiers sont affectés et priorisés, avec l’aide de l’intelligence artificielle ; l’avancement est suivi par équipe ou par agence, retards compris.'],
        ['Suivi des pièces et historique', 'Ce qui a été actualisé, par qui et quand.', 'Les pièces à actualiser sont suivies, et chaque intervention et validation est historisée dans le dossier.']],
      addonsTitle: 'Modules complémentaires', addonsSub: 'Associez GeniRevision aux autres modules GENI', see: 'Voir {name}', soon: 'À venir'
    },
    genikyc: {
      deliversTitle: 'Ce que GeniKYC vous apporte', deliversSub: 'Inclus en standard dans GeniKYC',
      delivers: [['Entrée en relation et circuit de validation', 'Une entrée en relation guidée, de l’agence à la direction.', 'GeniKYC orchestre le dossier à chaque étape : constitution en agence, contrôle par la conformité, accord de la direction lorsque le risque l’exige. Personne ne valide seul ce qu’il a préparé, et chaque étape garde son auteur, sa date et son motif.'],
        ['Personnes physiques, personnes morales et parties liées', 'KYC, KYB et bénéficiaires effectifs dans le même dossier.', 'Particuliers, professionnels, sociétés, associations et clients occasionnels : représentants légaux, mandataires et associés sont rattachés au dossier, et les bénéficiaires effectifs sont identifiés à travers la chaîne de détention.'],
        ['Pièces et contrôles', 'Les bonnes pièces pour chaque segment.', 'Les listes de pièces sont paramétrées par type de client. GeniKYC collecte et contrôle les documents, et signale ceux qui manquent ou arrivent à expiration avant la validation.'],
        ['Alertes, historique et reporting', 'Tout est daté, tout est retrouvable.', 'Alertes et tâches pour les équipes, révisions périodiques et événementielles, historique complet du dossier et reporting de conformité prêt pour un contrôle.']],
      addonsTitle: 'Modules complémentaires', addonsSub: 'Ajoutez à GeniKYC les modules dont vos équipes ont besoin', see: 'Voir {name}', soon: 'À venir',
      lead: 'Gérez chaque client à chaque étape : de l’entrée en relation et de la connaissance client (KYC) jusqu’aux révisions périodiques.',
      text: 'GeniKYC réunit dans un dossier unique les pièces, les bénéficiaires effectifs, les contrôles et les décisions, en suivant la procédure KYC de la Banque d’Algérie, pour les particuliers comme pour les entreprises.',
      alt: 'Vues de GeniKYC : Lina, dossier KYB, pièces vérifiées, circuit de validation, prochaine revue',
      title: 'Ce que GeniKYC change pour vos équipes',
      intro: 'Des bénéfices concrets pour la conformité, les agences et la direction, à chaque étape du dossier client.',
      points: [['Une entrée en relation plus rapide', 'Pièces lues et pré-remplies, contrôles enchaînés : les dossiers simples avancent, les cas à risque partent en revue.'],
        ['Des dossiers complets avant validation', 'Les pièces attendues sont fixées par segment ; celles qui manquent ou expirent sont signalées.'],
        ['Des décisions sûres et tracées', 'Circuit de validation selon le risque : chaque décision garde son auteur, son motif et sa date.'],
        ['Un dossier qui reste à jour', 'Révisions planifiées selon le risque et bénéficiaires effectifs suivis dans la durée.']]
    }
  },
  en: {
    genirevision: {
      lead: 'Manage the review of your customer files: due dates set by risk, event-driven reviews and progress tracked by team.',
      text: 'GeniRevision will organise KYC review campaigns, with artificial intelligence to help prioritise files. Every updated file will keep a record of what changed.',
      alt: 'Views of GeniRevision: December campaign, due dates by risk, event-driven review, progress by branch, file history',
      title: 'What GeniRevision will change for your teams',
      intro: 'Reviews that no longer pile up: compliance sees what is due, what is late and what must go first.',
      points: [['No missed due date', 'Review frequencies follow your policy: the higher the risk, the closer the review.'],
        ['Events handled without waiting', 'Change of shareholder, expired document, new screening alert: the file moves to priority review.'],
        ['A better-shared workload', 'Work queues and reminders by team or branch; delays show up before the due date.'],
        ['A record of every review', 'Updated documents, re-run checks and approvals logged, ready for an inspection.']],
      deliversTitle: 'What GeniRevision will deliver', deliversSub: 'Included as standard in GeniRevision',
      delivers: [['Review calendars based on internal rules', 'A due date for every file, set by risk.', 'Review frequencies are set by risk level from your policy; every file gets its next due date, and reminders are sent beforehand.'],
        ['Event-driven triggers', 'The review does not wait for the due date when the file changes.', 'A change of shareholder or officer, an expired document or a new screening alert opens a priority review, linked with GeniScreen and GeniRisk.'],
        ['Work queues and reminders', 'Every team knows what to do.', 'Files are assigned and prioritised, with the help of artificial intelligence; progress is tracked by team or branch, delays included.'],
        ['Document tracking and history', 'What was updated, by whom and when.', 'Documents to update are tracked, and every action and approval is logged in the file.']],
      addonsTitle: 'Additional modules', addonsSub: 'Combine GeniRevision with the other GENI modules', see: 'See {name}', soon: 'Coming'
    },
    genikyc: {
      deliversTitle: 'What GeniKYC delivers', deliversSub: 'Included as standard in GeniKYC',
      delivers: [['Onboarding and approval circuit', 'Guided onboarding, from branch to management.', 'GeniKYC orchestrates the file at every step: built at the branch, checked by compliance, approved by management when the risk requires it. Nobody approves alone what they prepared, and every step keeps its author, date and reason.'],
        ['Individuals, legal entities and related parties', 'KYC, KYB and beneficial owners in the same file.', 'Individuals, professionals, companies, associations and occasional customers: legal representatives, proxies and partners are linked to the file, and beneficial owners are identified through the ownership chain.'],
        ['Documents and checks', 'The right documents for each segment.', 'Document lists are set by customer type. GeniKYC collects and checks documents, and flags those missing or about to expire before approval.'],
        ['Alerts, history and reporting', 'Everything dated, everything retrievable.', 'Alerts and tasks for teams, periodic and event-driven reviews, full file history and compliance reporting ready for an inspection.']],
      addonsTitle: 'Additional modules', addonsSub: 'Add to GeniKYC the modules your teams need', see: 'See {name}', soon: 'Coming',
      lead: 'Manage every customer at every stage: from onboarding and know-your-customer (KYC) checks to periodic reviews.',
      text: 'GeniKYC brings documents, beneficial owners, checks and decisions together in a single file, following the Bank of Algeria KYC procedure, for individuals and companies alike.',
      alt: 'Views of GeniKYC: Lina, KYB file, verified documents, approval circuit, next review',
      title: 'What GeniKYC changes for your teams',
      intro: 'Tangible benefits for compliance, branches and management, at every stage of the customer file.',
      points: [['Faster onboarding', 'Documents read and pre-filled, checks chained: simple files move on, risky cases go to review.'],
        ['Complete files before approval', 'Expected documents are set by segment; missing or expiring ones are flagged.'],
        ['Safe, logged decisions', 'Risk-based approval circuit: every decision keeps its author, reason and date.'],
        ['Files that stay up to date', 'Reviews scheduled by risk and beneficial owners tracked over time.']]
    }
  },
  ar: {
    genirevision: {
      lead: 'أدِر مراجعة ملفات عملائك: مواعيد تحدَّد حسب المخاطر، ومراجعات يطلقها حدث، وتقدّم يُتابَع حسب الفريق.',
      text: 'سينظّم GeniRevision حملات مراجعة «اعرف عميلك»، مع الاستعانة بالذكاء الاصطناعي لترتيب أولوية الملفات. وسيحتفظ كل ملف محيَّن بأثر ما تغيّر.',
      alt: 'مشاهد من GeniRevision: حملة ديسمبر، المواعيد حسب المخاطر، المراجعة الظرفية، التقدم حسب الوكالة، سجل الملف',
      title: 'ما الذي سيغيّره GeniRevision لفرقكم',
      intro: 'مراجعات لا تتراكم بعد اليوم: يرى الامتثال ما يحلّ موعده وما تأخّر وما يجب أن يتقدّم.',
      points: [['لا موعد منسي', 'تنبع وتيرة المراجعة من سياستكم: كلما ارتفعت المخاطر اقتربت المراجعة.'],
        ['أحداث تُعالَج دون انتظار', 'تغيير مساهم، وثيقة منتهية، تنبيه فحص جديد: ينتقل الملف إلى مراجعة ذات أولوية.'],
        ['عبء موزَّع بشكل أفضل', 'قوائم عمل وتذكيرات حسب الفريق أو الوكالة، وتظهر التأخيرات قبل الموعد.'],
        ['أثر لكل مراجعة', 'وثائق محيَّنة وفحوص معادة ومصادقات مؤرشفة، جاهزة للتفتيش.']],
      deliversTitle: 'ما سيقدّمه GeniRevision', deliversSub: 'مُدرج بشكل أساسي في GeniRevision',
      delivers: [['رزنامات المراجعة حسب القواعد الداخلية', 'موعد لكل ملف يُحسب حسب المخاطر.', 'تُضبط وتيرة المراجعة حسب مستوى المخاطر انطلاقًا من سياستكم، ويحصل كل ملف على موعده التالي، وتُرسل تذكيرات قبل التاريخ.'],
        ['الإطلاق حسب الأحداث', 'لا تنتظر المراجعة الموعد عندما يتغير الملف.', 'تغيير مساهم أو مسيّر، أو وثيقة منتهية، أو تنبيه فحص جديد يفتح مراجعة ذات أولوية، بالارتباط مع GeniScreen وGeniRisk.'],
        ['قوائم العمل والتذكيرات', 'يعرف كل فريق ما عليه فعله.', 'تُسند الملفات وتُرتَّب حسب الأولوية بمساعدة الذكاء الاصطناعي، ويُتابَع التقدم حسب الفريق أو الوكالة، بما فيه التأخيرات.'],
        ['متابعة الوثائق والسجل', 'ما الذي حُيِّن، ومن قام بذلك ومتى.', 'تُتابَع الوثائق الواجب تحيينها، ويُؤرشف كل تدخّل ومصادقة في الملف.']],
      addonsTitle: 'وحدات مكمّلة', addonsSub: 'اجمع GeniRevision مع وحدات GENI الأخرى', see: 'عرض {name}', soon: 'قادم'
    },
    genikyc: {
      deliversTitle: 'ما يقدّمه GeniKYC', deliversSub: 'مُدرج بشكل أساسي في GeniKYC',
      delivers: [['الدخول في العلاقة ومسار المصادقة', 'دخول موجَّه في العلاقة، من الوكالة إلى الإدارة.', 'ينظّم GeniKYC الملف في كل مرحلة: إعداده في الوكالة، وفحصه من الامتثال، وموافقة الإدارة عندما تقتضي المخاطر ذلك. لا يصادق أحد وحده على ما أعدّه، وتحتفظ كل مرحلة بصاحبها وتاريخها وسببها.'],
        ['الأشخاص الطبيعيون والمعنويون والأطراف المرتبطة', 'KYC وKYB والمستفيدون الفعليون في الملف نفسه.', 'الأفراد والمهنيون والشركات والجمعيات والعملاء العرضيون: يُربط الممثلون القانونيون والوكلاء والشركاء بالملف، ويُحدَّد المستفيدون الفعليون عبر سلسلة الملكية.'],
        ['الوثائق وعمليات التحقق', 'الوثائق المناسبة لكل شريحة.', 'تُضبط قوائم الوثائق حسب نوع العميل. يجمع GeniKYC الوثائق ويتحقق منها، وينبّه إلى الناقصة أو التي تقترب صلاحيتها من الانتهاء قبل المصادقة.'],
        ['التنبيهات والسجل والتقارير', 'كل شيء مؤرَّخ، وكل شيء يمكن الرجوع إليه.', 'تنبيهات ومهام للفرق، ومراجعات دورية وظرفية، وسجل كامل للملف، وتقارير امتثال جاهزة للتفتيش.']],
      addonsTitle: 'وحدات مكمّلة', addonsSub: 'أضف إلى GeniKYC الوحدات التي تحتاجها فرقكم', see: 'عرض {name}', soon: 'قادم',
      lead: 'أدِر كل عميل في كل مرحلة: من الدخول في العلاقة ومعرفة العميل (KYC) إلى المراجعات الدورية.',
      text: 'يجمع GeniKYC في ملف واحد الوثائق والمستفيدين الفعليين وعمليات التحقق والقرارات، وفق إجراء «اعرف عميلك» لبنك الجزائر، للأفراد والمؤسسات على حد سواء.',
      alt: 'مشاهد من GeniKYC: لينا، ملف KYB، وثائق متحقَّق منها، مسار المصادقة، المراجعة التالية',
      title: 'ما الذي يغيّره GeniKYC لفرقكم',
      intro: 'فوائد ملموسة للامتثال والوكالات والإدارة، في كل مرحلة من ملف العميل.',
      points: [['دخول أسرع في العلاقة', 'وثائق تُقرأ وتُعبّأ مسبقًا وعمليات تحقق متتابعة: تتقدم الملفات البسيطة وتُحال الحالات الخطرة إلى المراجعة.'],
        ['ملفات مكتملة قبل المصادقة', 'تُحدَّد الوثائق المطلوبة حسب الشريحة، ويُنبَّه إلى الناقصة أو المنتهية.'],
        ['قرارات آمنة وموثَّقة', 'مسار مصادقة حسب المخاطر: يحتفظ كل قرار بصاحبه وسببه وتاريخه.'],
        ['ملف يبقى محيَّنًا', 'مراجعات مبرمجة حسب المخاطر ومتابعة المستفيدين الفعليين مع الوقت.']]
    }
  }
};
