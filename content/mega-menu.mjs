// Menus « Solutions » et « Secteurs » de l’en-tête, organisés par usage comme chez les leaders du secteur :
// deux colonnes d’entrées courtes, puis un panneau en couleur. Les entrées nomment une fonction, pas un
// module : chacune mène à la fiche, ou à l’étape du dossier d’exemple, qui la montre.
// [icône, page, ancre, outil]. Une ancre d’étape (traitement-kyb-3) ouvre le dossier KYB à l’étape 3 (site.js).
// L’outil GENI qui couvre l’entrée s’affiche en petit à droite (genikyb : GeniKYC pour les entreprises).
// Pas d’outil pour la plateforme : ses fonctions servent à tous les modules.

export const solutionCols = [
  { family: 'onboarding', icon: 'identity', items: [
    ['user', 'genikyc', 'traitement-kyc', 'genikyc'],
    ['building', 'genikyc', 'traitement-kyb', 'genikyb'],
    ['layers', 'genikyc', 'traitement-kyb-3', 'genikyb'],
    ['scan', 'genikyc', 'traitement-kyc-2', 'genifraud'],
    ['shield', 'genifraud', '', 'genifraud']
  ] },
  { family: 'screening', icon: 'pulse', items: [
    ['search', 'genikyc', 'traitement-kyc-3', 'genikyc'],
    ['chart', 'genirisk', '', 'genirisk'],
    ['bell', 'genirisk', 'vigilance', 'genirisk'],
    ['calendar', 'genirevision', '', 'genirevision']
  ] }
];

export const platformItems = [
  ['check', 'genikyc', 'traitement-kyb-5'],
  ['document', 'genikyc', 'traitement-kyc-4'],
  ['search', 'genirisk', 'traitement'],
  ['link', 'technology', 'architecture'],
  ['user', 'security', 'roles'],
  ['lock', 'privacy', '']
];

// solutions : libellés des deux colonnes, dans l’ordre de solutionCols.
// platform : [titre, phrase, libellés dans l’ordre de platformItems].
// sectors : [colonne secteurs, colonne types de client, panneau, phrase du panneau].
export const megaText = {
  fr: {
    solutions: [
      ['KYC des particuliers', 'KYB des entreprises', 'Bénéficiaires effectifs', 'Contrôle des pièces', 'Fraude documentaire'],
      ['Filtrage sanctions et PPE', 'Notation du risque client', 'Vigilance selon le risque', 'Révisions KYC']
    ],
    platform: ['Plateforme', 'Un dossier unique par client, de la collecte à la décision.', [
      'Circuits de validation', 'Décisions motivées', 'Résultats explicables',
      'Intégration par API', 'Habilitations', 'Protection des données'
    ]],
    sectors: ['Par secteur', 'Par type de client', 'Pour vous orienter', 'Trouvez les modules utiles à votre établissement.']
  },
  en: {
    solutions: [
      ['Individual KYC', 'Business KYB', 'Beneficial owners', 'Document checks', 'Document fraud'],
      ['Sanctions & PEP screening', 'Customer risk rating', 'Risk-based due diligence', 'KYC reviews']
    ],
    platform: ['Platform', 'One file per customer, from collection to decision.', [
      'Approval workflows', 'Reasoned decisions', 'Explainable results',
      'API integration', 'Access rights', 'Data protection'
    ]],
    sectors: ['By industry', 'By customer type', 'Where to start', 'Find the modules that fit your institution.']
  },
  ar: {
    solutions: [
      ['KYC للأفراد', 'KYB للشركات', 'المستفيدون الحقيقيون', 'التحقق من المستندات', 'الاحتيال في المستندات'],
      ['الفحص على القوائم', 'تصنيف مخاطر العملاء', 'يقظة ملائمة للمخاطر', 'مراجعة الملفات']
    ],
    platform: ['المنصة', 'ملف واحد لكل عميل، من جمع المستندات إلى القرار.', [
      'مسارات الاعتماد', 'قرارات معلّلة', 'نتائج قابلة للتفسير',
      'التكامل عبر API', 'الصلاحيات', 'حماية المعطيات الشخصية'
    ]],
    sectors: ['حسب القطاع', 'حسب نوع العميل', 'من أين تبدأ', 'اعثر على الوحدات المناسبة لمؤسستك.']
  }
};
