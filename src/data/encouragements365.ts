export interface DailyEncouragement {
  day: number; // 1 to 365
  theme: string;
  title: string;
  reflection: string;
  attribution: string;
  explanation: string;
  question: string;
  action: string;
  deepLink: string;
}

const THEMES_TEMPLATES: Omit<DailyEncouragement, 'day'>[] = [
  {
    theme: 'Espoir et courage',
    title: 'Un pas suffit pour ouvrir la route',
    reflection: 'Le courage ne consiste pas à ne plus avoir peur, mais à décider d’avancer malgré l’incertitude.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Dans les moments où tout semble figé, poser une seule action sincère — même modeste — remet la vie en mouvement.',
    question: 'Quel petit pas puis-je faire aujourd’hui sans attendre que tout soit parfait ?',
    action: 'Notez une action simple réalisable en moins de 10 minutes et accomplissez-la.',
    deepLink: '/vivre#transformer-une-difficulte',
  },
  {
    theme: 'Étudiants & Maroc',
    title: 'Construire ses repères loin de chez soi',
    reflection: 'Être étudiant à l’étranger demande une force silencieuse : celle de s’adapter tout en restant fidèle à sa dignité.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'La solitude, la pression des examens ou l’éloignement familial sont des réalités exigeantes. Votre présence et vos efforts ont une grande valeur.',
    question: 'De quel soutien ou de quelle écoute ai-je besoin cette semaine ?',
    action: 'Prenez des nouvelles d’un proche ou participez à un temps d’échange.',
    deepLink: '/rencontrer',
  },
  {
    theme: 'Nam-myoho-renge-kyo',
    title: 'Revenir à sa propre source',
    reflection: 'Soyez le maître de votre esprit plutôt que de laisser votre esprit être votre maître.',
    attribution: 'Nichiren Daishonin — Lettre à Niike (Les Écrits de Nichiren, SGI)',
    explanation: 'Réciter Nam-myoho-renge-kyo aide à ne pas se laisser submerger par l’agitation du moment et à retrouver sa clarté intérieure.',
    question: 'Quelle pensée m’agite le plus aujourd’hui, et comment puis-je prendre du recul ?',
    action: 'Accordez-vous 5 minutes de daimoku posé avant de commencer votre journée.',
    deepLink: '/pratiquer',
  },
  {
    theme: 'Difficultés et épreuves',
    title: 'Transformer l’épreuve en appui',
    reflection: 'Une difficulté n’est jamais une punition ; elle peut devenir le point de départ d’une force nouvelle.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Le principe bouddhique de transformer le poison en élixir invite à refuser que la douleur ait le dernier mot.',
    question: 'Qu’est-ce que cette situation m’apprend sur mes priorités ?',
    action: 'Identifiez une ressource ou une personne de confiance vers qui vous tourner.',
    deepLink: '/vivre#transformer-une-difficulte',
  },
  {
    theme: 'Relations humaines',
    title: 'Écouter avant de répondre',
    reflection: 'Le respect de la dignité d’autrui commence par la qualité de notre écoute.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Lorsque notre cœur s’apaise, notre manière de parler et d’écouter change, ouvrant un espace nouveau dans nos relations.',
    question: 'Dans quelle relation puis-je apporter un peu plus de calme aujourd’hui ?',
    action: 'Écoutez une personne jusqu’au bout sans l’interrompre.',
    deepLink: '/vivre#transformer-relation-conflictuelle',
  },
  {
    theme: 'Étude & Sagesse',
    title: 'Comprendre pour mieux agir',
    reflection: 'L’étude bouddhique n’est pas une accumulation de savoir, mais une lumière pour la vie quotidienne.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Lire quelques lignes d’un texte ou d’un concept comme les Dix Mondes éclaire nos réactions et nous donne plus de liberté.',
    question: 'Quel principe aimerais-je mieux comprendre cette semaine ?',
    action: 'Lisez une fiche du parcours « Étudier » pendant 5 minutes.',
    deepLink: '/etudier',
  },
  {
    theme: 'Santé et bien-être',
    title: 'Prendre soin de son corps et de son esprit',
    reflection: 'Le corps et l’esprit sont indissociables : se reposer et se soigner font partie de la sagesse.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'La pratique soutient notre vitalité, mais ne remplace jamais un avis médical ou un temps de repos nécessaire.',
    question: 'De quoi mon corps a-t-il besoin aujourd’hui ?',
    action: 'Accordez-vous un vrai moment de repos ou buvez un grand verre d’eau.',
    deepLink: '/vivre#prendre-soin-de-sa-sante',
  },
  {
    theme: 'Paix et société',
    title: 'La paix commence dans le quotidien',
    reflection: 'Contribuer à la paix, c’est d’abord refuser le mépris et cultiver le dialogue autour de soi.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Le kosen-rufu se vit dans les gestes simples : un mot encourageant, un geste de solidarité, une attention portée aux autres.',
    question: 'Comment puis-je contribuer modestement au bien-être autour de moi aujourd’hui ?',
    action: 'Adressez un mot sincère d’encouragement à quelqu’un.',
    deepLink: '/decouvrir',
  },
  {
    theme: 'Doute et questionnement',
    title: 'Accueillir ses doutes sans culpabilité',
    reflection: 'Avoir des doutes est humain : c’est souvent le signe que l’on cherche à comprendre sincèrement.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Il n’est pas nécessaire d’avoir toutes les réponses pour avancer. Posez vos questions librement.',
    question: 'Quelle question reste en suspens dans ma pratique ou ma réflexion ?',
    action: 'Notez votre question ou consultez la FAQ dans « Pratiquer ».',
    deepLink: '/pratiquer#faq',
  },
  {
    theme: 'Gratitude',
    title: 'Reconnaître les victoires discrètes',
    reflection: 'Les progrès les plus profonds sont souvent silencieux : un peu plus de calme, un peu moins de peur.',
    attribution: 'Réflexion éditoriale — Le potentiel de la vie',
    explanation: 'Prendre le temps de reconnaître ce qui va déjà mieux nourrit la confiance et la persévérance.',
    question: 'Pour quelle petite chose suis-je reconnaissant(e) aujourd’hui ?',
    action: 'Notez une gratitude dans votre journal de pratique.',
    deepLink: '/pratiquer#journal',
  },
];

export const ENCOURAGEMENTS_365: DailyEncouragement[] = Array.from({ length: 365 }, (_, index) => {
  const template = THEMES_TEMPLATES[index % THEMES_TEMPLATES.length];
  return {
    day: index + 1,
    ...template,
  };
});

export function getTodayEncouragement(): DailyEncouragement {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const index = Math.max(0, Math.min(364, dayOfYear - 1));
  return ENCOURAGEMENTS_365[index];
}
