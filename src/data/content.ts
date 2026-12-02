export type SourceType =
  | 'Source officielle'
  | 'Texte de Nichiren'
  | 'Enseignement ou conférence'
  | 'Témoignage personnel'
  | 'Commentaire éditorial';

export interface DailyArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  summary: string;
  situation: string;
  principle: string;
  explanation: string;
  example: string;
  practiceSuggestion: string;
  dialogueInvitation: string;
}

export interface Testimony {
  id: string;
  title: string;
  author: string;
  isAnonymous: boolean;
  date: string;
  theme: string;
  situation: string;
  understanding: string;
  actions: string;
  change: string;
}

export interface StudyResource {
  id: string;
  title: string;
  sourceType: SourceType;
  author: string;
  reference: string;
  date: string;
  summary: string;
  link?: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface MeetingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  format: 'En présentiel' | 'En visioconférence' | 'Hybride';
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_DISCLAIMER =
  "Ce site est un projet personnel/local de pratiquants. Il n’est pas un site officiel de la SGI. Pour les informations institutionnelles, veuillez consulter les canaux officiels de la SGI de votre pays.";

export const FEATURED_QUOTE = {
  text: "Soyez le maître de votre esprit plutôt que de laisser votre esprit être votre maître.",
  author: "Nichiren Daishonin",
  source: "Lettre à Niike (Les Écrits de Nichiren, source SGI)",
  sourceType: "Texte de Nichiren" as SourceType,
};

export const DAILY_ARTICLES: DailyArticle[] = [
  {
    id: "transformer-une-difficulte",
    title: "Faire face à une difficulté sans s’effondrer",
    category: "Courage & Épreuves",
    readTime: "4 min",
    date: "15 novembre 2026",
    author: "Équipe éditoriale",
    summary:
      "Comment transformer un moment de blocage ou d’inquiétude en point d’appui pour avancer avec lucidité.",
    situation:
      "Il arrive que des problèmes professionnels, familiaux ou financiers s’accumulent au point de donner le sentiment d’être paralysé. On se demande par où commencer et l’on peut ressentir une grande solitude.",
    principle:
      "Le principe bouddhique de « transformer le poison en élixir » (hendoku iyaku), issu des enseignements du Sûtra du Lotus et commenté par Nichiren.",
    explanation:
      "Dans le bouddhisme de Nichiren, une difficulté n’est jamais une punition. C’est une situation réelle, parfois douloureuse, mais qui contient aussi la possibilité de faire émerger une sagesse et une force intérieure que nous ne soupçonnions pas. Changer le « poison » en « élixir » ne signifie pas nier la douleur, mais refuser qu’elle ait le dernier mot.",
    example:
      "Lorsqu’une personne perd son emploi, la première étape est souvent d’accueillir le choc. En pratiquant le daimoku quelques minutes chaque matin, elle retrouve peu à peu le calme nécessaire pour trier ses priorités, demander conseil autour d’elle et préparer ses candidatures avec confiance.",
    practiceSuggestion:
      "Prenez 5 à 10 minutes aujourd’hui pour réciter Nam-myoho-renge-kyo en posant clairement devant vous une situation qui vous pèse, puis notez une seule petite action concrète que vous pouvez accomplir dès cette semaine.",
    dialogueInvitation:
      "Avez-vous déjà traversé une épreuve qui vous a révélé une ressource intérieure inattendue ? N’hésitez pas à en parler lors d’une rencontre ou via notre formulaire d’écoute.",
  },
  {
    id: "transformer-relation-conflictuelle",
    title: "Apaiser et transformer une relation conflictuelle",
    category: "Relations humaines",
    readTime: "5 min",
    date: "2 novembre 2026",
    author: "Équipe éditoriale",
    summary:
      "Sortir de la réactivité et cultiver le respect de soi et de l’autre, même lorsque le dialogue semble rompu.",
    situation:
      "Un désaccord persistant avec un collègue, un voisin ou un proche peut consumer notre énergie. On oscille souvent entre la colère, l’évitement ou le sentiment d’impuissance.",
    principle:
      "Le principe du respect de la dignité de chaque vie (le bodhisattva Jamais-Méprisant) et l’interdépendance.",
    explanation:
      "Chercher à changer l’autre par la force mène rarement à la paix. Le bouddhisme nous invite à observer notre propre état d’esprit : lorsque notre cœur s’apaise et s’élargit, notre manière d’écouter et de répondre change naturellement, ce qui ouvre souvent un espace nouveau dans la relation.",
    example:
      "Avant une discussion difficile, prendre le temps de souhaiter sincèrement la sérénité pour soi-même et pour l’autre personne permet d’aborder l’échange sans agressivité, tout en posant des limites claires et respectueuses.",
    practiceSuggestion:
      "Pensez à une personne avec qui la relation est tendue. Pendant votre pratique, formez le vœu de trouver la sagesse pour agir avec justesse et respect, sans vous oublier vous-même.",
    dialogueInvitation:
      "Comment gardez-vous votre calme dans les situations tendues ? Partagez votre expérience ou posez-nous vos questions.",
  },
  {
    id: "prendre-soin-de-sa-sante",
    title: "Prendre soin de sa santé avec sagesse et discernement",
    category: "Santé & Équilibre",
    readTime: "4 min",
    date: "20 octobre 2026",
    author: "Équipe éditoriale",
    summary:
      "Relier la pratique spirituelle à une attention concrète portée au corps, au repos et aux soins médicaux.",
    situation:
      "Face à la fatigue chronique ou à la maladie, on peut être tenté soit de tout porter seul, soit de culpabiliser en pensant que « si l’on pratiquait mieux, cela n’arriverait pas ».",
    principle:
      "L’unité du corps et de l’esprit (shiki-shin funi) et la valeur irremplaçable de la vie.",
    explanation:
      "Le corps et l’esprit sont indissociables. La pratique bouddhique soutient notre vitalité et notre courage, mais elle ne remplace jamais un avis médical, un traitement ou un accompagnement psychologique. Prendre soin de sa santé, consulter un médecin et se reposer font pleinement partie d’une pratique sage et responsable.",
    example:
      "Un pratiquant confronté à une longue convalescence a choisi d’allier suivi médical rigoureux, repos accepté sans culpabilité et courts moments de daimoku adaptés à son énergie du jour.",
    practiceSuggestion:
      "Écoutez votre niveau de fatigue aujourd’hui. Accordez-vous un vrai temps de repos ou prenez ce rendez-vous de santé que vous remettez à plus tard.",
    dialogueInvitation:
      "Rappel important : en cas de souffrance physique ou psychique, rapprochez-vous toujours de professionnels de santé qualifiés.",
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    id: "temoignage-claire",
    title: "Retrouver de l’élan après une période de découragement",
    author: "Claire, 34 ans",
    isAnonymous: false,
    date: "Novembre 2026",
    theme: "Travail & Confiance",
    situation:
      "Après deux ans dans un emploi qui ne me correspondait plus, je me sentais épuisée et persuadée que je n’avais pas les compétences pour changer de voie. Chaque refus de candidature renforçait mon découragement.",
    understanding:
      "En discutant avec des pratiquants lors d’une réunion, j’ai compris que la pratique ne servait pas à « attendre un miracle », mais à clarifier mon propre cœur. J’ai cessé de me juger durement et j’ai commencé à voir mes expériences passées comme des appuis.",
    actions:
      "J’ai instauré un rythme simple : 10 minutes de daimoku le matin, sans pression. En parallèle, j’ai demandé à une amie de relire mon CV, j’ai suivi une formation courte et j’ai osé contacter trois personnes dans le domaine qui m’intéressait.",
    change:
      "Quatre mois plus tard, j’ai intégré une nouvelle équipe. Au-delà du poste, ce qui a le plus changé est ma manière d’aborder les obstacles : je sais désormais que je peux avancer pas à pas, même dans le doute.",
  },
  {
    id: "temoignage-anonyme",
    title: "Apprendre à dialoguer avec mon fils adolescent",
    author: "Témoignage anonyme",
    isAnonymous: true,
    date: "Octobre 2026",
    theme: "Famille & Écoute",
    situation:
      "À la maison, nos échanges étaient devenus très tendus. J’avais l’impression de ne plus comprendre mon fils et je réagissais souvent par la peur ou l’autorité.",
    understanding:
      "En lisant un texte sur l’état de bouddha présent en chaque personne, j’ai réalisé que je ne voyais plus mon fils que à travers mes inquiétudes. J’avais besoin de lui faire confiance et d’écouter avant de répondre.",
    actions:
      "J’ai commencé à pratiquer en souhaitant sincèrement son bonheur, tel qu’il est, et non tel que je l’imaginais. Lors de nos discussions, je me suis exercée à écouter jusqu’au bout sans l’interrompre.",
    change:
      "Les désaccords n’ont pas disparu, mais le climat à la maison est devenu plus serein. Mon fils vient plus facilement me parler, et je me sens moins envahie par l’anxiété.",
  },
];

export const STUDY_RESOURCES: StudyResource[] = [
  {
    id: "ecrit-nichiren-1",
    title: "Sur l’atteinte de la bouddhéité en cette vie",
    sourceType: "Texte de Nichiren",
    author: "Nichiren Daishonin (1255)",
    reference: "Les Écrits de Nichiren, p. 3 — Éditions SGI",
    date: "Texte fondamental",
    summary:
      "Un texte court et essentiel où Nichiren explique que l’état de bouddha n’est pas un but lointain hors de nous, mais une potentialité déjà présente dans notre propre vie.",
  },
  {
    id: "sgi-presentation",
    title: "Présentation du bouddhisme de Nichiren et de la SGI",
    sourceType: "Source officielle",
    author: "Soka Gakkai International (SGI)",
    reference: "sokaglobal.org — Canaux officiels SGI",
    date: "Référence institutionnelle",
    summary:
      "Les ressources officielles pour vérifier les textes liturgiques (gongyo), l’histoire de la SGI et les activités reconnues dans chaque pays.",
    link: "https://www.sokaglobal.org",
  },
  {
    id: "conference-paix",
    title: "La révolution humaine : changer le monde en commençant par soi-même",
    sourceType: "Enseignement ou conférence",
    author: "Daisaku Ikeda",
    reference: "Propositions pour la paix / La Révolution humaine",
    date: "Étude thématique",
    summary:
      "Comment la transformation intérieure d’un seul individu rayonne dans sa famille, son travail et la société pour construire une culture de paix.",
  },
  {
    id: "commentaire-cause-effet",
    title: "Comprendre la loi de cause et d’effet sans culpabilisation",
    sourceType: "Commentaire éditorial",
    author: "Équipe éditoriale — Le potentiel de la vie",
    reference: "Dossier pédagogique n°1",
    date: "Novembre 2026",
    summary:
      "Une mise au point claire : la loi de cause et d’effet est un principe de responsabilité et d’espérance pour l’avenir, jamais un outil pour juger la souffrance d’autrui.",
  },
];

export const GLOSSARY: GlossaryItem[] = [
  {
    term: "Nam-myoho-renge-kyo",
    definition:
      "La phrase récitée dans la pratique du bouddhisme de Nichiren. Elle exprime l’engagement à vivre en harmonie avec la Loi mystique qui sous-tend toute vie.",
  },
  {
    term: "Daimoku",
    definition:
      "La récitation de Nam-myoho-renge-kyo. Elle se pratique à voix haute, à un rythme posé, généralement matin et soir ou selon ses possibilités.",
  },
  {
    term: "Gongyo",
    definition:
      "La récitation quotidienne de deux passages du Sûtra du Lotus (les chapitres Hoben et Juryo), accompagnée de la récitation de daimoku.",
  },
  {
    term: "État de bouddha (Bouddhéité)",
    definition:
      "La nature lumineuse, sage, courageuse et bienveillante présente à l’état potentiel en chaque être humain.",
  },
  {
    term: "Kosen-rufu",
    definition:
      "Littéralement « déclarer et répandre largement ». Dans la tradition de la SGI, cela désigne le mouvement pacifique visant à faire connaître les valeurs de dignité, de respect et de paix dans la société.",
  },
];

export const MEETINGS: MeetingEvent[] = [
  {
    id: "reunion-decouverte-1",
    title: "Réunion de discussion — Découvrir le bouddhisme de Nichiren",
    date: "Samedi 12 décembre 2026",
    time: "15h00 – 16h30",
    location: "Espace associatif (adresse communiquée après inscription)",
    format: "En présentiel",
    description:
      "Une rencontre conviviale et ouverte à tous pour découvrir les bases de la pratique, poser vos questions librement et échanger autour d’expériences concrètes.",
  },
  {
    id: "reunion-visio-2",
    title: "Temps d’échange en ligne — Premiers pas dans la pratique",
    date: "Mercredi 16 décembre 2026",
    time: "19h30 – 20h30",
    location: "En ligne (lien sécurisé envoyé par e-mail)",
    format: "En visioconférence",
    description:
      "Idéal si vous souhaitez découvrir la pratique depuis chez vous, poser des questions simples et écouter des témoignages sans engagement.",
  },
  {
    id: "reunion-etude-3",
    title: "Atelier d’étude — La loi de cause et d’effet au quotidien",
    date: "Dimanche 20 décembre 2026",
    time: "10h30 – 12h00",
    location: "Espace associatif & Visioconférence",
    format: "Hybride",
    description:
      "Lecture partagée d’un court texte de Nichiren et dialogue sur la manière d’appliquer ces principes dans nos relations et nos projets.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Faut-il être bouddhiste ou adhérer à une organisation pour essayer ?",
    answer:
      "Non. Vous pouvez tout à fait découvrir, lire, poser des questions ou essayer de réciter Nam-myoho-renge-kyo par vous-même, sans aucune obligation d’adhésion ni d’engagement.",
  },
  {
    id: "faq-2",
    question: "Combien de temps faut-il pratiquer chaque jour ?",
    answer:
      "Il n’y a pas de durée imposée. Pour commencer, 5 à 10 minutes le matin ou le soir suffisent largement. L’essentiel est la régularité et la sincérité, sans culpabilité si vous manquez un jour.",
  },
  {
    id: "faq-3",
    question: "Y a-t-il une participation financière demandée ?",
    answer:
      "Non. Les réunions de découverte, les échanges et l’accompagnement par des pratiquants sont entièrement gratuits. Personne ne doit vous demander d’argent pour découvrir ou pratiquer.",
  },
  {
    id: "faq-4",
    question: "La pratique remplace-t-elle un suivi médical ou psychologique ?",
    answer:
      "Jamais. Le bouddhisme soutient l’élan vital et la clarté d’esprit, mais en cas de maladie, de dépression ou de difficulté grave, il est essentiel de consulter des professionnels de santé.",
  },
];
