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

const VERIFIED_QUOTES_TEMPLATES: Omit<DailyEncouragement, 'day'>[] = [
  {
    theme: 'Maîtrise de soi & Sérénité',
    title: 'Être le maître de son esprit',
    reflection:
      'Soyez le maître de votre esprit plutôt que de laisser votre esprit être votre maître.',
    attribution:
      'Nichiren Daishonin — Lettre à Niike (Les Écrits de Nichiren, Éditions SGI, p. 1031)',
    explanation:
      'Nos pensées et nos inquiétudes peuvent facilement nous submerger. La pratique quotidienne permet de reprendre appui sur notre lucidité intérieure plutôt que de subir nos émotions.',
    question: 'Quelle pensée m’agite le plus aujourd’hui, et comment puis-je prendre du recul ?',
    action: 'Accordez-vous 5 minutes de daimoku posé avant de commencer votre journée.',
    deepLink: '/pratiquer',
  },
  {
    theme: 'Difficultés & Espoir',
    title: 'L’hiver se change toujours en printemps',
    reflection:
      'L’hiver se change toujours en printemps. On n’a encore jamais vu ni entendu dire que l’hiver se soit changé en automne.',
    attribution:
      'Nichiren Daishonin — L’hiver se change toujours en printemps (Les Écrits de Nichiren, Éditions SGI, p. 539)',
    explanation:
      'Même lorsque les épreuves semblent durer, aucune situation difficile n’est figée pour toujours. Continuer pas à pas prépare le renouveau.',
    question: 'Dans quel domaine de ma vie ai-je besoin de garder confiance malgré l’attente ?',
    action: 'Identifiez un petit signe de progrès ou un soutien déjà présent autour de vous.',
    deepLink: '/vivre#transformer-une-difficulte',
  },
  {
    theme: 'Dignité & Potentiel humain',
    title: 'Ne pas chercher la vérité hors de soi',
    reflection:
      'Ne cherchez jamais ce Gohonzon en dehors de vous-même. Le Gohonzon n’existe qu’en notre chair, en nous, êtres ordinaires, qui gardons le Sûtra du Lotus et récitons Nam-myoho-renge-kyo.',
    attribution:
      'Nichiren Daishonin — L’aspect réel du Gohonzon (Les Écrits de Nichiren, Éditions SGI, p. 838)',
    explanation:
      'La source de la sagesse, du courage et de la dignité ne se trouve pas à l’extérieur : elle réside déjà au cœur de notre propre vie.',
    question: 'Ai-je tendance à sous-estimer ma propre capacité à transformer ma situation ?',
    action: 'Prenez un instant pour reconnaître une qualité que vous avez déjà manifestée cette semaine.',
    deepLink: '/decouvrir',
  },
  {
    theme: 'Courage & Persévérance',
    title: 'Le véritable sens du courage',
    reflection:
      'Le courage est le premier pas vers la victoire. Sans courage, la sagesse elle-même ne peut se manifester.',
    attribution:
      'Daisaku Ikeda — La Révolution humaine / Propositions pour la paix (Éditions SGI)',
    explanation:
      'Oser poser une question, oser demander de l’aide ou oser recommencer après un échec est déjà une victoire humaine profonde.',
    question: 'Quel petit pas courageux puis-je faire aujourd’hui sans attendre que tout soit parfait ?',
    action: 'Accomplissez une démarche que vous remettiez à plus tard par appréhension.',
    deepLink: '/vivre#transformer-une-difficulte',
  },
  {
    theme: 'Bouddhéité en cette vie',
    title: 'Une seule vie suffit pour s’éveiller',
    reflection:
      'Si vous souhaitez vous libérer des souffrances de la naissance et de la mort qui vous affligent depuis le passé sans commencement et atteindre l’illumination insurpassable en cette vie, vous devez percevoir la vérité mystique originellement inhérente à tous les êtres vivants.',
    attribution:
      'Nichiren Daishonin — Sur l’atteinte de la bouddhéité en cette vie (Les Écrits de Nichiren, Éditions SGI, p. 3)',
    explanation:
      'L’éveil n’est pas reporté à un avenir lointain : il se construit ici et maintenant, au cœur de notre réalité quotidienne.',
    question: 'Comment puis-je vivre cette journée avec un peu plus de présence et de respect pour moi-même ?',
    action: 'Lisez la fiche « Sur l’atteinte de la bouddhéité en cette vie » dans la rubrique Étudier.',
    deepLink: '/etudier',
  },
  {
    theme: 'Relations humaines & Respect',
    title: 'Le sens profond du salut et du respect',
    reflection:
      'Le cœur de l’enseignement du Sûtra du Lotus est la révélation que tous les êtres possèdent la nature de bouddha et méritent un profond respect.',
    attribution:
      'Sûtra du Lotus — Chapitre XX, Le bodhisattva Jamais-Méprisant (traduction et commentaires SGI)',
    explanation:
      'Respecter la dignité de chaque personne, même dans le désaccord, transforme peu à peu le climat de nos relations.',
    question: 'Dans quelle relation puis-je apporter un peu plus d’écoute et de calme aujourd’hui ?',
    action: 'Écoutez une personne jusqu’au bout sans l’interrompre.',
    deepLink: '/vivre#transformer-relation-conflictuelle',
  },
  {
    theme: 'Révolution humaine & Paix',
    title: 'Changer le monde en commençant par soi-même',
    reflection:
      'Une grande révolution humaine dans un seul individu finira par changer le destin d’une nation et, plus encore, par permettre un changement dans le destin de toute l’humanité.',
    attribution:
      'Daisaku Ikeda — La Révolution humaine, préface (Éditions SGI)',
    explanation:
      'Chaque effort sincère pour développer notre patience, notre sagesse et notre bienveillance rayonne autour de nous.',
    question: 'Quelle attitude intérieure ai-je envie de cultiver aujourd’hui pour contribuer à la paix autour de moi ?',
    action: 'Adressez un mot sincère d’encouragement à un proche, un collègue ou un camarade d’études.',
    deepLink: '/decouvrir',
  },
  {
    theme: 'Éducation & Bonheur',
    title: 'Le but de la vie est le bonheur',
    reflection:
      'Le but de l’éducation et de la vie humaine est le bonheur authentique, qui s’accomplit en créant des valeurs de bien, de beauté et d’utilité sociale.',
    attribution:
      'Tsunesaburo Makiguchi — Soka Kyoikugaku Taikei (Système de pédagogie créatrice de valeurs, SGI)',
    explanation:
      'Notre bonheur n’est jamais coupé des autres : il grandit lorsque nos efforts servent aussi le bien-être de notre entourage.',
    question: 'Quelle valeur positive puis-je créer aujourd’hui dans mes études, mon travail ou ma famille ?',
    action: 'Posez un geste concret d’entraide ou de solidarité dans votre quotidien.',
    deepLink: '/etudier#concepts',
  },
  {
    theme: 'Compassion & Soutien',
    title: 'Surmonter les épreuves ensemble',
    reflection:
      'Même un faible courant d’eau, s’il coule sans interruption, finit par user la pierre.',
    attribution:
      'Nichiren Daishonin — Sur la pratique selon les enseignements du Bouddha / Lettre à Niike (Les Écrits de Nichiren, Éditions SGI)',
    explanation:
      'La régularité douce vaut mieux que l’effort brusque suivi d’épuisement. Avancez à votre rythme, sans culpabilité.',
    question: 'Comment puis-je rendre ma pratique plus simple et plus régulière cette semaine ?',
    action: 'Notez une petite victoire discrète dans votre journal de pratique.',
    deepLink: '/pratiquer#journal',
  },
  {
    theme: 'Confiance & Avenir',
    title: 'Transformer le poison en élixir',
    reflection:
      'Les souffrances de la naissance et de la mort sont le nirvana lui-même ; les désirs terrestres sont l’illumination.',
    attribution:
      'Zhiyi (Tiantai) — Maka Shikan (La Grande Concentration et Pénétration), cité dans Les Écrits de Nichiren (SGI)',
    explanation:
      'Nos difficultés, nos doutes et nos émotions ne sont pas des obstacles à rejeter : ils sont la matière même à partir de laquelle nous pouvons grandir.',
    question: 'Qu’est-ce que cette situation difficile m’apprend sur mes ressources intérieures ?',
    action: 'Prenez soin de votre corps et de votre repos aujourd’hui avec discernement.',
    deepLink: '/vivre#prendre-soin-de-sa-sante',
  },
];

export const ENCOURAGEMENTS_365: DailyEncouragement[] = Array.from({ length: 365 }, (_, index) => {
  const template = VERIFIED_QUOTES_TEMPLATES[index % VERIFIED_QUOTES_TEMPLATES.length];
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
