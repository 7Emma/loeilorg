export type ServiceStep = {
  title: string;
  desc: string;
};

export type Service = {
  slug: string;
  name: string;
  category: "beaute" | "evenementiel";
  badge: string;
  description: string;
  longDescription: string;
  highlights: string[];
  steps: ServiceStep[];
  meta: string;
  image: string;
  videoSlug?: string;
};

export const services: Service[] = [
  // ── INSTITUT DE BEAUTÉ ────────────────────────────────────
  {
    slug: "maquillage",
    name: "Maquillage",
    category: "beaute",
    badge: "Mise en beauté",
    description:
      "Un teint lumineux, travaillé avec précision pour sublimer vos traits naturels lors de vos soirées, shootings et cérémonies.",
    longDescription:
      "Au sein de notre institut de Gbèdjromèdé ou en déplacement à Cotonou, nos maquilleuses travaillent chaque carnation sur mesure. Nous privilégions un teint frais, sculpté sans surcharge, qui met en valeur votre regard et résiste parfaitement à la chaleur comme aux flashs photographiques.",
    highlights: [
      "Diagnostic teint & préparation hydratante de la peau",
      "Maquillage jour, invité de cérémonie, soirée ou shooting photo",
      "Pose de faux-cils et produits professionnels longue tenue",
    ],
    steps: [
      {
        title: "Diagnostic & Préparation",
        desc: "Analyse de votre carnation, nettoyage doux et application d’une base adaptée à votre type de peau.",
      },
      {
        title: "Travail du Teint & du Regard",
        desc: "Correction lumineuse, sculpture douce des volumes du visage et mise en valeur des yeux et des lèvres.",
      },
      {
        title: "Fixation Haute Tenue",
        desc: "Brume fixatrice professionnelle et vérifications sous lumière naturelle pour un rendu impeccable.",
      },
    ],
    meta: "À l’institut (Gbèdjromèdé) ou en déplacement",
    image: "/images/services/maquillage.jpg",
  },
  {
    slug: "maquillage-mariee",
    name: "Maquillage de mariée",
    category: "beaute",
    badge: "Signature Mariée",
    description:
      "Essai en amont, mise en beauté longue tenue le jour J et retouches pour rayonner jusqu’au bout de votre réception.",
    longDescription:
      "Le jour de votre mariage ou de votre dot, votre mise en beauté doit traverser les émotions, les larmes de joie et la chaleur sans jamais perdre son éclat. Notre accompagnement mariée comprend une séance d’essai approfondie, la préparation de votre peau et une présence attentive le jour J pour vous et votre cortège.",
    highlights: [
      "Séance d’essai complète en amont pour valider votre style",
      "Mise en beauté mariée haute tenue (dot, mariage civil et religieux)",
      "Possibilité de suivi, changement de look et retouches en soirée",
    ],
    steps: [
      {
        title: "La Séance d’Essai",
        desc: "Rencontre à l’institut pour tester les teintes, harmoniser le maquillage avec votre robe, votre pagne et vos bijoux.",
      },
      {
        title: "Préparation le Jour J",
        desc: "Intervention au calme, à l’institut ou sur votre lieu de préparation, avec possibilité de maquiller votre cortège.",
      },
      {
        title: "Suivi & Retouches",
        desc: "Kit de retouche ou accompagnement dédié pendant vos photos de couple et avant votre entrée en salle.",
      },
    ],
    meta: "Forfait personnalisé · Institut ou sur le lieu de cérémonie",
    image: "/images/realisations/mariee-traditionnelle.jpg",
    videoSlug: "preparatifs-mariee",
  },
  {
    slug: "manucure",
    name: "Manucure",
    category: "beaute",
    badge: "Onglerie & Soin",
    description:
      "Des mains soignées et élégantes grâce à un travail minutieux des cuticules, un modelage hydratant et une finition impeccable.",
    longDescription:
      "Vos mains sont au cœur de chaque geste, particulièrement lors d’une remise d’alliances, d’une dot ou d’un rendez-vous professionnel. Notre pôle onglerie à Gbèdjromèdé prend soin de vos ongles naturels avec douceur et réalise des poses nettes, durables et raffinées.",
    highlights: [
      "Limage, soin minutieux des cuticules et bain émollient",
      "Modelage relaxant et hydratant des mains",
      "Pose de vernis classique, semi-permanent ou renfort gel",
    ],
    steps: [
      {
        title: "Soin & Préparation de l’Ongle",
        desc: "Mise en forme harmonieuse, soin des cuticules et polissage doux dans le strict respect de l’hygiène.",
      },
      {
        title: "Hydratation & Modelage",
        desc: "Application d’un soin nourrissant suivi d’un massage relaxant des mains et des doigts.",
      },
      {
        title: "Pose & Finition",
        desc: "Application précise de la teinte choisie (nude, terracotta, french ou couleur intense) pour une tenue durable.",
      },
    ],
    meta: "Sur rendez-vous à l’institut · Gbèdjromèdé",
    image: "/images/services/manucure.jpg",
    videoSlug: "onglerie-detail",
  },
  {
    slug: "pedicure",
    name: "Pédicure",
    category: "beaute",
    badge: "Spa & Détente",
    description:
      "Un rituel relaxant et complet pour des pieds doux, reposés et parfaitement mis en beauté, du bain aromatique à la couleur.",
    longDescription:
      "Offrez à vos pieds une véritable parenthèse de bien-être. Notre pédicure spa associe un bain tiède relaxant, un soin complet des callosités et des ongles, un gommage doux et un modelage délassant, avant la pose d’un vernis lumineux.",
    highlights: [
      "Bain aromatique relaxant, gommage & soin des callosités",
      "Mise en forme des ongles et modelage détente des pieds",
      "Finition vernis classique ou semi-permanent longue durée",
    ],
    steps: [
      {
        title: "Bain Aromatique & Exfoliation",
        desc: "Immersion relaxante en bassine spa suivie d’un gommage doux et du soin complet des talons et callosités.",
      },
      {
        title: "Soin des Ongles & Massage",
        desc: "Nettoyage précis du contour de l’ongle et modelage défatigant de la voûte plantaire.",
      },
      {
        title: "Mise en Beauté",
        desc: "Pose soignée de votre vernis ou soin lustrant naturel pour des pieds nets et sublimés.",
      },
    ],
    meta: "Espace bien-être · Institut Cotonou",
    image: "/images/services/pedicure.jpg",
  },
  {
    slug: "soins-beaute",
    name: "Soins de beauté",
    category: "beaute",
    badge: "Visage, Corps & Peau",
    description:
      "Des protocoles visage et corps sur mesure pour purifier, hydrater en profondeur et révéler l’éclat naturel de votre peau.",
    longDescription:
      "Un beau maquillage et une allure reposée commencent toujours par une peau saine. Nos esthéticiennes réalisent un diagnostic personnalisé avant chaque séance pour adapter nos soins du visage et soins corporels (nettoyage, exfoliation, vapeur, masque, modelage relaxant) aux besoins réels de votre peau.",
    highlights: [
      "Diagnostic personnalisé selon votre type de peau",
      "Soins du visage profonds (nettoyage, vapeur, masque) & soins corporels",
      "Rituels coup d’éclat recommandés avant un mariage ou un événement",
    ],
    steps: [
      {
        title: "Écoute & Diagnostic",
        desc: "Examen de votre peau pour cibler vos besoins : hydratation, éclat, purification ou apaisement.",
      },
      {
        title: "Soin Profond en Cabine",
        desc: "Nettoyage, gommage doux, bain de vapeur, pose de masque traitant et modelage relaxant du visage et du cou.",
      },
      {
        title: "Protection & Conseils",
        desc: "Application du sérum de finition et recommandations simples pour entretenir votre éclat au quotidien.",
      },
    ],
    meta: "Soins en cabine sur rendez-vous · Gbèdjromèdé",
    image: "/images/services/soins-beaute.jpg",
  },

  // ── AGENCE ÉVÉNEMENTIELLE ─────────────────────────────────
  {
    slug: "mariages",
    name: "Mariages",
    category: "evenementiel",
    badge: "Organisation Clé en Main",
    description:
      "De la conception artistique à la coordination du jour J, nous orchestrons chaque étape de votre mariage avec rigueur et élégance.",
    longDescription:
      "Le mariage est au cœur de l’ADN de L’Œil Org. Notre approche « Tout-en-un » vous libère de toute charge mentale : nous prenons en main la planification, la gestion du budget, la scénographie florale et lumineuse, le traiteur, la sonorisation, la chorégraphie d’ouverture et la mise en beauté complète de la mariée.",
    highlights: [
      "Planification intégrale, maîtrise du budget & sélection des prestataires",
      "Scénographie sur mesure, art floral, art de la table & éclairage",
      "Coordination complète le jour J par notre équipe sur le terrain",
    ],
    steps: [
      {
        title: "Rencontre & Feuille de Route",
        desc: "Définition de votre vision, du lieu de réception, du nombre d’invités et d’un budget transparent.",
      },
      {
        title: "Direction Artistique & Préparatifs",
        desc: "Création du concept décoratif, coordination des prestataires (traiteur, son, photo) et essais beauté.",
      },
      {
        title: "Régie Générale Jour J",
        desc: "Montage scénographique, accueil des invités et orchestration minute par minute jusqu’à la fin de la fête.",
      },
    ],
    meta: "Cotonou, tout le Bénin & sous-région",
    image: "/images/services/mariages.jpg",
    videoSlug: "essayage-robe-emotion",
  },
  {
    slug: "dots",
    name: "Dots traditionnelles",
    category: "evenementiel",
    badge: "Tradition & Prestige",
    description:
      "Une mise en scène noble et chaleureuse qui honore vos traditions familiales tout en offrant un confort remarquable à vos invités.",
    longDescription:
      "La cérémonie de dot est un moment sacré de rencontre entre deux familles. L’Œil Org sublime ce patrimoine culturel grâce à une scénographie royale : espace d’honneur et trônes des mariés harmonisés aux couleurs de votre pagne, présentation artistique des présents de la dot et gestion fluide du protocole.",
    highlights: [
      "Décoration de l’espace d’honneur & trônes assortis aux pagnes familiaux",
      "Mise en valeur esthétique des paniers, valises et présents de la dot",
      "Habillage, maquillage traditionnel et coordination de l’accueil",
    ],
    steps: [
      {
        title: "Harmonie des Couleurs & Coutumes",
        desc: "Échange autour des traditions de vos familles et des tissus choisis pour concevoir un décor sur mesure.",
      },
      {
        title: "Scénographie & Présents",
        desc: "Habillage des cadeaux de la dot, installation des trônes, des drapés et de l’espace réservé aux familles.",
      },
      {
        title: "Accompagnement de la Cérémonie",
        desc: "Mise en beauté de la future mariée et coordination avec les porte-parole et la sonorisation.",
      },
    ],
    meta: "Création personnalisée selon vos coutumes familiales",
    image: "/images/services/dots.jpg",
    videoSlug: "dot-entree-royale",
  },
  {
    slug: "pre-wedding",
    name: "Pré-wedding",
    category: "evenementiel",
    badge: "Direction Artistique",
    description:
      "Une séance photo et vidéo pensée comme un court film éditorial, avec stylisme, mise en beauté et choix de lieux d’exception.",
    longDescription:
      "Avant l’effervescence du mariage, le shooting pré-wedding raconte votre complicité à travers des images fortes que vous pourrez diffuser sur vos faire-part et dans votre salle de réception. Nous concevons le thème, sélectionnons le décor naturel ou architectural, coordonnons vos tenues et réalisons votre mise en beauté.",
    highlights: [
      "Création du concept visuel, moodboard & repérage de lieux à Cotonou",
      "Conseil stylisme (tenues coordonnées) & mise en beauté complète",
      "Direction artistique pendant toute la séance photo et vidéo",
    ],
    steps: [
      {
        title: "Concept & Stylisme",
        desc: "Choix de l’ambiance (bord de mer à l’heure dorée, cadre architectural ou studio) et sélection des tenues.",
      },
      {
        title: "Mise en Beauté",
        desc: "Passage à l’institut pour le maquillage, la manucure et les derniers ajustements avant le départ.",
      },
      {
        title: "Direction sur le Lieu",
        desc: "Accompagnement sur place pour guider vos postures, gérer les retouches et sublimer chaque prise de vue.",
      },
    ],
    meta: "Plage, lieux iconiques ou studio · Cotonou & environs",
    image: "/images/services/pre-wedding.jpg",
  },
  {
    slug: "anniversaires",
    name: "Anniversaires",
    category: "evenementiel",
    badge: "Réceptions Privées",
    description:
      "Dîners intimistes, soirées thématiques ou célébrations d’étape : nous créons un cadre festif, chic et fidèle à votre personnalité.",
    longDescription:
      "Qu’il s’agisse de célébrer une nouvelle décennie lors d’un grand dîner de gala ou d’organiser une soirée privée entourée de vos proches, nous imaginons un décor immersif : arche photo signature, dressage de table, mise en scène du gâteau, éclairage d’ambiance et musique.",
    highlights: [
      "Conception du thème, arche scénographique & espace photocall",
      "Dressage des tables, art floral & mise en lumière chaleureuse",
      "Coordination gâteau d’anniversaire, traiteur, DJ & animations",
    ],
    steps: [
      {
        title: "Définition du Thème",
        desc: "Choix de la palette de couleurs, du style de réception (dîner assis, cocktail, garden-party) et du lieu.",
      },
      {
        title: "Création du Décor",
        desc: "Conception de l’espace photo principal, de la table du gâteau et des tables des convives.",
      },
      {
        title: "Mise en Place & Soirée",
        desc: "Installation complète avant l’arrivée de vos invités et coordination fluide tout au long de la fête.",
      },
    ],
    meta: "Dîner intimiste ou grande réception privée",
    image: "/images/services/anniversaires.jpg",
  },
  {
    slug: "baptemes",
    name: "Baptêmes",
    category: "evenementiel",
    badge: "Célébrations Familiales",
    description:
      "Une réception douce, lumineuse et raffinée pour accueillir vos proches autour d’un moment familial précieux.",
    longDescription:
      "Pour célébrer un baptême, une communion ou une fête de naissance, nous privilégions la douceur et la convivialité : teintes ivoire, pastel et dorées, compositions florales délicates, espace buffet harmonieux et organisation attentive au confort des enfants comme des grands-parents.",
    highlights: [
      "Décoration florale douce & espace photo souvenir pour la famille",
      "Aménagement du buffet, de la table des douceurs & des tables d’invités",
      "Possibilité de prise en charge traiteur et mise en beauté des parents",
    ],
    steps: [
      {
        title: "Écoute de vos Souhaits",
        desc: "Choix d’une atmosphère douce et lumineuse adaptée au lieu de réception ou au domicile familial.",
      },
      {
        title: "Mise en Scène & Fleurs",
        desc: "Installation des voilages, compositions florales fraîches, carterie personnalisée et coin photo.",
      },
      {
        title: "Accueil Serein",
        desc: "Tout est prêt à votre retour de la cérémonie religieuse pour profiter immédiatement de vos proches.",
      },
    ],
    meta: "À domicile ou en salle de réception · Cotonou",
    image: "/images/services/baptemes.jpg",
  },
  {
    slug: "decoration",
    name: "Décoration & scénographie",
    category: "evenementiel",
    badge: "Design d’Espace",
    description:
      "Transformation de salles, drapés, art floral, mobilier et éclairage d’ambiance pour donner une signature visuelle forte à vos réceptions.",
    longDescription:
      "Vous avez déjà réservé votre lieu et vos prestataires, mais souhaitez confier toute l’identité visuelle et la transformation de votre salle à L’Œil Org ? Notre pôle scénographie conçoit et installe des décors spectaculaires : habillage de plafond en drapés, lustres, structures florales, mobilier d’honneur et art de la table.",
    highlights: [
      "Visite technique de la salle & création d’une planche d’ambiance",
      "Drapés monumentaux, art floral, lustres, mobilier & art de la table",
      "Montage et démontage complets par notre équipe technique",
    ],
    steps: [
      {
        title: "Repérage & Planche Créative",
        desc: "Prise de mesures sur le lieu de réception et proposition d’un concept scénographique détaillé.",
      },
      {
        title: "Atelier Floral & Technique",
        desc: "Sélection des fleurs, préparation des structures, des tissus, de la carterie et de l’éclairage.",
      },
      {
        title: "Transformation du Lieu",
        desc: "Installation minutieuse sur site puis démontage complet après votre événement.",
      },
    ],
    meta: "Mariages, galas, conférences & soirées corporate",
    image: "/images/services/decoration.jpg",
    videoSlug: "trone-floral",
  },
  {
    slug: "choregraphie",
    name: "Chorégraphie",
    category: "evenementiel",
    badge: "Temps Forts & Entrées",
    description:
      "Préparation de votre ouverture de bal, entrée des mariés et animations du cortège pour des instants vivants et maîtrisés.",
    longDescription:
      "L’entrée des mariés et l’ouverture de bal font partie des souvenirs les plus attendus d’une réception. Nos chorégraphes vous accompagnent en séances privées pour créer un enchaînement naturel, joyeux ou spectaculaire, adapté à votre niveau et synchronisé avec la musique et les jeux de lumière.",
    highlights: [
      "Création sur mesure sur vos musiques préférées (ouverture de bal, entrée)",
      "Séances de répétition privées pour le couple et le cortège d’honneur",
      "Synchronisation avec le DJ, le maître de cérémonie et la régie lumière",
    ],
    steps: [
      {
        title: "Choix Musical & Concept",
        desc: "Sélection et montage de vos morceaux pour construire une entrée ou une danse qui vous ressemble.",
      },
      {
        title: "Répétitions Privées",
        desc: "Apprentissage pas à pas dans une ambiance détendue jusqu’à ce que chaque mouvement soit fluide.",
      },
      {
        title: "Mise en Espace Jour J",
        desc: "Repérage de la piste de danse et coordination avec la sonorisation pour une entrée mémorable.",
      },
    ],
    meta: "Coaching couple & cortège d’honneur · Cotonou",
    image: "/images/services/choregraphie.jpg",
    videoSlug: "demoiselles-honneur",
  },
];
