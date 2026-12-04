export const locales = ['fr', 'en', 'ar'];

// Les identifiants restent stables. Les slugs peuvent être adaptés par langue.
export const routes = {
  home: ['', '', ''],
  solutions: ['solutions', 'solutions', 'solutions'],
  genikyc: ['solutions/genikyc', 'solutions/genikyc', 'solutions/genikyc'],
  geniocr: ['solutions/geniocr', 'solutions/geniocr', 'solutions/geniocr'],
  genirisk: ['solutions/genirisk', 'solutions/genirisk', 'solutions/genirisk'],
  genifraud: ['solutions/genifraud', 'solutions/genifraud', 'solutions/genifraud'],
  geniscreen: ['solutions/geniscreen', 'solutions/geniscreen', 'solutions/geniscreen'],
  genirevision: ['solutions/genirevision', 'solutions/genirevision', 'solutions/genirevision'],
  geniaml: ['solutions/geniaml', 'solutions/geniaml', 'solutions/geniaml'],
  sectors: ['secteurs', 'industries', 'القطاعات'],
  bank: ['secteurs/banques', 'industries/banking', 'القطاعات/البنوك'],
  finance: ['secteurs/etablissements-financiers', 'industries/financial-institutions', 'القطاعات/المؤسسات-المالية'],
  fintech: ['secteurs/fintech-paiements', 'industries/fintech-payments', 'القطاعات/التقنية-المالية'],
  insurance: ['secteurs/assurances', 'industries/insurance', 'القطاعات/التأمين'],
  post: ['secteurs/services-financiers-postaux', 'industries/postal-financial-services', 'القطاعات/الخدمات-المالية-البريدية'],
  technology: ['technologie', 'technology', 'التكنولوجيا'],
  security: ['securite-et-donnees', 'security-and-data', 'أمن-البيانات'],
  resources: ['ressources', 'resources', 'الموارد'],
  regulation: ['contexte-reglementaire', 'regulatory-context', 'الإطار-التنظيمي'],
  diagnostic: ['ressources/autodiagnostic-lcb-ft', 'resources/aml-self-assessment', 'الموارد/التشخيص-الذاتي'],
  tour: ['ressources/suivez-un-dossier', 'resources/follow-a-file', 'الموارد/تابع-ملفا'],
  answers: ['ressources/centre-de-reponses', 'resources/answer-centre', 'الموارد/مركز-الأجوبة'],
  about: ['a-propos', 'about', 'من-نحن'],
  contact: ['contact', 'contact', 'اتصل-بنا'],
  demo: ['demonstration', 'demo', 'عرض-توضيحي'],
  legal: ['mentions-legales', 'legal-notice', 'إشعار-قانوني'],
  privacy: ['confidentialite', 'privacy', 'الخصوصية']
};

export const categories = ['kyc', 'aml', 'banking', 'ai', 'fraud', 'privacy', 'regulation'];

// Familles de la gamme, dans l’ordre d’affichage. Chaque produit de site.json en déclare une.
export const families = ['onboarding', 'screening', 'monitoring'];
