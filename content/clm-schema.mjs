// Schéma épuré affiché avant le clic : trois étiquettes, une entrée, l'écran du module, une sortie.
export default {
  fr: {
    genikyc: [['Pièces', 'Bénéficiaires', 'Validation'], 'Client', 'Analyste'],
    genirevision: [['Échéances', 'Événements', 'Priorités'], 'Portefeuille', 'Équipe révision'],
    geniocr: [['Français', 'Arabe', 'Confiance'], 'Pièce scannée', 'Dossier pré-rempli'],
    genifraud: [['Scan', 'Source officielle', 'Contrôles croisés'], 'Pièce d’identité', 'Analyste'],
    geniscreen: [['Sanctions', 'Correspondants', 'PPE'], 'Client et BE', 'Qualification'],
    genirisk: [['Activité', 'Pays', 'Produits'], 'Dossier client', 'Niveau de risque'],
    geniaml: [['Montants', 'Fréquence', 'Pays'], 'Opérations', 'Alerte documentée']
  },
  en: {
    genikyc: [['Documents', 'Ownership', 'Approval'], 'Customer', 'Analyst'],
    genirevision: [['Due dates', 'Events', 'Priorities'], 'Portfolio', 'Review team'],
    geniocr: [['French', 'Arabic', 'Confidence'], 'Scanned document', 'Pre-filled file'],
    genifraud: [['Scan', 'Official source', 'Cross-checks'], 'ID document', 'Analyst'],
    geniscreen: [['Sanctions', 'Correspondents', 'PEPs'], 'Customer and BOs', 'Qualification'],
    genirisk: [['Activity', 'Country', 'Products'], 'Customer file', 'Risk level'],
    geniaml: [['Amounts', 'Frequency', 'Countries'], 'Transactions', 'Documented alert']
  },
  ar: {
    genikyc: [['الوثائق', 'المستفيدون', 'المصادقة'], 'العميل', 'المحلل'],
    genirevision: [['الآجال', 'الأحداث', 'الأولويات'], 'المحفظة', 'فريق المراجعة'],
    geniocr: [['الفرنسية', 'العربية', 'الثقة'], 'وثيقة ممسوحة', 'ملف معبّأ مسبقًا'],
    genifraud: [['المسح', 'مصدر رسمي', 'فحوص متقاطعة'], 'وثيقة الهوية', 'المحلل'],
    geniscreen: [['العقوبات', 'المراسلون', 'المعرّضون سياسيًا'], 'العميل وشركاؤه', 'التكييف'],
    genirisk: [['النشاط', 'البلد', 'المنتجات'], 'ملف العميل', 'مستوى المخاطر'],
    geniaml: [['المبالغ', 'الوتيرة', 'البلدان'], 'العمليات', 'تنبيه موثَّق']
  }
};
